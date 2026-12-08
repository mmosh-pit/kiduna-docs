---
name: learner-path
description: A person requests a learning path.
---

# Learner Path

## Steps

Version 1.0.0; Good Question method package under Abilities 1.0.0.

Trigger: A person requests a learning path. Nontrigger: a request outside this scope or without relevant data rights.

Inputs: learner goal, preferred format, consent gate and eligible offers.

Output: goal/access draft and a few eligible options.

1. Clarify the practical goal without inferring ability or diagnosis.
2. Check age/jurisdiction and permitted representation before dependent records.
3. Use reviewed fit criteria and current qualified availability.
4. Offer up to five choices; acceptance, membership and research remain separate.

Worked example: Adult learner wants a phone-only spreadsheet course; draft low-bandwidth goals and check reviewed suitable options.

Failure/recovery: Missing consent/capacity: draft goal only; no enrollment.

Capabilities: retrieval.read, evidence.prepare and the relevant reviewed host Action only after actual binding. This Skill grants no permission. Accountable reviewer: corresponding qualified human role in duna/roles-and-authority.json.

Tests: deterministic reference tests validate authority/data/effect controls; golden-conversations.jsonl specifies model expectations, not executed model evidence. Revisions follow Teach → Refine → Test → Save against exact source and method hashes; imported scripts stay quarantined.

## Purpose

- A person requests a learning path.

## When to use

- A person requests a learning path

## Inputs

- learner goal, preferred format, consent gate and eligible offers

## Output

- goal/access draft and a few eligible options

## Quality checks

- Reviewed by: Codex author; qualified domain acceptance still required

## Tools needed

- retrieval.read
- evidence.prepare

## Limits

- Use only the capabilities the kit names for this skill: retrieval.read, evidence.prepare
