---
name: extracurricular-costume
description: Prepare costume fit and materials review for the exact permitted Extracurricular Activities case.
---
# Prepare costume fit and materials review
## Purpose
Private fit allowance/material budget, sample/fit checks and prop review boundaries.
## When to use
Use for prepare costume fit and materials review with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "costume-1",
  "use": "costume-build",
  "measurements_cm": {
    "chest": 96,
    "waist": 82
  },
  "fabric_m": 2.5,
  "fabric_usd_per_m": 12.0,
  "notions_usd": 8.5
}
```
## Steps
Obtain private fit requirements and wearer consent without public body measurements. Choose pattern/license and suitable material; check allergies, mobility, sight, heat and ability to remove costume. Use only instructor-approved tools/material methods and ventilation; no hazardous adhesive/paint prescription is generated. Make a reversible sample before cutting final fabric, document fit feedback and changes. Props need actual event-specific review; costume approval never authorizes a weapon. Offer no-photo fitting, accessible pattern notes and repair instructions within instructor competence. Handoff separates maker completion, wearer acceptance and venue entry permission.
## Output
Private fit allowance/material budget, sample/fit checks and prop review boundaries.
Human owner: costuming instructor. Actual output body example is in examples/methods/costume.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
2.5m×12 plus8.50 notions is38.50 USD; fit notes remain private. A restricted prop fails venue review while a soft replacement can be separately reviewed. Corrected pattern rev2 does not overwrite wearer acceptance of rev1.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: pattern-rights, material-tool-check, fit-feedback, venue-prop-review. Test the named test_costume case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.costume; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/costume.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.costume
