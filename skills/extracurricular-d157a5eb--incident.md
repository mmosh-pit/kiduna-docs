---
name: extracurricular-incident
description: Prepare safe incident and correction route for the exact permitted Extracurricular Activities case.
---
# Prepare safe incident and correction route
## Purpose
Private incident/corrective packet, current holds and exact owner route.
## When to use
Use for prepare safe incident and correction route with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "tool-1",
  "use": "incident",
  "category": "equipment-damage",
  "summary": "Guard defect reported; affected equipment paused."
}
```
## Steps
Prioritize the actual operator emergency/safeguarding plan and local emergency help when needed; the agent cannot dispatch or investigate independently. Record minimum factual report, location only in authorized case, preserve evidence and separate allegations from findings. The responsible human pauses affected use, supports participants and identifies mandatory reporting through qualified local advice. Issue a bounded corrective plan, owner and inspection/appeal requirements. No automatic guilt, public naming, punishment or return to service follows from this record.
## Output
Private incident/corrective packet, current holds and exact owner route.
Human owner: incident and safeguarding lead. Actual output body example is in examples/methods/incident.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Tool-1 guard report yields a corrective packet under an existing hold. Hold does not block this safe explanation. Qualified maintenance review and separately authorized human release are needed; merely closing complaint does not release equipment.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: exact scoped artifact and applicable human judgment. Test the named test_incident case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.incident; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/incident.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.incident
