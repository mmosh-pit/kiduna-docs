---
name: assess-credential
description: A learning result or credential is requested.
---

# Assess Credential

## Steps

Version 1.0.0; Good Question method package under Abilities 1.0.0.

Trigger: A learning result or credential is requested. Nontrigger: a request outside this scope or without relevant data rights.

Inputs: instrument, baseline, follow-up, issuer and consent.

Output: qualified assessment packet and bounded credential proposal.

1. Check instrument/version comparability and missing data.
2. Separate attendance, completion, skill evidence and causal claims.
3. Independent assessor reviews evidence with accommodation context.
4. Prepare exact credential scope and issuer approval; no degree/credit claim without evidence.
5. Provide appeal/correction path.

Worked example: Attendance-only course may issue accurately named participation acknowledgment after issuer approval, not mastery.

Failure/recovery: Unreviewed evidence or issuer absent: do not issue.

Capabilities: retrieval.read, evidence.prepare and the relevant reviewed host Action only after actual binding. This Skill grants no permission. Accountable reviewer: corresponding qualified human role in duna/roles-and-authority.json.

Tests: deterministic reference tests validate authority/data/effect controls; golden-conversations.jsonl specifies model expectations, not executed model evidence. Revisions follow Teach → Refine → Test → Save against exact source and method hashes; imported scripts stay quarantined.

## Purpose

- A learning result or credential is requested.

## When to use

- A learning result or credential is requested

## Inputs

- instrument, baseline, follow-up, issuer and consent

## Output

- qualified assessment packet and bounded credential proposal

## Quality checks

- Reviewed by: Codex author; qualified domain acceptance still required

## Tools needed

- retrieval.read
- evidence.prepare

## Limits

- Use only the capabilities the kit names for this skill: retrieval.read, evidence.prepare
