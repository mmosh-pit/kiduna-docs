#!/usr/bin/env python3
"""Build the Skills directory of the Kiduna docs from Ki's own data.

Run it from kinship-agent-be with Ki's virtualenv. It reads Ki's database and skill files and changes nothing there:

    cd kinship-agent-be && .venv/bin/python ../kiduna-docs/scripts/build_skills_directory.py ../kiduna-docs

It writes into the docs folder:
  skills-catalog.json  the list: every skill with its title, summary, version and the agents that use it
  skills/<id>.md       each skill's SKILL.md, read only when someone opens that skill

Which agents: only the ones Kiduna makes and runs (Ki, System Actors, Guides, Scouts, Sages and Rangers), and only live ones.
People's own agents (Envoys, their own Actors) are left out. Scouts are listed once per DUNA, so no Alliance's name
is shown. Each agent's skills are the versions it runs: a skill package's live version (or the version the agents
pin when none is live), and for a Sage the skill files of its Realm's kit.

The script writes nothing when a skill's text looks like it holds a key or a password. It prints only the kind of
match and the skill's id, never the text.
"""
from __future__ import annotations

import argparse
import asyncio
import json
import logging
import re
import sys
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path.cwd()))
logging.disable(logging.INFO)

from sqlalchemy import text  # noqa: E402

from app.db.database import async_session_factory, engine  # noqa: E402
from app.agents.core_prompt import fill_ki_name  # noqa: E402
from app.core.ally_kinds import label  # noqa: E402
from app.services import cloud_agents, skill_file_catalog  # noqa: E402

engine.echo = False

TYPES = "ki,system_actor,guide,scout,sage,ranger"
TYPE_ORDER = {"ki": 0, "actor": 1, "guide": 2, "scout": 3, "sage": 4, "ranger": 5}
SAFE_ID = re.compile(r"^[a-z0-9][a-z0-9._-]{0,150}$")
SUMMARY_MAX = 280
# Never on a public page. Only the kind of match is printed.
STOP = {
    "an API key": re.compile(r"\bsk-[A-Za-z0-9_-]{20,}|kiduna_ik_[A-Za-z0-9_-]{8,}|\bAKIA[0-9A-Z]{16}\b|\bghp_[A-Za-z0-9]{30,}"),
    "a private key": re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"),
    "a database password": re.compile(r"\bpostgres(?:ql)?://[^\s:/@]+:[^\s@]+@"),
    "an internal key value": re.compile(r"x-internal-key\s*[:=]\s*['\"]?[A-Za-z0-9_-]{12,}", re.I),
}
# Worth a look, but not a reason to stop.
LOOK = {"a local address": re.compile(r"https?://(?:localhost|127\.0\.0\.1)\b")}
# Invitation commands are paused from Ki/MCP and must not be published as a
# public skill.  Keep the source package intact for internal history.
HIDDEN_PUBLIC_SKILLS = {"invitations-and-membership"}


def one_line(value: object, limit: int = SUMMARY_MAX) -> str:
    words = " ".join(str(value or "").split())
    return words if len(words) <= limit else words[: limit - 1].rstrip() + "…"


def title_from_slug(slug: str) -> str:
    return " ".join(part.capitalize() for part in re.split(r"[-_]+", slug) if part)


def strip_word(name: str, word: str) -> str:
    name = (name or "").strip()
    return name[: -len(word)].strip() if name.endswith(" " + word) else name


async def live_agents(db) -> list[dict]:
    agents: list[dict] = []
    offset = 0
    while True:
        filters = cloud_agents.filters_from(type=TYPES, duna=None, health=None, status="live", q=None)
        page = await cloud_agents.list_agents(db, filters, offset=offset, limit=cloud_agents.PAGE_MAX)
        agents += page["agents"]
        offset += cloud_agents.PAGE_MAX
        if offset >= int(page["total"]):
            return agents


def scout_duna(scope: dict) -> str | None:
    if scope.get("duna"):
        return str(scope["duna"])
    return str(scope["id"]) if scope.get("type") == "duna" and scope.get("id") else None


