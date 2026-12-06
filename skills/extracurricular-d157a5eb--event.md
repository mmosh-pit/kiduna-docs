---
name: extracurricular-event
description: Prepare exhibition or competition for the exact permitted Extracurricular Activities case.
---
# Prepare exhibition or competition
## Purpose
Exhibitor/attendance/revenue plan and event-specific opening/return checklist.
## When to use
Use for prepare exhibition or competition with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "hall-1",
  "use": "exhibition",
  "exhibitors": 8,
  "attendees": 80,
  "ticket_usd": 6.0
}
```
## Steps
Define exhibition/competition purpose, fair criteria, accessible participation and youth supervision. Resolve venue/event-use rights, object custody, display safety, prop rules, crowd/egress, power, insurance and actual local permits with responsible professionals. Handle drone demonstrations only via separately authorized flight pathway; no flight permission follows from event ticket. Obtain display/media licenses separately, offer no-photo participation and private reporting channel. Human producer makes opening/weather/stop decisions; judges disclose conflicts, publish bounded reasons and offer appeal. Reconcile ticket refunds, returned exhibits and cleanup before closing.
## Output
Exhibitor/attendance/revenue plan and event-specific opening/return checklist.
Human owner: event producer. Actual output body example is in examples/methods/event.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
80 tickets×6 gives480 USD within hall cap100;8 exhibitors fit10 stands. Changing requested attendance to101 fails the capacity gate. A narrowed80 plan still needs exact fire/egress and object-custody evidence before human opening.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: venue-use, crowd-egress, display-inspection, media-scope, object-custody. Test the named test_event case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.event; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/event.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.event
