---
name: recover-effect
description: An adapter fails or times out
version: 1.0.0
---

# Recover Effect

## Steps

Trigger: An adapter fails or times out

Inputs: effect key, exact binding, checkpoint, current grants and provider status

Output: reconciled state or specific blocker

1. Pause dependent work and preserve the original intent.
2. Distinguish known failure from unknown provider outcome.
3. Query provider by idempotency/reference under current grant.
4. Verify receipt binding and reconcile; retry only safe confirmed failure.
5. Record recovery and notify affected owners only when meaningful.

Worked example (synthetic): A timed-out lab order is looked up before any second order.

Failure: No provider status → remain unknown and escalate; never duplicate blindly.

Allowed capabilities: permitted retrieval, local drafting and reviewed atomic Actions under actual grants. This Skill grants no Tool permission. External effects require exact host approval.

Tests: positive example yields the stated draft; missing input follows the failure path; changed/revoked authority denies dependent effects. See tests/golden-conversations.jsonl and offline tests; no model score is claimed.

Concrete input and prepared output: [worked example](worked-example.json).

## Purpose

- An adapter fails or times out

## When to use

- An adapter fails or times out

## Inputs

- effect key, exact binding, checkpoint, current grants and provider status

## Output

- reconciled state or specific blocker

## Tools needed

- retrieval.read
- draft.prepare

## Limits

- Stop when: No provider status → remain unknown and escalate; never duplicate blindly.
- Use only the capabilities the kit names for this skill: retrieval.read, draft.prepare
- The kit grants this skill no permissions.
