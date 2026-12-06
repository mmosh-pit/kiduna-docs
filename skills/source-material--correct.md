---
name: source-material-correct
description: Record source withdrawal for an exact permitted Source Material case.
---
# Record source withdrawal

## Purpose
Current source tombstone and immutable correction history. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "document_id": "sm:doc:paper",
  "reason": "sampling method superseded"
}
```

## Steps
Authenticate current document owner and exact case, including reviewed replacement IDs. Append an immutable withdrawal event, invalidate future retrieval/derived answers, retain permitted protected audit lineage, and require a distinct reviewed replacement. Operational restore never erases current withdrawal. This local tombstone is not a guarantee that external copies were deleted.

## Output
Current source tombstone and immutable correction history. Accountable role: Knowledge steward. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/correct.json. No generic digest substitutes for the service result.

## Worked decision
Withdraw sm:doc:paper; install reviewed paper-r2 then withdraw that ID under its own owner grant. Both stay withdrawn across new Runtime and scoped restore.

## Quality checks
source-owner-current-grant. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_correct plus alternate-input and scope controls.

## Tools needed
Capability sm.correct; methods grant no tools. Dependencies: exact authenticated case and relevant evidence. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Limits

- Use only the capabilities the kit allows: sm.correct
