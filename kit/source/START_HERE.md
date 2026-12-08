# Start here

You are setting up the Kipp kit for the person who pasted the activation prompt. Do these steps once, in order.

1. **Check the connection.** The MCP server `kiduna` should be in your settings: the activation prompt added it.
   List its tools. If there are none, or a call answers 401, the key did not arrive. Ask the person to make
   a new prompt in the Console (in Kipp, tap Studio: Activation prompt, or Genesis prompt for the Genesis Catalyst) and paste it here. Never ask them for the key.
2. **Remember where updates come from.** Open `kit.json` in this folder. If `version_url` is empty, write into it
   the version address that the activation prompt gave you.
3. **Add the skills.** Copy each folder in `skills/` into your skills folder:
   - Claude Code: `~/.claude/skills/`
   - Codex: `~/.codex/skills/`
4. **Read the rules.** Read `AGENTS.md` (Codex) or `CLAUDE.md` (Claude Code) and follow them whenever you use
   Kiduna's tools.
5. **Say you are ready.** Tell the person in one or two sentences, and offer a first step: look at their Realm,
   make an Organization in it, or look at an Organization's Guide.
