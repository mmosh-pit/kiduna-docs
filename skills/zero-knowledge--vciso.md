---
name: zero-knowledge-vciso
description: Prepare a vCISO risk and board service packet for one scoped synthetic or separately authorized professional case.
---
# Prepare a vCISO risk and board service packet
Version1.0.1.

## Purpose
A board-ready control/risk/budget packet and explicit decision queue. A method grants no access.

## When to use
Use for one explicitly authorized prepare a vciso risk and board service packet case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "asset_id": "asset-app",
  "controls": [
    {
      "id": "backup",
      "status": "gap",
      "owner": "ops",
      "budget_usd": 3000
    },
    {
      "id": "access",
      "status": "implemented",
      "owner": "iam",
      "budget_usd": 0
    }
  ],
  "budget_usd": 4000
}
```
Host supplies exact identity/scope separately.

## Steps
1. Agree mandate, reporting line, service hours, conflict disclosure and escalation authority. A fractional advisor does not silently become the client’s accountable officer.
2. Reconcile current risk register, incidents, control evidence, obligations and spend commitments. Classify each item as observed, reported, unverified or proposed; avoid compliance attestation language.
3. Prioritize costed remediation within funded capacity, list unfunded risk decisions and prepare an accessible board narrative with evidence references. Separate risk acceptance from agent recommendations.
4. Qualified client leadership decides budgets and exceptions; track owners and next review triggers. Retainer renewal measures actual response/delivery performance and exclusions rather than promising unlimited availability.

## Output
A board-ready control/risk/budget packet and explicit decision queue. Accountable role: qualified fractional CISO. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/vciso.json and its walkthrough.

## Worked example
See examples/cases/vciso.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.vciso; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_vciso verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.

## Limits

- Use only the capabilities the kit allows: zk.vciso
