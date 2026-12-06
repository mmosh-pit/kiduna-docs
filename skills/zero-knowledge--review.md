---
name: zero-knowledge-review
description: Record independent artifact review for one scoped synthetic or separately authorized professional case.
---
# Record independent artifact review
Version1.0.2.

## Purpose
An independent review of one exact artifact and criterion set. A method grants no access.

## When to use
Use for one explicitly authorized record independent artifact review case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "attestation_id": "review-1"
}
```
Host supplies exact identity/scope separately.

## Steps
Resolve currently qualified unconflicted reviewer distinct from producer and closing owner. Check exact artifact, method/Domain, revision, criteria and evidence. Unknown mandatory criteria cannot pass. Record review separately from implementation/closure; later reviewer departure alone does not revoke a valid historical review, but explicit revocation or changed artifact invalidates its use.

## Output
An independent review of one exact artifact and criterion set. Accountable role: independent qualified reviewer. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/review.json and its walkthrough.

## Worked example
See examples/cases/review.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.review; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_review verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.


Accepted review history stores the exact attestation, qualification/scope at acceptance and protected-evidence digest in the trusted host ledger. Future operation/domain removal or reviewer departure alone does not invalidate that unchanged historical review. New review calls still require current qualifications. Explicit review revocation, evidence replacement, artifact mismatch or supersession blocks closure. Current owner and case/privacy authority are always required.


Revision 1.0.2: trusted human delivery anchors bind the entire outer envelope, including producer, exact artifact identity/revision and body digest. Observation, independent review and closure all compare that canonical envelope. The observer must be the recorded producer. This Zero Knowledge charter requires producer, qualified independent reviewer and closing owner to be three separate humans; even a canonically provisioned producer-owner collision is denied. Accepted historical reviewer qualifications retain the existing nonrevocation semantics. Anchors are host-authority state outside operational rollback; fixture provisioning is privileged test setup, never caller-supplied approval.

## Limits

- Use only the capabilities the kit allows: zk.review
