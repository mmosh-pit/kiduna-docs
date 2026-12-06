---
name: partner-review
description: Qualify a partner or commissioned engagement
---

# Qualify a partner or commissioned engagement

## Steps

Version 1.0.0. Trigger: A venue, sponsor or buyer is proposed. Non-trigger: Do not contact from a public directory alone.

Inputs: Counterparty evidence, purpose, budget, privacy terms.
Output: Due-diligence recommendation and contract draft.

1. Check delivery and local qualifications.
2. Specify scope, price, cancellation and data handling.
3. Reject member-data access as sponsorship consideration.
4. Prepare exact signature/outreach intent under actual grant.

Worked example: Commissioned education uses aggregate learner feedback only.
Failure/recovery: Unverified partner remains candidate, not announced partnership.

Preconditions: authenticated scope for private data; current adopted rule and actual grants before effects. Tool allowance is limited to the referenced registered capabilities and never granted by this method. Reuse exact versions; owner is the relevant appointed function, presently unresolved. Reviewer must be independent for consequential judgments. Stop on revoked consent, unbound account, missing qualified review or exceeded budget. Teach → Refine → Test → Save preserves imported baseline and manual edits.

Behavioral check: reproduce the worked example with synthetic inputs and assert the stated boundary. Tests in tests/test_reference.py cover deterministic controls; conversations require separate model evaluation.

## Purpose

- Qualify a partner or commissioned engagement

## When to use

- A venue, sponsor or buyer is proposed

## Inputs

- Counterparty evidence, purpose, budget, privacy terms

## Output

- Due-diligence recommendation and contract draft

## Quality checks

- {"input": "Commissioned education uses aggregate learner feedback only", "expected": "Unverified partner remains candidate, not announced partnership", "executed_model": false}
- Reviewed by: Codex authoring agent; professional review outstanding

## Tools needed

- retrieval.read
- draft.prepare
- work.localize
- alliance.compose

## Limits

- Use only the capabilities the kit allows: retrieval.read, draft.prepare, work.localize, alliance.compose
