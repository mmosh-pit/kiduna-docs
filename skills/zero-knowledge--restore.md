---
name: zero-knowledge-restore
description: Prepare and evaluate an isolated recovery rehearsal for one scoped synthetic or separately authorized professional case.
---
# Prepare and evaluate an isolated recovery rehearsal
Version1.0.1.

## Purpose
A recovery rehearsal acceptance matrix, failures and separately gated restoration handoff. A method grants no access.

## When to use
Use for one explicitly authorized prepare and evaluate an isolated recovery rehearsal case; all examples use isolated synthetic assets.
No network scan, exploit, client credential/log collection or live operational action is available.

## Inputs
```json
{
  "asset_id": "asset-app",
  "backup_id": "backup-1",
  "expected_digest": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
  "observed_digest": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
  "rpo_hours": 4,
  "rto_hours": 8,
  "observed_loss_hours": 2,
  "observed_restore_hours": 6
}
```
Host supplies exact identity/scope separately.

## Steps
1. Select an owner-authorized, current backup and isolated restore environment, verify provenance and integrity, and preserve the original. A backup timestamp alone does not prove a usable restore.
2. Rehearse under qualified staff using sanitized synthetic evidence here. Compare required service dependencies, access controls and current revocation/tombstone state before reconnecting anything.
3. Evaluate integrity, observed data-loss and restoration time against accepted RPO/RTO. Failed criteria keep release held; investigate/repair and rehearse a new revision without erasing the failed evidence.
4. Actual system owner authorizes production restoration separately after independent functional/security checks. Preserve current credential revocations, deletions and case holds even when restoring older operational checkpoints.

## Output
A recovery rehearsal acceptance matrix, failures and separately gated restoration handoff. Accountable role: recovery lead and system owner. Use materialized body/revision/digest and separately authenticated human evidence. Actual checks appear in examples/cases/restore.json and its walkthrough.

## Worked example
See examples/cases/restore.md for actual input, procedural decisions, resulting body and failure/correction. The file is a complete case, not a planned exercise.

## Tools needed
Capability zk.restore; current host grants and eligible reviewed catalog; purpose-specific data access. Exact schemas in Tools registry. No invented permission or professional qualification.

## Quality checks
Run tests/test_reference.py; named case test_case_restore verifies actual semantic output and failure/recovery. Separate prepared artifact, human delivery observation, independent review, owner closure, outcome and payment. Model quality/live execution not run. Teach → Refine → Test → Save produces a new reviewed immutable version; imports quarantined and old accepted terms pinned.

## Reviewed delivery contract, revision 1.0.1
The independently pinned work/human-delivery-contracts.json defines the complete required delivered body and immutable mandatory criterion set for each artifact-producing method. A delivery must retain every required domain field, substantive test evidence and limitations, exact prepared id/revision/digest/method/Domain, and exact case/revision/asset context. Review recomputes both complete body digests and checks both authoritative current artifact heads. Removing a body field or criterion does not reduce the requirements. The protected synthetic evidence body is hashed into accepted review history. A passing fixture declaration demonstrates protocol integrity; it cannot prove physical performance. Complete success/failure/correction and qualified handoff bodies are materialized in examples/04-review-repairs/.

## Limits

- Use only the capabilities the kit allows: zk.restore
