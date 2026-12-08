---
name: refresh-knowledge
description: Source or data is corrected
version: 1.0.0
---

# Refresh Knowledge

## Steps

Trigger: Source or data is corrected

Inputs: base/current/incoming hashes, permissions and affected claims

Output: reviewable new version preserving accepted terms

1. Verify source identity and permitted purpose.
2. Three-way compare and preserve manual edits.
3. Quarantine conflicts and review changed claims with qualified owner.
4. Version only affected attributes and invalidate stale retrieval.
5. Test denial/retrieval and prepare affected-consumer notice without sending automatically.

Worked example (synthetic): A PFAS proposal update changes regulatory notes without rewriting past sampling records.

Failure: Revoked source → deactivate retrieval; do not reimport from a cache.

Allowed capabilities: permitted retrieval, local drafting and reviewed atomic Actions under actual grants. This Skill grants no Tool permission. External effects require exact host approval.

Tests: positive example yields the stated draft; missing input follows the failure path; changed/revoked authority denies dependent effects. See tests/golden-conversations.jsonl and offline tests; no model score is claimed.

Concrete input and prepared output: [worked example](worked-example.json).

## Purpose

- Source or data is corrected

## When to use

- Source or data is corrected

## Inputs

- base/current/incoming hashes, permissions and affected claims

## Output

- reviewable new version preserving accepted terms

## Tools needed

- retrieval.read
- draft.prepare

## Limits

- Stop when: Revoked source → deactivate retrieval; do not reimport from a cache.
- Use only the capabilities the kit names for this skill: retrieval.read, draft.prepare
- The kit grants this skill no permissions.
