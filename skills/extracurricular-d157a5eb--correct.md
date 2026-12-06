---
name: extracurricular-correct
description: Withdraw a current knowledge chunk for the exact permitted Extracurricular Activities case.
---
# Withdraw a current knowledge chunk
## Purpose
Durable local tombstone with retained history.
## When to use
Use for withdraw a current knowledge chunk with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "community-1",
  "use": "knowledge-correction",
  "chunk_id": "ea:chunk:bicycle",
  "reason": "Superseded inspection explanation"
}
```
## Steps
Resolve authorized source steward, exact chunk revision and correction reason. Preserve original bytes, append authoritative withdrawal and invalidate derived/cached disclosure. Replacement text is a reviewed new version; teaching does not instantly publish a Skill. Restoration must merge current withdrawals rather than restore stale access. Downstream recalls require separately bound services and honest uncertainty.
## Output
Durable local tombstone with retained history.
Human owner: knowledge steward. Actual output body example is in examples/methods/correct.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Withdrawal removes bicycle chunk from public retrieval; other authorized chunks remain. Wrong source stewardship is denied. A corrected independently reviewed new revision may later be promoted without deleting lineage.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: exact scoped artifact and applicable human judgment. Test the named test_correct case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.correct; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/correct.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.correct
