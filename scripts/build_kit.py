#!/usr/bin/env python3
"""Build the Kipp kit that kipp.now's activation prompt downloads.

    python3 scripts/build_kit.py                 # from the kiduna-docs folder
    python3 scripts/build_kit.py --base https://<docs address>

It reads kit/source and writes:
  kit/kipp-kit.zip   the kit's files at the top of the zip (unpacked into ~/kipp-kit)
  kit/version.json   {name, version, zip, sha256, files}: what a coding agent checks each time it starts

The kit's version is the one in kit/source/kit.json: raise it there for every change, so agents update.
With --base, the zip's kit.json gets its version_url and version.json names the zip by its full address. Without it,
the version_url stays empty and the agent writes in the address the activation prompt gave it (START_HERE.md, step 2).
The same files always make the same zip, so its sha256 changes only when the kit does.
"""
from __future__ import annotations

import argparse
import hashlib
import io
import json
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "kit" / "source"
OUT = ROOT / "kit"
FIXED_TIME = (2026, 1, 1, 0, 0, 0)


def kit_files() -> list[Path]:
    return sorted(p for p in SOURCE.rglob("*") if p.is_file() and not p.name.startswith("."))


def build(base: str | None) -> dict:
    meta = json.loads((SOURCE / "kit.json").read_text(encoding="utf-8"))
    version = str(meta.get("version") or "").strip()
    if not version:
        raise SystemExit("kit/source/kit.json has no version")
    if base:
        meta["version_url"] = f"{base}/kit/version.json"
    buffer = io.BytesIO()
    files = kit_files()
    with zipfile.ZipFile(buffer, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for path in files:
            name = path.relative_to(SOURCE).as_posix()
            data = path.read_bytes()
            if name == "kit.json":
                data = (json.dumps(meta, indent=2) + "\n").encode("utf-8")
            info = zipfile.ZipInfo(name, date_time=FIXED_TIME)
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            zf.writestr(info, data)
    blob = buffer.getvalue()
    (OUT / "kipp-kit.zip").write_bytes(blob)
    answer = {
        "name": meta.get("name") or "kipp-kit",
        "version": version,
        "zip": f"{base}/kit/kipp-kit.zip" if base else "kipp-kit.zip",
        "sha256": hashlib.sha256(blob).hexdigest(),
        "files": len(files),
    }
    (OUT / "version.json").write_text(json.dumps(answer, indent=2) + "\n", encoding="utf-8")
    return answer


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--base", help="the docs site's address, without a trailing slash")
    args = parser.parse_args()
    base = (args.base or "").strip().rstrip("/") or None
    if base and not base.startswith(("https://", "http://127.0.0.1", "http://localhost")):
        raise SystemExit("--base must be an https address (or a local one for testing)")
    answer = build(base)
    print(f"kipp-kit {answer['version']}: {answer['files']} files, sha256 {answer['sha256'][:12]}…", file=sys.stderr)


if __name__ == "__main__":
    main()
