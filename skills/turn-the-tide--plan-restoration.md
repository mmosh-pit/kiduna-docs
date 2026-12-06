---
name: plan-restoration
description: A site needs restoration options
version: 1.0.0
---

# Plan Restoration

## Steps

Trigger: A site needs restoration options

Inputs: baseline, rights, community priorities, alternatives and maintenance resources

Output: permit-aware restoration case

1. Capture dated baseline and causal uncertainty.
2. Compare no-action and lower-impact alternatives.
3. Identify land/water rights, sovereign agreements and permit decisions.
4. Estimate installation, monitoring and maintenance with qualified design.
5. Prepare milestone criteria and independently reviewed performance plan.

Worked example (synthetic): Riparian buffer proposal includes maintenance owner; no construction begins without rights/permits.

Failure: Unresolved jurisdiction → prepare permit inquiry, hold physical work.

Allowed capabilities: permitted retrieval, local drafting and reviewed atomic Actions under actual grants. This Skill grants no Tool permission. External effects require exact host approval.

Tests: positive example yields the stated draft; missing input follows the failure path; changed/revoked authority denies dependent effects. See tests/golden-conversations.jsonl and offline tests; no model score is claimed.

Concrete input and prepared output: [worked example](worked-example.json).

## Purpose

- A site needs restoration options

## When to use

- A site needs restoration options

## Inputs

- baseline, rights, community priorities, alternatives and maintenance resources

## Output

- permit-aware restoration case

## Tools needed

- retrieval.read
- draft.prepare

## Limits

- Stop when: Unresolved jurisdiction → prepare permit inquiry, hold physical work.
- Use only the capabilities the kit names for this skill: retrieval.read, draft.prepare
- The kit grants this skill no permissions.
