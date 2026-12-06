---
name: extracurricular-maker
description: Scope maker fabrication for the exact permitted Extracurricular Activities case.
---
# Scope maker fabrication
## Purpose
Fabrication quantity/hour/waste plan, first-piece evidence and supervised handoff.
## When to use
Use for scope maker fabrication with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "tool-1",
  "use": "fabrication",
  "material_id": "plywood-1",
  "units": 4,
  "hours_per_unit": 0.5,
  "waste_fraction": 0.1
}
```
## Steps
Define intended object and tolerances, material provenance and actual machine/process limits. Supervisor chooses a reviewed manufacturer/local procedure, ventilation/extraction, guarding, training and direct supervision appropriate to the actual equipment. Membership and attendance are not qualification. Create drawing, bill of materials and first-piece inspection before repeat production. Stop at unknown material, damaged guard, maintenance lapse or failed measurement; never generate hazardous machine instructions. Record human inspection of actual output against tolerances and exact drawing revision, then independent review and owner acceptance. Scrap/waste and cleanup are part of completion.
## Output
Fabrication quantity/hour/waste plan, first-piece evidence and supervised handoff.
Human owner: qualified workshop supervisor. Actual output body example is in examples/methods/maker.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Four units at0.5h require2 machine-hours plus allowance. Tool-1 quarantine blocks use even if a slot is free. After qualified maintenance release and a revised first-piece observation, reviewer checks the exact drawing and output; no automatic machine start occurs.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: drawing, material-provenance, tool-inspection, operator-qualification, first-piece-inspection. Test the named test_maker case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.maker; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/maker.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.maker
