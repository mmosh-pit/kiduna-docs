---
name: source-material-restore
description: Restore case-scoped operational drafts for an exact permitted Source Material case.
---
# Restore case-scoped operational drafts

## Purpose
Scoped restore result with no replayed external effect. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "checkpoint_id": "checkpoint-1"
}
```

## Steps
Authenticate current case and exact checkpoint; validate all record scopes and current Scout integrity before applying any mutation. Restore only authorized reversible case records; preserve newer disjoint-case writes, canonical withdrawals, accepted terms, credits and report heads. Clear only affected-case caches; recheck current eligibility on next use. Restart uses the same authoritative host state.

## Output
Scoped restore result with no replayed external effect. Accountable role: Case operator. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/restore.json. No generic digest substitutes for the service result.

## Worked decision
RestoreAafterBwrite preservesBhash/cache; withdrawn paper-r2 stays unavailable and newer current report head remains.

## Quality checks
current-case-scope; checkpoint-integrity; canonical-state-preservation. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_restore plus alternate-input and scope controls.

## Tools needed
Capability sm.restore; methods grant no tools. Dependencies: exact authenticated case and relevant evidence. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Allocation after recovery
Allocate Alliance, work and checkpoint IDs under the host lock with persistent monotonic counters and a maximum-existing-ID collision check. Counters are canonical host state and survive scoped restore/restart; no len(table)+1 reuse. Reject an existing allocated ID rather than overwriting its case or owner. Natural order/return/credit/artifact and human-record identities remain distinct from these counters. Only compose/work collisions were reproduced in review; checkpoint allocation was audited and made consistent without claiming a reproduced checkpoint collision. Restoring an authorized damaged draft is permitted; current eligibility still governs discovery and subsequent effects.

## Limits

- Use only the capabilities the kit allows: sm.restore
