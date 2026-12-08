---
name: extracurricular-accept
description: Record exact finite-work acceptance for the exact permitted Extracurricular Activities case.
---
# Record exact finite-work acceptance
## Purpose
Immutable synthetic acceptance snapshot.
## When to use
Use for record exact finite-work acceptance with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "community-1",
  "use": "accept-work",
  "offer_id": "offer-1",
  "offer_revision": 1,
  "participant_id": "learner-1"
}
```
## Steps
Resolve authenticated representation, exact published offer, scope, available slot and funded compensation if nonzero. Show duties, deadline if real, review, cancellation and amounts before confirmation. Store immutable accepted terms/body hash and identity, never reference a mutable current offer as history. Source revisions affect new acceptance only; proposed participation never settles payment.
## Output
Immutable synthetic acceptance snapshot.
Human owner: represented participant. Actual output body example is in examples/methods/accept.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Offer-1 revision1 voluntary0 USDC is accepted as accept-work-1. Updating offered terms to revision2 preserves accept-work-1. New acceptance of stale revision1 fails; participant must explicitly accept revised terms.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: exact scoped artifact and applicable human judgment. Test the named test_accept case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.accept; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/accept.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.accept
