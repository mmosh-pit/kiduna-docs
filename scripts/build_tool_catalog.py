#!/usr/bin/env python3
"""Build the documentation Tool Book from Kiduna's canonical source.

This is deliberately a read-only exporter: it reads Ki's source-defined
functions and asks configured MCP servers only for ``tools/list``.  It never
calls a tool or includes account-specific credentials in the output.
"""
import asyncio
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

AGENT_ROOT = Path(__file__).resolve().parents[2] / "kinship-agent-be"
sys.path.insert(0, str(AGENT_ROOT))

from app.core.config import mcp_tools_config  # noqa: E402
from app.services import cloud_tools, tool_book  # noqa: E402

OUT = Path(__file__).resolve().parents[1] / "tool-catalog.json"


async def function_rows():
    # This is the same complete function source the Cloud Tools directory uses.
    # It also includes Guide-runtime capabilities whenever that service is up.
    source = await cloud_tools.function_tools()
    rows = []
    for tool in source["tools"]:
        rows.append({
            "id": tool["id"], "name": tool["name"], "title": tool["title"],
            "group": tool["group"], "kind": "Kiduna function", "does": tool["does"],
            "description": tool.get("about") or tool["description"], "inputs": tool["inputs"],
            "account": tool["account"], "source": (tool.get("source") or {}).get("file"),
        })
    return rows, source["missing"]


async def external_rows():
    rows, unavailable = [], []

    async def one(server, cfg):
        try:
            raw_tools = await tool_book.ask_server(cfg.url, timeout=25)
        except Exception as exc:  # A down service must not make a stale list look complete.
            unavailable.append({"server": server, "reason": tool_book._why_down(exc)})
            return
        for raw in raw_tools:
            card = tool_book.card(server, raw)
            if not card:
                continue
            rows.append({
                "id": card["id"], "name": card["tool"], "title": card["tool"],
                "group": card["service"], "kind": "Connected service", "does": card["kind"],
                "description": str(raw.get("description") or card["does"]),
                "inputs": [
                    {"name": name, **spec} for name, spec in card["shape"].items()
                ],
                "account": card["needs"] or None, "source": server,
            })

    await asyncio.gather(*[
        one(server, cfg) for server, cfg in mcp_tools_config.items()
        if getattr(cfg, "url", "")
    ])
    return rows, unavailable


async def main():
    functions, function_missing = await function_rows()
    external, unavailable = await external_rows()
    tools = sorted(functions + external, key=lambda item: (item["group"].lower(), item["title"].lower()))
    payload = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "count": len(tools),
        "counts": {"kiduna_functions": len(functions), "connected_service_tools": len(external)},
        "unavailable_servers": unavailable,
        "notes": function_missing,
        "tools": tools,
    }
    OUT.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"Wrote {len(tools)} tools to {OUT}")


if __name__ == "__main__":
    asyncio.run(main())
