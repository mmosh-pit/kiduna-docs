---
name: zero-knowledge-assessment
description: Plan and evaluate an authorized security assessment for one scoped synthetic or separately authorized professional case.
---
# Plan and evaluate an authorized security assessment
Version1.0.1.

## Purpose
A scoped assessment report with finding status, evidence links, exclusions, retest queue and no certification claim. A method grants no access.

## When to use
Use for one explicitly authorized plan and evaluate an authorized security assessment case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "asset_id": "asset-app",
  "targets": [
    {
      "asset_id": "asset-app",
      "tenant": "tenant-a",
      "cloud_account": "cloud-a",
      "address": "192.0.2.10",
      "method": "configuration-review"
    }
  ],
  "rate_per_second": 1,
  "findings": [
    {
      "id": "F1",
      "severity": "high",
      "evidence_id": "ev-config",
      "status": "open"
    }
  ]
}
```
Host supplies exact identity/scope separately.

## Steps
1. Verify written authorization from the actual asset owner and any hosting/third-party owner. Bind tenant, asset, CIDR, cloud account, approved methods, time window, source environment, rate, exclusions, stop triggers, contact and data plan. Discovery does not expand scope; redirects and nested targets require their own authorization.
2. Prepare the non-destructive test plan, rollback/stop communication and evidence custody before work. In this reference consume synthetic configuration findings only; no scanner, exploit or network adapter exists.
3. A qualified practitioner follows the separately approved real method, records minimal reproducible observations, distinguishes false positives and validates severity with business context. Never collect credentials or unrelated records as proof.
4. Deliver exact asset/finding/evidence/version, impact, remediation owner and retest conditions. Independent review checks scope and evidence; retest under renewed current permission. A clean sampled report is not a certification or guarantee.

## Output
A scoped assessment report with finding status, evidence links, exclusions, retest queue and no certification claim. Accountable role: assessment lead. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/assessment.json and its walkthrough.

## Worked example
See examples/cases/assessment.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.assessment; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_assessment verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.

## Limits

- Use only the capabilities the kit allows: zk.assessment
