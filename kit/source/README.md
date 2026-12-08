# The Kipp kit

The Kipp kit helps Claude Code or Codex work with Kiduna for you: your Realm, your Organizations, their Guides and
Scouts, and Kipp's other tools.

## How it gets here

You don't install it by hand. In Kipp, tap **Studio**: the **Console** opens on the website, already signed in.
Choose **Activation prompt** (the Genesis Catalyst sees **Genesis prompt** there). Press **Make my prompt**, copy or
download it, and paste it into Claude Code or Codex. The prompt:

1. trades a one-time activation code for your Kiduna API key and keeps the key in the agent's own MCP settings, so
   you never see or paste the key;
2. downloads this kit, unpacks it into `~/kipp-kit` and reads `START_HERE.md`.

## What is inside

- `START_HERE.md`: the coding agent's first steps.
- `AGENTS.md`: how to work with Kiduna (Codex reads this name).
- `CLAUDE.md`: the same for Claude Code.
- `kit.json`: the kit's name, version and where updates come from.
- `skills/`: three skills. `kipp-kit` runs when a session starts; `kiduna-realm` is for your Realm, its game files
  and its Ranger's picture; `kiduna-organization` is for your Organizations, their pictures, Guides and Scouts.

## Updates

Each time it starts, the agent compares the kit's version with the version file on the Kiduna docs and updates the
kit when a newer one is out.
