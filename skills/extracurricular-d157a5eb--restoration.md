---
name: extracurricular-restoration
description: Scope restoration and custom vehicle work for the exact permitted Extracurricular Activities case.
---
# Scope restoration and custom vehicle work
## Purpose
Assessment scope, preservation alternatives, costed specialist handoff and return limitations.
## When to use
Use for scope restoration and custom vehicle work with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "vehicle-1",
  "use": "restoration-assessment",
  "assessment_hours": 3.0,
  "rate_usd": 55.0,
  "materials_usd": 120.0
}
```
## Steps
Document owner, object identity, provenance, intended display/road use and preservation goals before intervention. Separate reversible conservation from structural, electrical, fuel, pressurized, welding or roadworthiness work. Competent specialists set procedures and local legal/insurance boundaries; this packet does not supply hazardous repair steps. Compare stabilize/display versus licensed repair alternatives with costs and retained original parts. Photograph only with permission, record discovered defects, stop and re-scope hidden damage. Final specialist inspection and separate owner custody acceptance bind the exact object/work revision. Road use requires separately verified applicable registration/inspection/transport authority.
## Output
Assessment scope, preservation alternatives, costed specialist handoff and return limitations.
Human owner: qualified restoration professional. Actual output body example is in examples/methods/restoration.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Three hours×55 plus120 materials yields285 USD assessment package. Corrosion found after intake triggers a hold and revised scope, not an inferred structural repair. A display-only restoration remains explicitly barred from road-use claims.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: owner-provenance, condition-survey, specialist-scope, inspection-limitations, custody-return. Test the named test_restoration case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.restoration; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/restoration.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.restoration