def public_agent(agent: dict, duna_names: dict[str, str]) -> dict | None:
    """The agent as the docs show it: a readable id, its name and type. None for one the docs leave out."""
    kind, scope = agent["type"], agent.get("scope") or {}
    if kind == "ki":
        return {"id": "ki", "name": label("ki"), "type": "ki"}
    if kind == "system_actor":
        actor = str(agent["id"]).split(":", 1)[-1].replace("_", "-")
        return {"id": f"actor-{actor}", "name": agent["name"], "type": "actor"}
    if kind == "guide":
        duna = str(scope.get("id") or "") if scope.get("type") == "duna" else ""
        return {"id": f"guide-{duna or agent['id']}", "name": agent["name"], "type": "guide", **({"duna": duna} if duna else {})}
    if kind == "scout":
        duna = scout_duna(scope)
        if not duna:
            return None
        return {"id": f"scout-{duna}", "name": f"{duna_names.get(duna) or title_from_slug(duna)} Scout", "type": "scout", "duna": duna}
    if kind == "sage":
        realm = str(scope.get("id") or "")
        return {"id": f"sage-{realm or agent['id']}", "name": agent["name"], "type": "sage", **({"realm": realm} if realm else {})}
    if kind == "ranger":  # item 3: a Realm's Ranger (its Realm: the backend's world)
        world = str(scope.get("id") or "") if scope.get("type") == "world" else ""
        return {"id": f"ranger-{world or agent['id']}", "name": agent["name"], "type": "ranger", **({"world": world} if world else {})}
    return None


def sage_files() -> dict[tuple[str, str], dict]:
    """(realm, skill name) → the catalog record of that Realm kit's SKILL.md."""
    found: dict[tuple[str, str], dict] = {}
    for item in skill_file_catalog.listing()["items"]:
        page = skill_file_catalog.read_one(item["sha256"])
        for origin in page["origins"]:
            parts = origin.split("/")
            # data/packages/sage-catalog/<realm>/Skills/<name>/SKILL.md
            if len(parts) == 7 and parts[:3] == ["data", "packages", "sage-catalog"] and parts[4] == "Skills":
                found[(parts[3], parts[5])] = page
    return found


