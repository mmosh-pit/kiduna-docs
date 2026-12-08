---
name: kipp-kit
description: Use at the start of any session that works with Kiduna or Kipp, and before the first Kiduna tool call. Checks the Kipp kit's version and the Kiduna connection, and points to the rules for changes.
---

# Kipp kit

1. **Version.** Read `~/kipp-kit/kit.json` and fetch its `version_url`. If the `version` there is newer, download
   its `zip`, replace `~/kipp-kit` (keep `version_url`), copy `skills/` into your skills folder again, and say in one
   line that the kit was updated.
2. **Connection.** The `kiduna` MCP server must list its tools. If a call answers 401, ask the person to make
   a new prompt in the Console (in Kipp, tap Studio: Activation prompt, or Genesis prompt for the Genesis Catalyst). Never ask for the key, and never print it.
3. **Changes.** Follow `~/kipp-kit/AGENTS.md`: a change needs the person's yes and the tool's confirm code.
