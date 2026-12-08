---
name: quote-service
description: A buyer or pooled group requests work
version: 1.0.0
---

# Quote Service

## Steps

Trigger: A buyer or pooled group requests work

Inputs: method/analytes, volume, QA, turnaround, capacity, quotes

Output: total-cost comparison and exact draft scope

1. Qualify procurement route and conflicts.
2. Normalize lab/crew quotes to the same intended use and QA.
3. Include transport, repeat samples, reporting, maintenance and overhead.
4. Stress rejection, collection delay and labor capacity.
5. Prepare contract with acceptance, data rights, changes and termination for authorized review.

Worked example (synthetic): Two towns pool 500 samples only if shipping and QC costs preserve savings.

Failure: No quote/capacity → scenario only, no price promise.

Allowed capabilities: permitted retrieval, local drafting and reviewed atomic Actions under actual grants. This Skill grants no Tool permission. External effects require exact host approval.

Tests: positive example yields the stated draft; missing input follows the failure path; changed/revoked authority denies dependent effects. See tests/golden-conversations.jsonl and offline tests; no model score is claimed.

Concrete input and prepared output: [worked example](worked-example.json).

## Purpose

- A buyer or pooled group requests work

## When to use

- A buyer or pooled group requests work

## Inputs

- method/analytes, volume, QA, turnaround, capacity, quotes

## Output

- total-cost comparison and exact draft scope

## Tools needed

- retrieval.read
- draft.prepare

## Limits

- Stop when: No quote/capacity → scenario only, no price promise.
- Use only the capabilities the kit names for this skill: retrieval.read, draft.prepare
- The kit grants this skill no permissions.
