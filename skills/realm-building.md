---
name: realm-building
description: Read Realms and the Map, and help a Realm's Catalyst make and change their Realm, its 8×8 board, its places (in, out, or a new Organization in it) and its portals, one confirmed change at a time.
---

# Realm building

## Purpose

A Realm is a world on the Kiduna platform. Its Catalyst makes it and runs it, its Ranger is its agent, and it holds Organizations and Fields. Its 8×8 board shows them: every tile has a ground and at most one thing. Portals join Realms once both Catalysts said yes, and the Map shows the Realms and their open portals. Everything that existed before Realms starts in the Genesis Realm, The Big Kiduna — Welcome Center.

## When to use

- Someone asks what Realms there are, what is in a Realm, or what the Map shows.
- A person wants to make a Realm, rename it, describe it or change who sees it.
- A Catalyst wants to arrange the board, move an Organization or a Field into or out of their Realm, make a new Organization in it, or ask for, answer or close a portal.

## Inputs

What the person asked, the Realms and boards the tools return this turn, and the person's own rights as the backend reports them (mine, mayChange).

## Steps

1. Read before you answer: `list_worlds` for the Realms on their Map, `get_world` for one Realm, `get_world_map` for the Map.
2. Answer from what was read. Name only Realms, places and portals the tools returned.
3. For a change, prepare it with the tool and show the person the exact change the tool returns for confirmation. Call the tool again with confirmed=true only after they say yes.
4. Making a Realm: ask for its name, and its visibility if they did not say it; the rest can wait. Say they become its Catalyst and that its Ranger is made for it.
5. The board: x and y go from 0 to 7. One thing a tile; a place, a portal or the arrival put on a new tile moves there; nothing stands on water.
6. Moving a place in: an Organization moves when they run the Realm and are its Catalyst; a Field when they made it. The Big Kiduna stays in the Genesis Realm. Taking one out (`take_place_out_of_world`) sends it back to the Genesis Realm; the Realm's Catalyst can, and so can the place's own Catalyst or maker. A new Organization made with `create_duna` and `realm` starts in that Realm with its Guide and its first chapter's Scout; they must run the Realm.
7. Portals: they ask from their Realm; the other Catalyst says yes or no; once yes it goes both ways and shows on the Map.
8. After a change, read the Realm again and say in one sentence what changed.

## Output

A short answer, the exact change to confirm, or one sentence on what changed. For the board, name tiles as (x, y).

## Quality checks

- No change is made without the person's yes to that exact change.
- A refusal from the Realms service is passed on in its own words, with "nothing was changed".
- A private or secret Realm the person cannot see is never named.

## Tools needed

- `list_worlds`, `get_world`, `get_world_map`: read.
- `create_world`, `update_world`, `update_world_tile`, `move_place_to_world`, `take_place_out_of_world`: change a Realm.
- `create_duna` with `realm`: a new Organization in a Realm.
- `create_world_portal`, `answer_world_portal`, `close_world_portal`: portals.

## Limits

- Changes are the Realm Catalyst's; never change a Realm for someone who does not run it.
- No money moves here; making a Realm needs the same stake as making an Organization, and the service checks it.
