---
name: grounded-answer
description: Answer an organizational or learning question.
---

# Grounded Answer

## Steps

Version 1.0.0; Good Question method package under Abilities 1.0.0.

Trigger: Answer an organizational or learning question. Nontrigger: a request outside this scope or without relevant data rights.

Inputs: question, authorized context and source status.

Output: scoped answer with citations or honest gap.

1. Filter before ranking and exclude withdrawn/private evidence.
2. Compare sources by date, jurisdiction and applicability, distinguishing report, proposal and evidence.
3. Cite claim/source IDs; live state comes from authoritative services.
4. Give a useful next step without claiming unverified availability.

Worked example: How many people learned with us? No measured local outcomes exist; propose an outcome-record Activity.

Failure/recovery: No evidence or conflicting authority: say unknown and route the exact gap.

Capabilities: retrieval.read, evidence.prepare and the relevant reviewed host Action only after actual binding. This Skill grants no permission. Accountable reviewer: corresponding qualified human role in duna/roles-and-authority.json.

Tests: deterministic reference tests validate authority/data/effect controls; golden-conversations.jsonl specifies model expectations, not executed model evidence. Revisions follow Teach → Refine → Test → Save against exact source and method hashes; imported scripts stay quarantined.

## Purpose

- Answer an organizational or learning question.

## When to use

- Answer an organizational or learning question

## Inputs

- question, authorized context and source status

## Output

- scoped answer with citations or honest gap

## Quality checks

- Reviewed by: Codex author; qualified domain acceptance still required

## Tools needed

- retrieval.read
- evidence.prepare

## Limits

- Use only the capabilities the kit names for this skill: retrieval.read, evidence.prepare
