---
name: mutual-introduction
description: Prepare a two-sided introduction
---

# Prepare a two-sided introduction

## Steps

Version 1.0.0. Trigger: Both opted-in adults request matching help. Non-trigger: Do not infer interest from event attendance.

Inputs: Current consents, self-declared preferences, blocks, scope.
Output: A disclosure proposal after separate mutual opt-in.

1. Filter current eligible candidates within permitted audience.
2. Explain compatible declared factors without hidden scores.
3. Prepare each opt-in request separately.
4. Recheck both choices immediately before any contact release.

Worked example: One withdrawal blocks contact release even after other approval.
Failure/recovery: Unknown send: reconcile original effect before retry.

Preconditions: authenticated scope for private data; current adopted rule and actual grants before effects. Tool allowance is limited to the referenced registered capabilities and never granted by this method. Reuse exact versions; owner is the relevant appointed function, presently unresolved. Reviewer must be independent for consequential judgments. Stop on revoked consent, unbound account, missing qualified review or exceeded budget. Teach → Refine → Test → Save preserves imported baseline and manual edits.

Behavioral check: reproduce the worked example with synthetic inputs and assert the stated boundary. Tests in tests/test_reference.py cover deterministic controls; conversations require separate model evaluation.

## Purpose

- Prepare a two-sided introduction

## When to use

- Both opted-in adults request matching help

## Inputs

- Current consents, self-declared preferences, blocks, scope

## Output

- A disclosure proposal after separate mutual opt-in

## Quality checks

- {"input": "One withdrawal blocks contact release even after other approval", "expected": "Unknown send: reconcile original effect before retry", "executed_model": false}
- Reviewed by: Codex authoring agent; professional review outstanding

## Tools needed

- retrieval.read
- draft.prepare
- work.localize
- alliance.compose

## Limits

- Use only the capabilities the kit allows: retrieval.read, draft.prepare, work.localize, alliance.compose
