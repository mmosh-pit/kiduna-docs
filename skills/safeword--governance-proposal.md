---
name: governance-proposal
description: Prepare one typed organizational effect
---

# Prepare one typed organizational effect

## Steps

Version 1.0.0. Trigger: Member proposes a rule, role, budget or partnership. Non-trigger: Do not adopt or execute proposal.

Inputs: Prior rule, exact target version, evidence and conflicts.
Output: One-effect proposal with blockers.

1. Choose native proposal type by meaning.
2. Specify exact effect and affected people/resources.
3. Check prior authority, eligibility, notice and conflicts.
4. Keep adoption and execution separate.

Worked example: A stipend requires budget, work terms and payment rather than one vague allocation.
Failure/recovery: Missing quorum: leave unresolved, never invent a threshold.

Preconditions: authenticated scope for private data; current adopted rule and actual grants before effects. Tool allowance is limited to the referenced registered capabilities and never granted by this method. Reuse exact versions; owner is the relevant appointed function, presently unresolved. Reviewer must be independent for consequential judgments. Stop on revoked consent, unbound account, missing qualified review or exceeded budget. Teach → Refine → Test → Save preserves imported baseline and manual edits.

Behavioral check: reproduce the worked example with synthetic inputs and assert the stated boundary. Tests in tests/test_reference.py cover deterministic controls; conversations require separate model evaluation.

## Purpose

- Prepare one typed organizational effect

## When to use

- Member proposes a rule, role, budget or partnership

## Inputs

- Prior rule, exact target version, evidence and conflicts

## Output

- One-effect proposal with blockers

## Quality checks

- {"input": "A stipend requires budget, work terms and payment rather than one vague allocation", "expected": "Missing quorum: leave unresolved, never invent a threshold", "executed_model": false}
- Reviewed by: Codex authoring agent; professional review outstanding

## Tools needed

- retrieval.read
- draft.prepare
- work.localize
- alliance.compose

## Limits

- Use only the capabilities the kit allows: retrieval.read, draft.prepare, work.localize, alliance.compose
