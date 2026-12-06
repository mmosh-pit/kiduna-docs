---
name: review-batch
description: A field/lab batch arrives
version: 1.0.0
---

# Review Batch

## Steps

Trigger: A field/lab batch arrives

Inputs: raw bytes, custody, methods, units, qualifiers, QAPP

Output: qualified result or quarantined dataset

1. Verify source hash and sample/batch identities.
2. Match collection/receipt chronology and applicable holding conditions.
3. Compare method/matrix, calibration and QC against approved QAPP.
4. Preserve non-detect/qualifier semantics and flag missing units.
5. Have independent QA reviewer assign usable purpose; draft corrections or recollection.

Worked example (synthetic): A rejected custody record remains quarantined even if concentration looks normal.

Failure: No QAPP or qualified reviewer → no consequential data release.

Allowed capabilities: permitted retrieval, local drafting and reviewed atomic Actions under actual grants. This Skill grants no Tool permission. External effects require exact host approval.

Tests: positive example yields the stated draft; missing input follows the failure path; changed/revoked authority denies dependent effects. See tests/golden-conversations.jsonl and offline tests; no model score is claimed.

Concrete input and prepared output: [worked example](worked-example.json).

## Purpose

- A field/lab batch arrives

## When to use

- A field/lab batch arrives

## Inputs

- raw bytes, custody, methods, units, qualifiers, QAPP

## Output

- qualified result or quarantined dataset

## Tools needed

- retrieval.read
- draft.prepare

## Limits

- Stop when: No QAPP or qualified reviewer → no consequential data release.
- Use only the capabilities the kit names for this skill: retrieval.read, draft.prepare
- The kit grants this skill no permissions.
