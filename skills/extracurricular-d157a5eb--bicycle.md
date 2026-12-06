---
name: extracurricular-bicycle
description: Prepare bicycle condition and repair handback for the exact permitted Extracurricular Activities case.
---
# Prepare bicycle condition and repair handback
## Purpose
Bike-specific condition, parts/labor estimate, required test and custody handback packet.
## When to use
Use for prepare bicycle condition and repair handback with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "bike-1",
  "use": "repair",
  "parts": [
    {
      "part_id": "brake-pad",
      "quantity": 2,
      "unit_usd": 9.5
    }
  ],
  "labor_hours": 1.5,
  "labor_rate_usd": 40.0
}
```
## Steps
Record serial/owner intake, condition photographs only with consent, reported fault and use; isolate any uncertain safety-critical condition. Technician uses manufacturer-specific authorized procedure, compatible traceable parts, approved tools and documented checks; this kit supplies no repair instruction or electrical battery procedure. Obtain a priced scope and customer acceptance before physical work. The technician records each actually performed inspection/test and unresolved limitation. A different qualified reviewer checks the exact job and test record; owner accepts custody/limitations separately. A model calculation never certifies roadworthiness. Warranty/return terms remain the accepted snapshot even after catalog changes.
## Output
Bike-specific condition, parts/labor estimate, required test and custody handback packet.
Human owner: qualified bicycle technician. Actual output body example is in examples/methods/bicycle.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Bike-1 has reported brake wear, two pads cost 19 and 1.5 hours cost 60: proposed total79 USD. Missing brake functional-check evidence yields a gap, not a release. Technician submits new exact observation, independent reviewer checks it, then owner may close that revision.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: intake-condition, manufacturer-procedure, parts-provenance, brake-functional-check, custody-return. Test the named test_bicycle case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.bicycle; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/bicycle.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.bicycle
