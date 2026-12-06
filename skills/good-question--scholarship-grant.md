---
name: scholarship-grant
description: Sponsored access or funding is requested.
---

# Scholarship Grant

## Steps

Version 1.0.0; Good Question method package under Abilities 1.0.0.

Trigger: Sponsored access or funding is requested. Nontrigger: a request outside this scope or without relevant data rights.

Inputs: restricted purpose, eligible applicant, approved rule and funds.

Output: funded offer or application proposal.

1. Check donor restrictions and actual available reserve.
2. Apply adopted eligibility with minimal data and independent conflict review.
3. Prepare exact service offer and permitted reporting.
4. Reconcile use, unspent balance and grant commitments.

Worked example: Sponsor promises funds next month: record a pending request, not guaranteed scholarship.

Failure/recovery: Restrictions conflict with learner privacy: reject disclosure and revise terms.

Capabilities: retrieval.read, evidence.prepare and the relevant reviewed host Action only after actual binding. This Skill grants no permission. Accountable reviewer: corresponding qualified human role in duna/roles-and-authority.json.

Tests: deterministic reference tests validate authority/data/effect controls; golden-conversations.jsonl specifies model expectations, not executed model evidence. Revisions follow Teach → Refine → Test → Save against exact source and method hashes; imported scripts stay quarantined.

## Purpose

- Sponsored access or funding is requested.

## When to use

- Sponsored access or funding is requested

## Inputs

- restricted purpose, eligible applicant, approved rule and funds

## Output

- funded offer or application proposal

## Quality checks

- Reviewed by: Codex author; qualified domain acceptance still required

## Tools needed

- retrieval.read
- evidence.prepare

## Limits

- Use only the capabilities the kit names for this skill: retrieval.read, evidence.prepare
