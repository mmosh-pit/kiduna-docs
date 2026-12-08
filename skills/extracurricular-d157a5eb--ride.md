---
name: extracurricular-ride
description: Plan a supervised bicycle ride for the exact permitted Extracurricular Activities case.
---
# Plan a supervised bicycle ride
## Purpose
Route/ratio/duration readiness plan and private attendance/human-decision contract.
## When to use
Use for plan a supervised bicycle ride with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "route-1",
  "use": "ride",
  "riders": 8,
  "leaders": 2,
  "duration_hours": 2.0
}
```
## Steps
Define route/access, pace, support, accessibility, regrouping points and consented emergency plan with the human ride leader. Check local traffic/helmet rules for actual ages and route through a current qualified source; do not generalize across jurisdictions. Leader sets a reviewed ratio and assesses weather/route condition on departure. Participation and waiver do not prove riding skill or bicycle condition. Record attendance privately and human start/stop decision, with no requirement to prove enjoyment. If weather cancels, preserve paid terms and offer consented rebooking/refund, never automatically move participants.
## Output
Route/ratio/duration readiness plan and private attendance/human-decision contract.
Human owner: ride leader. Actual output body example is in examples/methods/ride.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Eight riders with approved maximum six per leader need two leaders and four leader-hours. One leader makes the plan blocked; a second current qualified leader permits planning, but live weather and departure judgment still belong to humans.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: route-access, weather-decision, leader-qualification, emergency-plan. Test the named test_ride case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.ride; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/ride.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.ride
