---
name: kiduna-realm
description: Use when the person wants to see or change their Realm on Kiduna, such as making one with its first Organization and its Ranger, its Ranger's name, greeting and questions, the Organizations in it, its portals and the Realms it is connected with, or its world JSON (the Flame world document).
---

# Your Realm

A Realm is one world in Kipp, the app people install once: one Ranger with one or more Organizations. Its open
portals connect it with other Realms, and each Realm's own map shows them; people switch worlds from the Map. Each
Realm keeps its world JSON, the Flame world document the Kipp app draws. For now every Realm is public. People enter
a Realm by answering its Ranger's questions in Kipp, and they need KIPP for that.

**Read first**
- `list_worlds`: the Realms on the person's Map, theirs first.
- `get_world` with `world`: one Realm's words, its Ranger (its name, how it greets and what it asks newcomers), its
  Organizations, its portals and its world JSON's version.
- `get_world_map` with `world`: that Realm's own map, the Realms its open portals connect it with. Without `world`:
  the whole Map.
- `get_world_json` with `world`: the world JSON and its version.

**Change** (each needs the person's yes and a confirm code; only the Realm's Catalyst can)
- `create_world`: a new Realm with its first Organization, either `organization_id` (one of theirs) or a new
  Organization's details as `create_duna` takes them. The person becomes its Catalyst and Kiduna makes its Ranger.
  It needs the member stake. Ask what to call its Ranger and what it says to a newcomer: `ranger_name` (left out, it
  is "<Realm> Ranger"), `ranger_greeting` (up to 500 characters) and `ranger_questions` (up to six, in order). Left
  out, it greets and asks in its own words.
- `update_world`: name or description, or its Ranger's `ranger_name`, `ranger_greeting` or `ranger_questions`. Give
  only what changes; an empty greeting or an empty list takes it away. The Genesis Ranger's words stay as they are.
  Every Realm stays public for now.
- `get_agent_parts` and `change_agent_part` with its Ranger's id (`ranger-` and the Realm's id): its six parts.
  Assign the person's own Instructions, Wisdom, Skills, Tools, Automations or Vibes to it, or switch its own on or
  off. Its own Instructions stay Kiduna's.
- `update_world_json`: saves the whole world JSON with the `version` that was read. If someone saved since, it is
  refused: read it again and make the change on that version. At most 512 KB; sprites and pictures are files it
  names.
- `move_organization_to_world`: puts an Organization into the Realm. The person must also be that Organization's
  Catalyst. The last Organization of another Realm stays there.
- `take_organization_out_of_world`: takes it out. It goes back to Genesis with its Guide and Scouts. A Realm keeps
  at least one Organization, so its last one stays.
- `create_duna` with `realm`: makes a new Organization inside the Realm; the person becomes its Catalyst.
- `create_world_portal`, `answer_world_portal`, `close_world_portal`: a portal opens both ways once the other
  Realm's Catalyst says yes.
