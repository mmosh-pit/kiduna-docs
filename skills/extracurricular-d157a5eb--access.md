---
name: extracurricular-access
description: Reserve inspected shared equipment for the exact permitted Extracurricular Activities case.
---
# Reserve inspected shared equipment
## Purpose
Exact asset/time reservation with current inspection/qualification and separate custody gate.
## When to use
Use for reserve inspected shared equipment with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "tool-1",
  "use": "fabrication",
  "participant_id": "learner-1",
  "start": "2027-03-01T10:00:00Z",
  "end": "2027-03-01T12:00:00Z"
}
```
## Steps
Match exact serialized asset, inspection revision, allowed process/material, participant authorization and current supervisor. Check downtime and overlapping reservations atomically. Create a bounded local reservation only; physical checkout needs human custody acknowledgement and pre-use inspection. Changed condition or qualification blocks checkout regardless of paid membership. On return compare serialized accessories and condition against checkout, quarantine mismatch, document damage fairly and preserve accepted liability/deposit terms. A returned timestamp is not a maintenance release.
## Output
Exact asset/time reservation with current inspection/qualification and separate custody gate.
Human owner: equipment custodian. Actual output body example is in examples/methods/access.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Tool-1 10:00–12:00 creates one synthetic reservation. Another11:00–13:00 request conflicts without exposing the first borrower. A nonoverlapping13:00–14:00 request succeeds only if current inspection/use authority remains valid.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: tool-inspection, operator-qualification, supervisor-assignment. Test the named test_access case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.access; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/access.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Reservation requires exact participant identity/revision, process/equipment/session/time, current qualified supervision, and applicable participation/guardian/school authorities. Media and contact remain separate. Membership and attendance never confer qualification.

## Limits

- Use only the capabilities the kit allows: ea.access
