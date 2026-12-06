---
name: extracurricular-review
description: Record independent exact-artifact review for the exact permitted Extracurricular Activities case.
---
# Record independent exact-artifact review
## Purpose
Independent criterion-by-criterion review of exact artifact.
## When to use
Use for record independent exact-artifact review with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "bike-1",
  "use": "evidence",
  "record_id": "review-1"
}
```
## Steps
Read prepared body and all mandatory criteria derived from reviewed method requirements. Require qualified independent reviewer distinct from producer/performer and exact current artifact/observation references. Resolve scope, case revision, Domain, method and use consistently; reject contradictory outer metadata. Preserve explicit historical reviews until their actual contract revokes them, not merely because a person later cannot perform new reviews. New review must satisfy current qualification.
## Output
Independent criterion-by-criterion review of exact artifact.
Human owner: independent qualified reviewer. Actual output body example is in examples/methods/review.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Review-1 cannot pass after deleting brake evidence or when reviewer is the performer. Correct evidence and independent bicycle-qualified reviewer produce a review record. New artifact revision supersedes current closure eligibility while old review remains history.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: exact scoped artifact and applicable human judgment. Test the named test_review case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.review; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/review.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Resolve current explicit upstream observation revocation and exact identity/body against the immutable recorded observation. A new independent review requires a new valid observation after revocation.

## Append-only preparation history
Canonical preparation versions are append-only. Same complete body and authenticated envelope identity (excluding request_id) reuse the original entire artifact, producer and original preparation envelope; the new request is separately recorded as a use. A different authenticated producer, payload identity or body creates a new revision. Old canonical versions, accepted observation/review/closure and receipts remain intact. Replay of the same current version is stable; a genuinely superseded artifact cannot become current by replay. Unrelated status alone does not force a revision.

## Limits

- Use only the capabilities the kit allows: ea.review
