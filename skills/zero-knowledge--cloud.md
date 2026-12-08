---
name: zero-knowledge-cloud
description: Prepare a cloud hardening change set for one scoped synthetic or separately authorized professional case.
---
# Prepare a cloud hardening change set
Version1.0.1.

## Purpose
A cloud configuration gap table and staged hardening/rollback packet. A method grants no access.

## When to use
Use for one explicitly authorized prepare a cloud hardening change set case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "asset_id": "asset-app",
  "resources": [
    {
      "id": "bucket-1",
      "cloud_account": "cloud-a",
      "public": true,
      "encrypted": true,
      "logging": false
    }
  ]
}
```
Host supplies exact identity/scope separately.

## Steps
1. Confirm exact cloud account/resource owner and approved inventory export; inherited cloud account access does not authorize every resource or tenant.
2. Inspect intended exposure, encryption/key custody, logging and service dependencies. Public content hosting is not automatically a defect; this case concerns the private app evidence bucket.
3. Produce resource-specific proposed configuration changes, expected access failures, cost impact, staged test and exact rollback values. Separate policy, key, network and logging effects for actual confirmations.
4. A qualified change owner executes only the approved change window; independent reviewer verifies application behavior and audit coverage. Keep previous configuration immutable and roll back on explicit acceptance failure.

## Output
A cloud configuration gap table and staged hardening/rollback packet. Accountable role: cloud security engineer. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/cloud.json and its walkthrough.

## Worked example
See examples/cases/cloud.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.cloud; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_cloud verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.

## Limits

- Use only the capabilities the kit allows: zk.cloud
