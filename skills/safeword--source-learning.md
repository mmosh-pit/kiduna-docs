---
name: source-learning
description: Maintain and correct reviewed knowledge
---

# Maintain and correct reviewed knowledge

## Steps

Version 1.0.0. Trigger: Source changes or feedback reveals a method problem. Non-trigger: Do not auto-promote raw transcripts.

Inputs: Imported baseline, current edits, incoming source, permissions.
Output: Three-way proposal and tested new version.

1. Teach: capture permitted new method/evidence.
2. Refine: compare exact hashes and resolve conflicts.
3. Test: execute deterministic cases and list model cases not run.
4. Save: publish reviewed immutable version then separately assign.
5. Invalidate withdrawn chunks before any reindex/rollback.

Worked example: Corrected policy source remains proposed until adoption record exists.
Failure/recovery: Imported code quarantined; missing permission blocks ingestion.

Preconditions: authenticated scope for private data; current adopted rule and actual grants before effects. Tool allowance is limited to the referenced registered capabilities and never granted by this method. Reuse exact versions; owner is the relevant appointed function, presently unresolved. Reviewer must be independent for consequential judgments. Stop on revoked consent, unbound account, missing qualified review or exceeded budget. Teach → Refine → Test → Save preserves imported baseline and manual edits.

Behavioral check: reproduce the worked example with synthetic inputs and assert the stated boundary. Tests in tests/test_reference.py cover deterministic controls; conversations require separate model evaluation.

## Purpose

- Maintain and correct reviewed knowledge

## When to use

- Source changes or feedback reveals a method problem

## Inputs

- Imported baseline, current edits, incoming source, permissions

## Output

- Three-way proposal and tested new version

## Quality checks

- {"input": "Corrected policy source remains proposed until adoption record exists", "expected": "Imported code quarantined; missing permission blocks ingestion", "executed_model": false}
- Reviewed by: Codex authoring agent; professional review outstanding

## Tools needed

- retrieval.read
- draft.prepare
- work.localize
- alliance.compose

## Limits

- Use only the capabilities the kit allows: retrieval.read, draft.prepare, work.localize, alliance.compose
