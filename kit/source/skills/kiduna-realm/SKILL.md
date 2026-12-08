---
name: kiduna-realm
description: Use when the person wants to see or change their Realm on Kiduna, such as making one with its first Organization and its Ranger, its Ranger's name, greeting and questions, the Organizations in it, its portals and the Realms it is connected with, its world JSON (the Flame world document), its assets (game files such as sprites, sounds and fonts) or its Ranger's picture.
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

**Assets and the Ranger's picture** (files on the person's computer; only the Realm's Catalyst)
- `list_world_assets` with `world`: the Realm's assets, newest first, each with its full address (`url`).
- An asset is a game file for the Flame world: a sprite or picture (png, jpg, webp, gif), a sound (mp3, ogg, wav,
  m4a), a font (ttf, otf), a map or data file (json, tmx, tsx, atlas, fnt) or an animation (riv), with no size
  limit for now. The Ranger's picture is a png, jpg or webp file of at most 5 MB; a new one takes the old one's
  place.
- Upload in three steps:
  1. `get_upload_link` with `kind` (`world_asset`, or `ranger_picture`), `id` (the Realm's id) and `file_name`
     (with its extension). It gives `uploadUrl`, `headers` and a `ticket`. The link works for 15 minutes.
  2. Send the file with one PUT and exactly those headers, and nothing else (no sign-in):
     `curl -sS --fail -X PUT -H "Content-Type: <the given type>" --data-binary @<file> "<uploadUrl>"`
  3. `save_upload` with the `ticket`. It needs the person's yes and a confirm code, and answers the file's `url`.
- Every upload gets a new full address. Put an asset's `url` into the world JSON with `update_world_json`, never a
  path on the person's computer.
- `remove_world_asset` takes an asset away and its address stops working: take it out of the world JSON first.
  `remove_picture` with `ranger_picture` takes the Ranger's picture away.
