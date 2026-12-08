---
name: alliance-compose
description: Prepare an Alliance and six-part Scout
---

# Prepare an Alliance and six-part Scout

## Steps

Version 1.0.0. Trigger: A scoped collaboration is needed. Non-trigger: Do not create from failed discovery.

Inputs: Purpose, service boundary, owner slots, privacy, archetype.
Output: Draft Alliance/Scout and separate provisioning intents.

1. Discover only visible compatible groups.
2. Recommend reuse/join/extend/new with reasons.
3. Pin reviewed six components and reject incompatible overlays.
4. Reserve duplicate identity atomically.
5. Prepare invitations, grants and accounts separately.

Worked example: Local event group and shared educator circle use different reviewed overlays.
Failure/recovery: Same key changed payload conflicts; private duplicates reveal no identity.

Preconditions: authenticated scope for private data; current adopted rule and actual grants before effects. Tool allowance is limited to the referenced registered capabilities and never granted by this method. Reuse exact versions; owner is the relevant appointed function, presently unresolved. Reviewer must be independent for consequential judgments. Stop on revoked consent, unbound account, missing qualified review or exceeded budget. Teach → Refine → Test → Save preserves imported baseline and manual edits.

Behavioral check: reproduce the worked example with synthetic inputs and assert the stated boundary. Tests in tests/test_reference.py cover deterministic controls; conversations require separate model evaluation.

## Purpose

- Prepare an Alliance and six-part Scout

## When to use

- A scoped collaboration is needed

## Inputs

- Purpose, service boundary, owner slots, privacy, archetype

## Output

- Draft Alliance/Scout and separate provisioning intents

## Quality checks

- {"input": "Local event group and shared educator circle use different reviewed overlays", "expected": "Same key changed payload conflicts; private duplicates reveal no identity", "executed_model": fa…
- Reviewed by: Codex authoring agent; professional review outstanding

## Tools needed

- retrieval.read
- draft.prepare
- work.localize
- alliance.compose

## Limits

- Use only the capabilities the kit allows: retrieval.read, draft.prepare, work.localize, alliance.compose
