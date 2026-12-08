---
name: kiduna-organization
description: Use when the person wants to make an Organization on Kiduna, change its details, or see or change its Guide or Scout.
---

# Organizations, Guides and Scouts

**Read first**
- `list_my_dunas`: the person's Organizations and roles.
- `get_duna_details` with `duna_id`: one Organization, and the version a change passes back.
- `get_duna_guide` and `get_duna_scout`: its helpers as they run now. `get_duna_agent_parts`: what each of their
  six parts uses.

**Make**
- `create_duna`: a new Organization. Its maker becomes its Catalyst, and it starts with its Guide and a first
  chapter with a Scout. Add `realm` to make it inside one of the person's Realms.

**Change** (each needs the person's yes and a confirm code; only the Organization's Catalyst or Mages can)
- `update_duna_details`: pass back the version you read.
- `update_duna_guide` and `update_duna_scout`: one part at a time, from the version you read. Its tests run at once.
- `change_duna_agent_part`: assign, remove, or switch on or off one item in one of the six parts.
- `add_to_duna_wisdom`: adds text to the Organization's notes.
- `undo_duna_guide_scout_change`: goes back to the version that was live before the latest change.
