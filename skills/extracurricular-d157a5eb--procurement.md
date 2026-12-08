---
name: extracurricular-procurement
description: Compare pooled procurement landed cost for the exact permitted Extracurricular Activities case.
---
# Compare pooled procurement landed cost
## Purpose
Comparable landed-cost and saving calculation with proposal-only funding/custody gates.
## When to use
Use for compare pooled procurement landed cost with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "stock-1",
  "use": "procurement",
  "units": 10,
  "individual_unit_usd": 50.0,
  "bulk_unit_usd": 43.0,
  "freight_usd": 35.0,
  "storage_usd": 20.0,
  "inspection_usd": 15.0
}
```
## Steps
Aggregate only permitted nonidentifying demand with actual signed commitments separately from interest. Verify specification, compatible parts, qualified supplier, lead time, warranty, inspection, storage, transport and unsold stock risk. Compare delivered lifecycle cost against individual purchase at the same specification; volume alone proves no saving. Obtain conflicts disclosures and competing quote rationale. Author a purchase proposal under funding/treasury rules; no order or spending occurs. On receipt human verifies count/lot/condition and reconciles differences before stock acceptance.
## Output
Comparable landed-cost and saving calculation with proposal-only funding/custody gates.
Human owner: procurement steward. Actual output body example is in examples/methods/procurement.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Ten×43+35+20+15=500 USD versus ten×50=500, so saving0 USD. Raising freight to70 makes saving−35; do not call this a discount. Lower bulk price40 gives30 saving only if specification and actual quotes match.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: supplier-qualification, specification-match, purchase-authority. Test the named test_procurement case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.procurement; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/procurement.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.procurement
