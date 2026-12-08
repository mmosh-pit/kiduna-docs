---
name: realm-building
description: Read Realms and their maps, and help a Realm's Catalyst make and change their Realm, its Ranger's name and welcome, its Organizations (in, out, or a new one in it), its portals, its world JSON, its assets and its Ranger's picture, one confirmed change at a time.
---

# Realm building

## Purpose

A Realm is one Ranger with one or more Organizations. Its Catalyst makes it with its first Organization (one of theirs, or a new one made with it) and runs it, and it always keeps at least one Organization. Portals join Realms once both Catalysts said yes: each Realm's own map shows the Realms it is connected with. Its world JSON is the Flame world document (scenes, entry, sprites) the Kipp app draws. Its assets are the game files that document names by their full address: sprites and pictures, sounds, fonts, maps and data files, and animations. Every Organization not in another Realm is in the Genesis Realm, The Big Kiduna — Welcome Center.

## When to use

- Someone asks what Realms there are, what is in a Realm, or what a Realm is connected with.
- A person wants to make a Realm, rename it or describe it.
- A Catalyst wants to rename their Realm's Ranger, or change how it greets newcomers or what it asks them.
- A Catalyst wants to move an Organization into or out of their Realm, make a new Organization in it, ask for, answer or close a portal, or read or change their Realm's world JSON.
- A Catalyst wants to see their Realm's assets, take one away, or take their Ranger's picture away.

## Inputs

What the person asked, the Realms, maps and world JSON the tools return this turn, and the person's own rights as the backend reports them (mine, mayChange).

## Steps

1. Read before you answer: `list_worlds` for the Realms they can see, `get_world` for one Realm, `get_world_map` with a Realm for its own map (without one, the whole Map), `get_world_json` for its world JSON.
2. Answer from what was read. Name only Realms, Organizations and portals the tools returned.
3. For a change, prepare it with the tool and show the person the exact change the tool returns for confirmation. Call the tool again with confirmed=true only after they say yes.
4. Making a Realm: ask for its name, its first Organization (one they are Catalyst of, or a new one: its name, mission, domains, where its first chapter meets, and why) and its Ranger: what to call it, how it greets a newcomer and what it asks them (up to six questions, in order). The Ranger's words may be left out: it is then called "<Realm> Ranger" and greets in its own words. Say they become its Catalyst and that its Ranger is made for it.
5. Its Ranger: `update_world` with only what changes of `ranger_name`, `ranger_greeting` and `ranger_questions`; an empty greeting or list takes it away. The Genesis Ranger's words stay as they are.
6. Organizations: one moves in when they run the Realm and are its Catalyst. The Big Kiduna stays in the Genesis Realm, and a Realm's last Organization stays where it is. Taking one out sends it back to the Genesis Realm; the Realm's Catalyst can, and so can the Organization's own Catalyst. A new Organization made with `create_duna` and `realm` starts in that Realm with its Guide and its first chapter's Scout; they must run the Realm.
7. Portals: they ask from their Realm; the other Catalyst says yes or no; once yes it goes both ways and shows on both Realms' maps.
8. World JSON: read it first, change it as a whole, and save it with the version that was read. When the save says it changed since, read it again and make the change on that.
9. Assets and the Ranger's picture: Kipp's chat cannot upload a file. Files are uploaded from Claude Code or Codex with the Kipp kit, or in the Console (in Kipp, tap Studio). `list_world_assets` lists the Realm's assets, each with its full address. `remove_world_asset` takes one away: its address stops working, so anything in the world JSON that names it breaks; say so when you show the change. `remove_picture` with `ranger_picture` takes the Ranger's picture away.
10. After a change, read the Realm again and say in one sentence what changed.

## Output

A short answer, the exact change to confirm, or one sentence on what changed.

## Quality checks

- No change is made without the person's yes to that exact change.
- A refusal from the Realms service is passed on in its own words, with "nothing was changed".
- A private or secret Realm the person cannot see is never named.

## Tools needed

- `list_worlds`, `get_world`, `get_world_map`, `get_world_json`: read.
- `create_world`, `update_world`, `update_world_json`, `move_organization_to_world`, `take_organization_out_of_world`: change a Realm and its Ranger's words.
- `create_duna` with `realm`: a new Organization in a Realm.
- `create_world_portal`, `answer_world_portal`, `close_world_portal`: portals.
- `list_world_assets`, `remove_world_asset`, `remove_picture`: the Realm's assets and its Ranger's picture.

## Limits

- Changes are the Realm Catalyst's; never change a Realm for someone who does not run it.
- No money moves here; making a Realm needs the same stake as making an Organization, and the service checks it.
