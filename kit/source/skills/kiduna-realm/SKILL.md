---
name: kiduna-realm
description: Use when the person wants to see or change their Realm on Kiduna, such as its 8×8 board, the Organizations and Fields in it, a new Organization made inside it, or portals to other Realms.
---

# Your Realm

**Read first**
- `list_worlds`: the Realms on the person's Map, theirs first.
- `get_world` with `world`: one Realm's board (64 tiles, x and y from 0 to 7), its Ranger and its places.
- `get_world_map`: the Realms they can see and the open portals between them.

**Change** (each needs the person's yes and a confirm code; only the Realm's Catalyst can)
- `update_world`: name, description, privacy or ground. Genesis stays public.
- `update_world_tile`: one tile's ground and at most one thing on it.
- `move_place_to_world`: puts an Organization or a Field into the Realm. The person must also be that
  Organization's Catalyst, or the Field's maker.
- `take_place_out_of_world`: takes it out. It goes back to Genesis with its Guide and Scouts, or its Sage.
- `create_duna` with `realm`: makes a new Organization inside the Realm; the person becomes its Catalyst.
- `create_world_portal`, `answer_world_portal`, `close_world_portal`: a portal opens both ways once the other
  Realm's Catalyst says yes.
- `create_world`: a new Realm. The person becomes its Catalyst and Kiduna makes its Ranger.
