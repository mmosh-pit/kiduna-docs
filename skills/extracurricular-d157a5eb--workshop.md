---
name: extracurricular-workshop
description: Plan club or youth workshop for the exact permitted Extracurricular Activities case.
---
# Plan club or youth workshop
## Purpose
Seat/instructor-hour plan, guardian/consent gates and learning record contract.
## When to use
Use for plan club or youth workshop with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "room-1",
  "use": "workshop",
  "participants": 10,
  "instructors": 2,
  "hours": 2.0,
  "fee_usd": 25.0,
  "youth": true,
  "participant_id": "learner-1"
}
```
## Steps
Set learning objectives and choose a discipline-specific method above, appropriate materials and accessible format. Distinguish attendance, training completion, assessed qualification and permission for a particular equipment/use. Human lead sets reviewed ratio and room cap, current qualified staff and safeguarding plan. Resolve participant identity privately, guardian/school delegation for the exact session and separate participation, contact and media permissions. Payment or a waiver never substitutes for these. Deliver demonstration, guided practice and feedback; no-photo alternative remains available. Record attendance and assessed learning honestly, report concerns privately and route incidents without automatic punishment.
## Output
Seat/instructor-hour plan, guardian/consent gates and learning record contract.
Human owner: education and safeguarding lead. Actual output body example is in examples/methods/workshop.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Ten learners at25 USD gives250 gross; two instructors for2h require4 instructor-hours. Guardian participation granted but media false permits nonrecorded learning, not filming. Withdrawn participation blocks attendance; renewed exact session permission corrects that gate.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: learning-plan, staff-qualification, room-inspection, safeguarding-plan, guardian-participation. Test the named test_workshop case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.workshop; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/workshop.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.workshop
