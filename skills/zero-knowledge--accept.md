---
name: zero-knowledge-accept
description: Record a synthetic accepted work snapshot for one scoped synthetic or separately authorized professional case.
---
# Record a synthetic accepted work snapshot
Version1.0.1.

## Purpose
A local immutable acceptance snapshot, separate from execution and settlement. A method grants no access.

## When to use
Use for one explicitly authorized record a synthetic accepted work snapshot case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "offer_id": "offer-1",
  "offer_revision": 1,
  "person_id": "person-1"
}
```
Host supplies exact identity/scope separately.

## Steps
Resolve exact reviewed funded current offer, person representation and explicit acceptance. Pin immutable terms including scope, output, compensation currency, cancellation, reviewer and resources. Never rewrite that snapshot when future listing terms change; changed accepted scope needs new consent. No work delivery or payment follows.

## Output
A local immutable acceptance snapshot, separate from execution and settlement. Accountable role: organizer. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/accept.json and its walkthrough.

## Worked example
See examples/cases/accept.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.accept; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_accept verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.


Accepted terms are canonical immutable host records, outside replaceable operational checkpoints. The local acceptance projection is rehydrated after global recovery or a new Runtime. Same acceptance identity cannot be rewritten with different terms.

## Limits

- Use only the capabilities the kit allows: zk.accept
