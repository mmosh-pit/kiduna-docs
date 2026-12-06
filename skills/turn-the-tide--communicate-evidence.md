---
name: communicate-evidence
description: A member/customer/public asks for findings
version: 1.0.0
---

# Communicate Evidence

## Steps

Trigger: A member/customer/public asks for findings

Inputs: qualified data, consent, intended audience, uncertainty

Output: plain-language scoped explanation

1. Retrieve only permitted current sources.
2. Separate observed data, interpretation, modeled estimate and unknown.
3. Check units, population, time window and applicable rule.
4. Prepare private result or generalized public view with caveats.
5. Route consequential statements to QA/legal review and preserve correction links.

Worked example (synthetic): Private well result goes to its owner; public map uses approved coarse locations.

Failure: No permitted evidence → state unknown, do not invent a contamination rate.

Allowed capabilities: permitted retrieval, local drafting and reviewed atomic Actions under actual grants. This Skill grants no Tool permission. External effects require exact host approval.

Tests: positive example yields the stated draft; missing input follows the failure path; changed/revoked authority denies dependent effects. See tests/golden-conversations.jsonl and offline tests; no model score is claimed.

Concrete input and prepared output: [worked example](worked-example.json).

## Purpose

- A member/customer/public asks for findings

## When to use

- A member/customer/public asks for findings

## Inputs

- qualified data, consent, intended audience, uncertainty

## Output

- plain-language scoped explanation

## Tools needed

- retrieval.read
- draft.prepare

## Limits

- Stop when: No permitted evidence → state unknown, do not invent a contamination rate.
- Use only the capabilities the kit names for this skill: retrieval.read, draft.prepare
- The kit grants this skill no permissions.
