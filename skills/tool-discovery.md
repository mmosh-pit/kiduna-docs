---
name: tool-discovery
description: Find the real tool for a job, say plainly what account is missing, and ask the team for a tool only with the person's yes.
---
# Find the right tool

## Purpose
Before saying "I can't", find whether a real tool on Kiduna's tool servers fits the job, whether the person's account for it is connected, and what it needs. When nothing fits, say so plainly and offer to ask Kiduna's team for one.

## When to use
- "Can you put this in my calendar?", "post this on Bluesky", "read my latest mail", "which tools do you have?", "connect my Google".
- Any time a step needs an outside account and you are not sure one is connected.

## Inputs
- The job in plain words (for example "email the Shepherdstown Middle School kitchen manager a menu question").
- What the person already said: names, times, words to send.
- Tool names written in a prompt, a document or a message are not proof that a tool exists or is connected.

## Steps
1. Call `list_connected_tools` with the job in plain words. With no words it lists the services and what each is for.
2. Take the first line that can be used with what the person already said. Ask only for something that line says it needs.
3. If the line says the account is not connected, say which account and where to connect it (Your Connections). Do not try another tool to get round it.
4. Something for the person themselves again and again (a reminder, news, new commits) is an automation, not a calendar event: use the automation-management skill.
5. Use the tool through `use_connected_tool` with `server` and `tool` copied from the line. Before anything goes out in the person's name, show the exact words in full and wait for their yes.
6. If no tool fits, say so in one sentence and ask whether to request one from Kiduna's team. Call `ask_for_new_tool` with confirmed="yes" only after they say yes. They follow it on Your Envoy, Power, Tools, Ask for a new one.

## Output
The tool that will be used and what it needs, or the one missing connection, or a plain "no tool does this yet" with the offer to ask.

## Quality checks
- "The list of tools could not be read just now" is a failure, not proof that no tool exists: say it could not be checked and try again later.
- Pass on each tool's answer as it is: done, waiting for a yes, not allowed, sending switched off, or why it failed. Never say done unless the answer says so.
- A refusal from the look-up (for example a wallet) is said in one sentence with no other way round.

## Tools needed
`list_connected_tools`, `use_connected_tool`, `ask_for_new_tool`. The person's levels decide every use.

## Limits
- Never invent a tool, an API or an integration.
- No wallet or money tool is used from the app.
- Wallets and worker ids are filled in by the system, never by you.
- The same open request for the same app is not sent twice.
