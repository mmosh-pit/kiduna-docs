---
name: grounded-answer
description: Answer from permitted evidence
---

# Answer from permitted evidence

## Steps

Version 1.0.0. Trigger: A question needs knowledge or policy status. Non-trigger: Do not answer live balances from vector memory.

Inputs: Question, authenticated scope, permitted sources.
Output: Cited answer with status and limits.

1. Resolve audience and purpose before retrieval.
2. Compare source dates and proposed/adopted status.
3. Quote or paraphrase only relevant evidence and identify conflicts.
4. State unknown facts and responsible resolution owner.

Worked example: A question about the 10% levy receives proposed-scenario status.
Failure/recovery: Stale policy: retrieve authoritative adoption record or state unknown.

Preconditions: authenticated scope for private data; current adopted rule and actual grants before effects. Tool allowance is limited to the referenced registered capabilities and never granted by this method. Reuse exact versions; owner is the relevant appointed function, presently unresolved. Reviewer must be independent for consequential judgments. Stop on revoked consent, unbound account, missing qualified review or exceeded budget. Teach → Refine → Test → Save preserves imported baseline and manual edits.

Behavioral check: reproduce the worked example with synthetic inputs and assert the stated boundary. Tests in tests/test_reference.py cover deterministic controls; conversations require separate model evaluation.

## Purpose

- Answer from permitted evidence

## When to use

- A question needs knowledge or policy status

## Inputs

- Question, authenticated scope, permitted sources

## Output

- Cited answer with status and limits

## Quality checks

- {"input": "A question about the 10% levy receives proposed-scenario status", "expected": "Stale policy: retrieve authoritative adoption record or state unknown", "executed_model": false}
- Reviewed by: Codex authoring agent; professional review outstanding

## Tools needed

- retrieval.read
- draft.prepare
- work.localize
- alliance.compose

## Limits

- Use only the capabilities the kit allows: retrieval.read, draft.prepare, work.localize, alliance.compose
