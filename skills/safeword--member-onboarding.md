---
name: member-onboarding
description: Prepare adult membership intake
---

# Prepare adult membership intake

## Steps

Version 1.0.0. Trigger: A person requests admission. Non-trigger: Do not run from a mere page view.

Inputs: Consent, minimum eligibility evidence, adopted membership rule.
Output: Separate admission and consent intents.

1. Explain provider purpose/retention and alternatives.
2. Validate minimum adult attestation without storing raw ID.
3. Route mismatch privately to qualified reviewer.
4. Separate conduct acknowledgment, membership request and optional Alliance join.

Worked example: A referral still needs eligibility; no public rejection.
Failure/recovery: Provider failure: pause admission; allow public reading.

Preconditions: authenticated scope for private data; current adopted rule and actual grants before effects. Tool allowance is limited to the referenced registered capabilities and never granted by this method. Reuse exact versions; owner is the relevant appointed function, presently unresolved. Reviewer must be independent for consequential judgments. Stop on revoked consent, unbound account, missing qualified review or exceeded budget. Teach → Refine → Test → Save preserves imported baseline and manual edits.

Behavioral check: reproduce the worked example with synthetic inputs and assert the stated boundary. Tests in tests/test_reference.py cover deterministic controls; conversations require separate model evaluation.

## Purpose

- Prepare adult membership intake

## When to use

- A person requests admission

## Inputs

- Consent, minimum eligibility evidence, adopted membership rule

## Output

- Separate admission and consent intents

## Quality checks

- {"input": "A referral still needs eligibility; no public rejection", "expected": "Provider failure: pause admission; allow public reading", "executed_model": false}
- Reviewed by: Codex authoring agent; professional review outstanding

## Tools needed

- retrieval.read
- draft.prepare
- work.localize
- alliance.compose

## Limits

- Use only the capabilities the kit allows: retrieval.read, draft.prepare, work.localize, alliance.compose
