---
name: tutor-match
description: A scoped learner seeks tutoring.
---

# Tutor Match

## Steps

Version 1.0.0; Good Question method package under Abilities 1.0.0.

Trigger: A scoped learner seeks tutoring. Nontrigger: a request outside this scope or without relevant data rights.

Inputs: goal, language/access needs, verified educator scope and capacity.

Output: explainable candidate shortlist.

1. Exclude expired/unsuitable credentials and unsafe or nonconsented scopes.
2. Rank eligible supplied IDs by subject fit, access needs and actual availability.
3. Explain tie and uncertainty without sensitive profiling.
4. Return choices to learner’s Envoy; reserve only after exact authorized choice.

Worked example: Qualified math tutors unavailable: offer a waitlist draft, not an unqualified substitute.

Failure/recovery: Unverified clearance or directory failure: block match commitment.

Capabilities: retrieval.read, evidence.prepare and the relevant reviewed host Action only after actual binding. This Skill grants no permission. Accountable reviewer: corresponding qualified human role in duna/roles-and-authority.json.

Tests: deterministic reference tests validate authority/data/effect controls; golden-conversations.jsonl specifies model expectations, not executed model evidence. Revisions follow Teach → Refine → Test → Save against exact source and method hashes; imported scripts stay quarantined.

## Purpose

- A scoped learner seeks tutoring.

## When to use

- A scoped learner seeks tutoring

## Inputs

- goal, language/access needs, verified educator scope and capacity

## Output

- explainable candidate shortlist

## Quality checks

- Reviewed by: Codex author; qualified domain acceptance still required

## Tools needed

- retrieval.read
- evidence.prepare

## Limits

- Use only the capabilities the kit names for this skill: retrieval.read, evidence.prepare
