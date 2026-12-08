---
name: coordination-review
description: Review evidence and recover a blocked handoff
---

# Review evidence and recover a blocked handoff

## Steps

Version 1.0.0. Trigger: Work reaches review or an effect has uncertain result. Non-trigger: Do not treat completion as impact or payment.

Inputs: Pinned terms, evidence IDs, reviewer authority, effect log.
Output: Criterion decisions and next permitted step.

1. Check independent reviewer and exact evidence revision.
2. Preserve unaffected prior reviews.
3. Reconcile unknown effect before retry.
4. Return explicit blocker or closure proposal to owner.

Worked example: Venue failure opens cancellation/refund work with old terms preserved.
Failure/recovery: Conflicted reviewer reassigns before decision.

Preconditions: authenticated scope for private data; current adopted rule and actual grants before effects. Tool allowance is limited to the referenced registered capabilities and never granted by this method. Reuse exact versions; owner is the relevant appointed function, presently unresolved. Reviewer must be independent for consequential judgments. Stop on revoked consent, unbound account, missing qualified review or exceeded budget. Teach → Refine → Test → Save preserves imported baseline and manual edits.

Behavioral check: reproduce the worked example with synthetic inputs and assert the stated boundary. Tests in tests/test_reference.py cover deterministic controls; conversations require separate model evaluation.

## Purpose

- Review evidence and recover a blocked handoff

## When to use

- Work reaches review or an effect has uncertain result

## Inputs

- Pinned terms, evidence IDs, reviewer authority, effect log

## Output

- Criterion decisions and next permitted step

## Quality checks

- {"input": "Venue failure opens cancellation/refund work with old terms preserved", "expected": "Conflicted reviewer reassigns before decision", "executed_model": false}
- Reviewed by: Codex authoring agent; professional review outstanding

## Tools needed

- retrieval.read
- draft.prepare
- work.localize
- alliance.compose

## Limits

- Use only the capabilities the kit allows: retrieval.read, draft.prepare, work.localize, alliance.compose