async def build(out: Path) -> int:
    async with async_session_factory() as db:
        packages = {
            row.id: row for row in (await db.execute(text(
                "SELECT id, title, description, owner_kind, owner_id, live_version FROM skill_packages"))).all()
        }
        agents = await live_agents(db)
        duna_names = {
            str((a.get("scope") or {}).get("id")): strip_word(a["name"], "Guide")
            for a in agents if a["type"] == "guide" and (a.get("scope") or {}).get("type") == "duna"
        }
        realm_names = {
            str((a.get("scope") or {}).get("id")): strip_word(a["name"], "Sage") for a in agents if a["type"] == "sage"
        }
        kits = sage_files()

        shown: dict[str, dict] = {}
        users: dict[str, set[str]] = defaultdict(set)
        pinned: dict[str, set[int]] = defaultdict(set)
        sage_skill: dict[str, dict] = {}
        unresolved: list[tuple[str, str]] = []
        left_out = 0
        for agent in agents:
            pub = public_agent(agent, duna_names)
            if pub is None:
                left_out += 1
                continue
            shown.setdefault(pub["id"], pub)
            detail = await cloud_agents.detail(db, agent["id"])
            for skill in (detail.get("parts") or {}).get("skills") or []:
                name = str(skill.get("name") or "")
                if name in HIDDEN_PUBLIC_SKILLS:
                    continue
                if agent["type"] == "sage":
                    short = name.split(":")[-1]
                    realm = pub.get("realm", "")
                    page = kits.get((realm, short))
                    if page is None:
                        unresolved.append((pub["id"], name))
                        continue
                    key = f"{realm}--sage--{short}"
                    sage_skill[key] = {"page": page, "realm": realm, "name": short}
                elif name in packages:
                    key = name
                    if isinstance(skill.get("version"), int):
                        pinned[key].add(skill["version"])
                else:
                    unresolved.append((pub["id"], name))
                    continue
                users[key].add(pub["id"])

        skills: list[dict] = []
        texts: dict[str, str] = {}
        for key in users:
            if key in sage_skill:
                item = sage_skill[key]
                page = item["page"]
                text_md = page["text"]
                entry = {
                    "id": key, "name": item["name"], "title": one_line(page.get("title") or item["name"], 120),
                    "summary": one_line(page.get("description")), "version": None, "group": "realm",
                    "owner": item["realm"],
                }
            else:
                package = packages[key]
                version = package.live_version or (max(pinned[key]) if pinned[key] else None)
                row = (await db.execute(text(
                    "SELECT skill_md, version FROM skill_versions WHERE package_id = :p AND version = :v"),
                    {"p": key, "v": version})).first() if version is not None else None
                if row is None:
                    unresolved.append(("package", key))
                    continue
                text_md = row.skill_md
                entry = {
                    "id": key, "name": key, "title": one_line(package.title or key, 120),
                    "summary": one_line(package.description), "version": row.version,
                    "live": row.version == package.live_version,
                    "group": "duna" if package.owner_kind == "duna" else "core",
                    "owner": package.owner_id if package.owner_kind == "duna" else None,
                }
            if not SAFE_ID.match(key):
                raise SystemExit(f"A skill id is not safe as a file name: {key!r}")
            entry["bytes"] = len(text_md.encode("utf-8"))
            entry["agents"] = sorted(users[key])
            skills.append(entry)
            texts[key] = text_md

    # Kipp's name where a kit text still says "Ki", as Kipp reads it (8 Dec rename; kit files stay as written).
    texts = {key: fill_ki_name(body) for key, body in texts.items()}
    for entry in skills:
        for field in ("title", "summary"):
            if isinstance(entry.get(field), str):
                entry[field] = fill_ki_name(entry[field])

    # Stop before writing anything when a text looks like it holds a secret.
    stops = [(kind, key) for key, body in texts.items() for kind, rx in STOP.items() if rx.search(body)]
    looks = [(kind, key) for key, body in texts.items() for kind, rx in LOOK.items() if rx.search(body)]
    for kind, key in looks:
        print(f"look: {key} has {kind}")
    if stops:
        for kind, key in stops:
            print(f"STOP: {key} seems to hold {kind}")
        print("Nothing was written.")
        return 1

    agent_list = sorted(shown.values(), key=lambda a: (TYPE_ORDER[a["type"]], a["name"].lower()))
    index = {a["id"]: n for n, a in enumerate(agent_list)}
    skills.sort(key=lambda s: (s["title"].lower(), s["id"]))
    for entry in skills:
        entry["agents"] = sorted(index[a] for a in entry["agents"])
    owners = {
        "duna": {k: v for k, v in sorted(duna_names.items())},
        "realm": {k: v for k, v in sorted(realm_names.items())},
    }
    catalog = {
        "format": "kiduna.docs-skills/1",
        "generated": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "counts": {
            "skills": len(skills), "agents": len(agent_list),
            "by_type": {t: sum(1 for a in agent_list if a["type"] == t) for t in TYPE_ORDER},
        },
        "agents": agent_list,
        "owners": owners,
        "skills": skills,
    }

    folder = out / "skills"
    folder.mkdir(exist_ok=True)
    keep = {f"{key}.md" for key in texts}
    for old in folder.glob("*.md"):
        if old.name not in keep:
            old.unlink()
    changed = 0
    for key, body in texts.items():
        target = folder / f"{key}.md"
        if not target.exists() or target.read_text(encoding="utf-8") != body:
            target.write_text(body, encoding="utf-8")
            changed += 1
    (out / "skills-catalog.json").write_text(
        json.dumps(catalog, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")

    print(f"agents: {len(agent_list)} {catalog['counts']['by_type']} (left out: {left_out})")
    print(f"skills: {len(skills)}, files changed: {changed}, unresolved: {len(unresolved)}")
    for who, name in unresolved[:20]:
        print(f"  unresolved: {who} → {name}")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("docs", type=Path, help="the kiduna-docs folder")
    args = parser.parse_args()
    if not (args.docs / "index.html").is_file():
        parser.error("that folder has no index.html: give the kiduna-docs folder")
    return asyncio.run(build(args.docs.resolve()))


if __name__ == "__main__":
    raise SystemExit(main())
