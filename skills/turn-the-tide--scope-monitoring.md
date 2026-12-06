---
name: scope-monitoring
description: A water concern needs a monitoring plan
version: 1.0.0
---

# Scope Monitoring

## Steps

Trigger: A water concern needs a monitoring plan

Inputs: intended use, location scope, stakeholders, existing evidence

Output: decision question and QAPP inputs

1. State the decision and audience; distinguish screening/research/compliance.
2. Find existing permitted work and local qualified reviewers.
3. Specify analytes, matrix, station/timing, uncertainty and sample design with QA Lead.
4. Obtain lab method-specific instructions and access/safety constraints.
5. Prepare scope and missing-evidence list for independent approval.

Worked example (synthetic): A creek concern becomes a baseline assessment draft; missing certified method prevents compliance scope.

Failure: Unknown purpose → ask intended use; no generic sample protocol.

Allowed capabilities: permitted retrieval, local drafting and reviewed atomic Actions under actual grants. This Skill grants no Tool permission. External effects require exact host approval.

Tests: positive example yields the stated draft; missing input follows the failure path; changed/revoked authority denies dependent effects. See tests/golden-conversations.jsonl and offline tests; no model score is claimed.

Concrete input and prepared output: [worked example](worked-example.json).

## Purpose

- A water concern needs a monitoring plan

## When to use

- A water concern needs a monitoring plan

## Inputs

- intended use, location scope, stakeholders, existing evidence

## Output

- decision question and QAPP inputs

## Tools needed

- retrieval.read
- draft.prepare

## Limits

- Stop when: Unknown purpose → ask intended use; no generic sample protocol.
- Use only the capabilities the kit names for this skill: retrieval.read, draft.prepare
- The kit grants this skill no permissions.
