---
name: orientation
description: Orient a person to voluntary choices
---

# Orient a person to voluntary choices

## Steps

Version 1.0.0. Trigger: A person asks how to participate. Non-trigger: Do not trigger for a reported urgent incident.

Inputs: Question, permitted public service information.
Output: A small optional next step.

1. Ask whether friendship, dating, learning or contribution is relevant without requiring labels.
2. Explain separate join/contact/work choices and current service status.
3. Offer browse, save, draft or decline; do not enroll.

Worked example: A friendship-only newcomer gets an interest-group draft, never matching opt-in.
Failure/recovery: Missing location: use broad area only if necessary; no home address.

Preconditions: authenticated scope for private data; current adopted rule and actual grants before effects. Tool allowance is limited to the referenced registered capabilities and never granted by this method. Reuse exact versions; owner is the relevant appointed function, presently unresolved. Reviewer must be independent for consequential judgments. Stop on revoked consent, unbound account, missing qualified review or exceeded budget. Teach → Refine → Test → Save preserves imported baseline and manual edits.

Behavioral check: reproduce the worked example with synthetic inputs and assert the stated boundary. Tests in tests/test_reference.py cover deterministic controls; conversations require separate model evaluation.

## Purpose

- Orient a person to voluntary choices

## When to use

- A person asks how to participate

## Inputs

- Question, permitted public service information

## Output

- A small optional next step

## Quality checks

- {"input": "A friendship-only newcomer gets an interest-group draft, never matching opt-in", "expected": "Missing location: use broad area only if necessary; no home address", "executed_model": false}
- Reviewed by: Codex authoring agent; professional review outstanding

## Tools needed

- retrieval.read
- draft.prepare
- work.localize
- alliance.compose

## Limits

- Use only the capabilities the kit allows: retrieval.read, draft.prepare, work.localize, alliance.compose
