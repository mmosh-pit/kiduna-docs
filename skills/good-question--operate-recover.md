---
name: operate-recover
description: A service interruption or retirement is proposed.
---

# Operate Recover

## Steps

Version 1.0.0; Good Question method package under Abilities 1.0.0.

Trigger: A service interruption or retirement is proposed. Nontrigger: a request outside this scope or without relevant data rights.

Inputs: current grants, accepted obligations, backups and owner.

Output: safe pause/reconciliation/recovery or retirement packet.

1. Stop new affected effects without deleting accepted obligations.
2. Reconcile in-flight unknown effects against original IDs.
3. Restore only in isolated environment and reapply current revocations.
4. Require operator acceptance before resuming.
5. Retire with data, funds and learner continuity disposition.

Worked example: Departing organizer does not make Scout its own successor.

Failure/recovery: Missing owner or restore proof: remain paused for dependent operation.

Capabilities: retrieval.read, evidence.prepare and the relevant reviewed host Action only after actual binding. This Skill grants no permission. Accountable reviewer: corresponding qualified human role in duna/roles-and-authority.json.

Tests: deterministic reference tests validate authority/data/effect controls; golden-conversations.jsonl specifies model expectations, not executed model evidence. Revisions follow Teach → Refine → Test → Save against exact source and method hashes; imported scripts stay quarantined.

## Purpose

- A service interruption or retirement is proposed.

## When to use

- A service interruption or retirement is proposed

## Inputs

- current grants, accepted obligations, backups and owner

## Output

- safe pause/reconciliation/recovery or retirement packet

## Quality checks

- Reviewed by: Codex author; qualified domain acceptance still required

## Tools needed

- retrieval.read
- evidence.prepare

## Limits

- Use only the capabilities the kit names for this skill: retrieval.read, evidence.prepare
