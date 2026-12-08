# Working with Kiduna

These rules apply whenever you use the `kiduna` MCP tools for the person.

## Tool names

Kiduna's MCP server lists each tool with a `kiduna__` prefix, such as `kiduna__list_worlds`. These files name the
tools without it.

## The key

- Never print the Kiduna API key, show it, log it, or write it into a project file or a commit.
- If a tool answers 401, the key is missing, expired or replaced. Ask the person to make a new prompt in the Console (in Kipp, tap Studio: Activation prompt, or Genesis prompt for the Genesis Catalyst).
  Never ask them for the key.

## A change needs a yes

- A tool that changes something first answers with what it would do and a confirm code. Tell the person what will
  change, in plain words, and ask. Only after they say yes, call the same tool again with `confirmed: true` and that
  `confirm_code`.
- Never reuse a confirm code for a different change, and never say yes for the person.

## Their places

- A **Realm** is one Ranger with one or more Organizations, run by its Catalyst, with its world JSON. **Genesis** is
  the Realm everyone starts in, and it holds every Organization that is in no other Realm.
- An **Organization** has its Guide and its Scouts. A **Field** has its Sage, and its Sparks.
- Read before you change: `list_worlds` and `get_world` for Realms; `list_my_dunas` and `get_duna_details` for
  Organizations; `get_duna_guide` and `get_duna_scout` for their helpers.
- Only a Realm's Catalyst changes that Realm. Only an Organization's Catalyst or Mages change that Organization.

## Version check

At the start of each session, fetch the version file named by `version_url` in `~/kipp-kit/kit.json`. If its
`version` is newer than `kit.json`'s, download its `zip` (an address next to the version file), replace `~/kipp-kit`
with it, keep `version_url`, and copy the skills again.

## Files from the person's computer

Pictures and a Realm's game files are uploaded, never pasted into a tool: `get_upload_link`, then one PUT of the
file to its `uploadUrl`, then `save_upload`. Use the full address `save_upload` gives; never put a path on the
person's computer into Kiduna.

## Plain words

Talk to the person in plain words: Kipp, Realm, Organization, Field, Spark. Tool names and ids use older code names
(duna, world, realm, ki); never make the person learn them.
