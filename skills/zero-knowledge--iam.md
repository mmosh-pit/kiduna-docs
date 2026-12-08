---
name: zero-knowledge-iam
description: Prepare an identity and access change plan for one scoped synthetic or separately authorized professional case.
---
# Prepare an identity and access change plan
Version1.0.1.

## Purpose
An identity exception register and reversible least-privilege change plan. A method grants no access.

## When to use
Use for one explicitly authorized prepare an identity and access change plan case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "asset_id": "asset-app",
  "identities": [
    {
      "id": "svc-build",
      "privileged": true,
      "mfa": false,
      "stale_days": 100
    },
    {
      "id": "user-a",
      "privileged": false,
      "mfa": true,
      "stale_days": 5
    }
  ]
}
```
Host supplies exact identity/scope separately.

## Steps
1. Reconcile application identities, authoritative owners and joiner/mover/leaver sources using an approved sanitized export. Separate human, service and emergency identities; never request passwords or tokens.
2. Flag unnecessary privilege, missing appropriate strong authentication and stale access for owner review. Do not auto-disable an emergency or production service identity from an inactivity heuristic.
3. Draft least-privilege changes with dependency tests, break-glass custody, customer communication and rollback. Pilot in a controlled environment; qualified owner approves each actual account change.
4. Independently verify access granted and denied, session revocation, emergency access and offboarding. Record separate human implementation and review evidence; the tool produces a change plan only.

## Output
An identity exception register and reversible least-privilege change plan. Accountable role: IAM engineer. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/iam.json and its walkthrough.

## Worked example
See examples/cases/iam.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.iam; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_iam verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.

## Limits

- Use only the capabilities the kit allows: zk.iam
