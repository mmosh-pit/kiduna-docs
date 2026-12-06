---
name: zero-knowledge-privacy-map
description: Map personal-data processing and minimization for one scoped synthetic or separately authorized professional case.
---
# Map personal-data processing and minimization
Version1.0.1.

## Purpose
A purpose-specific data-flow register and minimization/deletion worklist. A method grants no access.

## When to use
Use for one explicitly authorized map personal-data processing and minimization case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "asset_id": "asset-app",
  "flows": [
    {
      "id": "flow1",
      "purpose": "support",
      "fields": [
        "email",
        "diagnostic-id"
      ],
      "retention_days": 90,
      "destination": "region-a",
      "processor": "processor-a"
    }
  ]
}
```
Host supplies exact identity/scope separately.

## Steps
1. Interview each purpose owner and trace collection, storage, use, disclosure and deletion. Record data subject groups, fields, lawful-basis decision owner, controller/processor role, recipients, transfers and contracts per purpose.
2. Compare each field and retention period with purpose necessity; flag unexplained fields or indefinite retention. Controller/processor status follows actual decisions and contract, not the DUNA label.
3. Produce a purpose-linked processing register and deletion/rights-request routing. Validate a sample end-to-end including backups, derived indexes and recipient copies; deletion limits must be explicit.
4. Privacy counsel validates jurisdiction/legal bases/transfers; engineer validates minimization and access controls. Keep actual data out of the shared Wisdom corpus.

## Output
A purpose-specific data-flow register and minimization/deletion worklist. Accountable role: privacy engineer. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/privacy-map.json and its walkthrough.

## Worked example
See examples/cases/privacy-map.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.privacy-map; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_privacy_map verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.

## Limits

- Use only the capabilities the kit allows: zk.privacy-map
