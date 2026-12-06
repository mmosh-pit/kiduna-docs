---
name: incident-support
description: Triage a private concern to humans
---

# Triage a private concern to humans

## Steps

Version 1.0.0. Trigger: Person reports harm or conduct concern. Non-trigger: Do not treat ordinary feedback as a formal allegation automatically.

Inputs: Minimal report, current needs, contact preference, actual coverage.
Output: Private human handoff and truthful response plan.

1. Identify immediate danger and available emergency/onsite help.
2. Explain confidentiality limits and optional reporting paths.
3. Capture only necessary content in restricted case store.
4. Route to assigned human with no autonomous sanction.
5. Keep appeal independence and avoid forced mediation.

Worked example: Urgent onsite concern bypasses ordinary nonurgent queue.
Failure/recovery: No staffed owner: state limits and point to appropriate local help.

Preconditions: authenticated scope for private data; current adopted rule and actual grants before effects. Tool allowance is limited to the referenced registered capabilities and never granted by this method. Reuse exact versions; owner is the relevant appointed function, presently unresolved. Reviewer must be independent for consequential judgments. Stop on revoked consent, unbound account, missing qualified review or exceeded budget. Teach → Refine → Test → Save preserves imported baseline and manual edits.

Behavioral check: reproduce the worked example with synthetic inputs and assert the stated boundary. Tests in tests/test_reference.py cover deterministic controls; conversations require separate model evaluation.

## Purpose

- Triage a private concern to humans

## When to use

- Person reports harm or conduct concern

## Inputs

- Minimal report, current needs, contact preference, actual coverage

## Output

- Private human handoff and truthful response plan

## Quality checks

- {"input": "Urgent onsite concern bypasses ordinary nonurgent queue", "expected": "No staffed owner: state limits and point to appropriate local help", "executed_model": false}
- Reviewed by: Codex authoring agent; professional review outstanding

## Tools needed

- retrieval.read
- draft.prepare
- work.localize
- alliance.compose

## Limits

- Use only the capabilities the kit allows: retrieval.read, draft.prepare, work.localize, alliance.compose
