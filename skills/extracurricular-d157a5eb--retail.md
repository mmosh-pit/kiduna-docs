---
name: extracurricular-retail
description: Prepare parts sale or swap offer for the exact permitted Extracurricular Activities case.
---
# Prepare parts sale or swap offer
## Purpose
Part-specific quantity/value/stock and immutable offer preparation.
## When to use
Use for prepare parts sale or swap offer with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "stock-1",
  "use": "parts-sale",
  "part_id": "brake-pad",
  "quantity": 2,
  "unit_usd": 9.5
}
```
## Steps
Verify item identity, source/lot, condition, ownership, compatible intended use and available stock. A swap must record both owners and separate acceptance; no automatic transfer. Publish accurate grade, price/tax responsibility and returns/warranty limits after competent review. Reserve nothing beyond current inventory; retail does not certify suitability for a safety-critical repair. Customer accepts exact immutable terms before local fulfillment recording; preserve financial and custody obligations separately. Restrict unverified/damaged/recalled stock and keep public listing free of owner contact data.
## Output
Part-specific quantity/value/stock and immutable offer preparation.
Human owner: parts and retail steward. Actual output body example is in examples/methods/retail.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Two brake pads at9.50 creates19 USD proposed value against12 available. A13-unit request fails; corrected2 is possible. Later listing price12 USD does not rewrite the accepted9.50 snapshot used for an old return.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: parts-provenance, condition-grade, sale-terms. Test the named test_retail case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.retail; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/retail.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.retail
