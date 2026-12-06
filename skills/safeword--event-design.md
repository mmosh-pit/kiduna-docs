---
name: event-design
description: Design a finite hosted event
---

# Design a finite hosted event

## Steps

Version 1.0.0. Trigger: Host asks to prepare an event. Non-trigger: Do not treat an unreviewed venue as ready.

Inputs: Venue, roster, access needs, budget, accepted ticket terms.
Output: Run-of-show and readiness criteria.

1. Inspect accessibility/capacity and emergency route.
2. Bind trained lead and backup; reserve support time.
3. Draft conduct, photo, cancellation and reporting information.
4. Obtain independent readiness review before publication.

Worked example: Backup absence creates replacement/cancellation work.
Failure/recovery: Insufficient venue capacity: reduce seats or select alternative with fresh review.

Preconditions: authenticated scope for private data; current adopted rule and actual grants before effects. Tool allowance is limited to the referenced registered capabilities and never granted by this method. Reuse exact versions; owner is the relevant appointed function, presently unresolved. Reviewer must be independent for consequential judgments. Stop on revoked consent, unbound account, missing qualified review or exceeded budget. Teach → Refine → Test → Save preserves imported baseline and manual edits.

Behavioral check: reproduce the worked example with synthetic inputs and assert the stated boundary. Tests in tests/test_reference.py cover deterministic controls; conversations require separate model evaluation.

## Purpose

- Design a finite hosted event

## When to use

- Host asks to prepare an event

## Inputs

- Venue, roster, access needs, budget, accepted ticket terms

## Output

- Run-of-show and readiness criteria

## Quality checks

- {"input": "Backup absence creates replacement/cancellation work", "expected": "Insufficient venue capacity: reduce seats or select alternative with fresh review", "executed_model": false}
- Reviewed by: Codex authoring agent; professional review outstanding

## Tools needed

- retrieval.read
- draft.prepare
- work.localize
- alliance.compose

## Limits

- Use only the capabilities the kit allows: retrieval.read, draft.prepare, work.localize, alliance.compose
