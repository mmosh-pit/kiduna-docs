---
name: zero-knowledge-membership
description: Prepare a voluntary membership request for one scoped synthetic or separately authorized professional case.
---
# Prepare a voluntary membership request
Version1.0.1.

## Purpose
An application draft or declined choice without admission/grant. A method grants no access.

## When to use
Use for one explicitly authorized prepare a voluntary membership request case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "person_id": "person-1",
  "choice": "apply"
}
```
Host supplies exact identity/scope separately.

## Steps
Resolve current person representation and explicit choice. Explain proposed membership criteria, practitioner vetting and privacy. Prepare only the application or record a decline without penalty. Admission, professional qualification, appointment, Tool grant and optional contact permission are separate and cannot be inferred from one another.

## Output
An application draft or declined choice without admission/grant. Accountable role: membership steward. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/membership.json and its walkthrough.

## Worked example
See examples/cases/membership.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.membership; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_membership verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.

## Limits

- Use only the capabilities the kit allows: zk.membership
