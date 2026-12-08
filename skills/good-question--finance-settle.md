---
name: finance-settle
description: Invoice, refund or educator settlement is due.
---

# Finance Settle

## Steps

Version 1.0.0; Good Question method package under Abilities 1.0.0.

Trigger: Invoice, refund or educator settlement is due. Nontrigger: a request outside this scope or without relevant data rights.

Inputs: accepted contract, evidence, ledger and independent approver.

Output: exact payable/receivable packet and reconciled result.

1. Reconcile contract, evidence and current amount/currency.
2. Separate USD accounting, USDC work offers and KI compute.
3. Reserve approved funds and bind exact payee/amount/account/revision.
4. Persist intent then execute only confirmed reviewed effect.
5. Reconcile unknown before retry and preserve earned obligations.

Worked example: Timeout after payment: query original effect; never submit a new payment key.

Failure/recovery: Unfunded or conflicting terms: block settlement and escalate finance.

Capabilities: retrieval.read, evidence.prepare and the relevant reviewed host Action only after actual binding. This Skill grants no permission. Accountable reviewer: corresponding qualified human role in duna/roles-and-authority.json.

Tests: deterministic reference tests validate authority/data/effect controls; golden-conversations.jsonl specifies model expectations, not executed model evidence. Revisions follow Teach → Refine → Test → Save against exact source and method hashes; imported scripts stay quarantined.

## Purpose

- Invoice, refund or educator settlement is due.

## When to use

- Invoice, refund or educator settlement is due

## Inputs

- accepted contract, evidence, ledger and independent approver

## Output

- exact payable/receivable packet and reconciled result

## Quality checks

- Reviewed by: Codex author; qualified domain acceptance still required

## Tools needed

- retrieval.read
- evidence.prepare

## Limits

- Use only the capabilities the kit names for this skill: retrieval.read, evidence.prepare
