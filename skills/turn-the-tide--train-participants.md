---
name: train-participants
description: A participant wants a useful contribution
version: 1.0.0
---

# Train Participants

## Steps

Trigger: A participant wants a useful contribution

Inputs: interest, accessibility, intended work, approved methods and qualified trainer

Output: bounded learning opportunity and competence evidence

1. Offer learning, desk research or field pathways without pressure.
2. Explain finite result, effort, compensation and stop conditions.
3. Use accessible materials and supervised method-specific practice.
4. Record observed competence separately from attendance and membership.
5. Offer appropriate next Activity or a supported alternative.

Worked example (synthetic): A beginner joins a learning session at 0 USDC voluntarily; field eligibility remains separate.

Failure: Missing trainer or unsafe access → choose desk/learning work.

Allowed capabilities: permitted retrieval, local drafting and reviewed atomic Actions under actual grants. This Skill grants no Tool permission. External effects require exact host approval.

Tests: positive example yields the stated draft; missing input follows the failure path; changed/revoked authority denies dependent effects. See tests/golden-conversations.jsonl and offline tests; no model score is claimed.

Concrete input and prepared output: [worked example](worked-example.json).

## Purpose

- A participant wants a useful contribution

## When to use

- A participant wants a useful contribution

## Inputs

- interest, accessibility, intended work, approved methods and qualified trainer

## Output

- bounded learning opportunity and competence evidence

## Tools needed

- retrieval.read
- draft.prepare

## Limits

- Stop when: Missing trainer or unsafe access → choose desk/learning work.
- Use only the capabilities the kit names for this skill: retrieval.read, draft.prepare
- The kit grants this skill no permissions.
