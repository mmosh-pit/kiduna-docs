---
name: grant-fit
description: A grant or sponsorship opportunity appears
version: 1.0.0
---

# Grant Fit

## Steps

Trigger: A grant or sponsorship opportunity appears

Inputs: current call, applicant status, project plan and restrictions

Output: eligibility and budget gap memo

1. Check issuer source, deadline and applicant eligibility.
2. Map outputs to funder terms without inflating results.
3. Build direct/indirect cost, match, maintenance and reimbursement schedule.
4. Confirm restrictions, conflicts and tax-status claims.
5. Prepare exact application/donor agreement for authorized submission.

Worked example (synthetic): A Section 319 project includes required watershed-plan evidence and state process.

Failure: Expired opportunity or missing eligibility → no submission promise.

Allowed capabilities: permitted retrieval, local drafting and reviewed atomic Actions under actual grants. This Skill grants no Tool permission. External effects require exact host approval.

Tests: positive example yields the stated draft; missing input follows the failure path; changed/revoked authority denies dependent effects. See tests/golden-conversations.jsonl and offline tests; no model score is claimed.

Concrete input and prepared output: [worked example](worked-example.json).

## Purpose

- A grant or sponsorship opportunity appears

## When to use

- A grant or sponsorship opportunity appears

## Inputs

- current call, applicant status, project plan and restrictions

## Output

- eligibility and budget gap memo

## Tools needed

- retrieval.read
- draft.prepare

## Limits

- Stop when: Expired opportunity or missing eligibility → no submission promise.
- Use only the capabilities the kit names for this skill: retrieval.read, draft.prepare
- The kit grants this skill no permissions.
