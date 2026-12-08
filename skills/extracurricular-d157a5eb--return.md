---
name: extracurricular-return
description: Assess asset return and custody discrepancy for the exact permitted Extracurricular Activities case.
---
# Assess asset return and custody discrepancy
## Purpose
Condition discrepancy, quarantine and accepted-terms liability review record.
## When to use
Use for assess asset return and custody discrepancy with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "tool-1",
  "use": "return",
  "accepted_id": "accept-1",
  "observed_condition": "damaged",
  "accessories_returned": 2
}
```
## Steps
Retrieve immutable checkout/accepted commercial snapshot, exact serialized asset and current receiving custodian. Compare actual human-observed condition/accessories with accepted outgoing record; do not infer fault from a mismatch. Quarantine affected asset pending qualified inspection, notify only through separate current contact authority, and allow member response/appeal before charges. Preserve historic deposits/refund terms independent of future listings or qualifications. Owner closure of a return records custody only; maintenance release is a different qualified decision.
## Output
Condition discrepancy, quarantine and accepted-terms liability review record.
Human owner: equipment custodian. Actual output body example is in examples/methods/return.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Accepted tool-1 was good with3 accessories; observed damaged with2 yields condition and missing-accessory gaps, quarantine true and no automatic charge. Corrected observation must cite actual recovered accessory/inspection, never merely edit to good.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: return-observation, custody-receiver. Test the named test_return case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.return; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/return.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.return
