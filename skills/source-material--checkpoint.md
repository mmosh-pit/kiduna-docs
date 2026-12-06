---
name: source-material-checkpoint
description: Create case-scoped operational checkpoint for an exact permitted Source Material case.
---
# Create case-scoped operational checkpoint

## Purpose
Scoped reversible checkpoint token. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{}
```

## Steps
Snapshot only this case’s reversible operational drafts/cache metadata. Preserve canonical accepted terms, current source withdrawals, monetary liabilities and report heads outside rollback. Checkpoint digest and exact scope are validated; unrelated case records must never enter the snapshot.

## Output
Scoped reversible checkpoint token. Accountable role: Case operator. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/checkpoint.json. No generic digest substitutes for the service result.

## Worked decision
Case-A snapshot excludesCase-B drafts; laterBwrite remains byte-identical afterArestore.

## Quality checks
current-case-scope. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_checkpoint plus alternate-input and scope controls.

## Tools needed
Capability sm.checkpoint; methods grant no tools. Dependencies: exact authenticated case and relevant evidence. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Allocation after recovery
Allocate Alliance, work and checkpoint IDs under the host lock with persistent monotonic counters and a maximum-existing-ID collision check. Counters are canonical host state and survive scoped restore/restart; no len(table)+1 reuse. Reject an existing allocated ID rather than overwriting its case or owner. Natural order/return/credit/artifact and human-record identities remain distinct from these counters. Only compose/work collisions were reproduced in review; checkpoint allocation was audited and made consistent without claiming a reproduced checkpoint collision. Restoring an authorized damaged draft is permitted; current eligibility still governs discovery and subsequent effects.

## Limits

- Use only the capabilities the kit allows: sm.checkpoint
