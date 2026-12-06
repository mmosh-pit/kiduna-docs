---
name: extracurricular-close
description: Record owner closure under exact review for the exact permitted Extracurricular Activities case.
---
# Record owner closure under exact review
## Purpose
Owner closure receipt distinct from outcome and settlement.
## When to use
Use for record owner closure under exact review with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "bike-1",
  "use": "evidence",
  "record_id": "closure-1"
}
```
## Steps
Require exact canonical prepared artifact, qualified observation, accepted requirements and independently reviewed body/revision. Resolve current owner authority for closure and explicit review revocation/current-artifact lineage. Record acceptance or rejected/gap disposition without claiming physical truth, outcome or payment. Historic receipt reads remain distinct; newer artifact heads and revocations survive operational restore.
## Output
Owner closure receipt distinct from outcome and settlement.
Human owner: accountable service owner. Actual output body example is in examples/methods/close.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Closure-1 points to bicycle artifact1/review1. Altered case revision or newer artifact2 blocks new closure. Correct current review2 permits closure2; restoring older checkpoint cannot resurrect artifact1 as eligible.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: exact scoped artifact and applicable human judgment. Test the named test_close case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.close; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/close.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Owner closure resolves current explicit review and upstream observation revocation and exact prepared artifact. Future loss of reviewer qualification alone does not invalidate an accepted historical review.

## Append-only preparation history
Canonical preparation versions are append-only. Same complete body and authenticated envelope identity (excluding request_id) reuse the original entire artifact, producer and original preparation envelope; the new request is separately recorded as a use. A different authenticated producer, payload identity or body creates a new revision. Old canonical versions, accepted observation/review/closure and receipts remain intact. Replay of the same current version is stable; a genuinely superseded artifact cannot become current by replay. Unrelated status alone does not force a revision.

## Limits

- Use only the capabilities the kit allows: ea.close
