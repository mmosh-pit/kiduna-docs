---
name: homeslice-lender-handoff
description: An approved project needs a financing packet; produces versioned application draft and condition register.
version: 1.0.0
---

# Lender Handoff

## Steps

Trigger: An approved project needs a financing packet. Nontrigger: a request requiring an unbound external effect or new authority; prepare a handoff instead.
Inputs: minimum consented evidence and qualified lender scope. Output: versioned application draft and condition register. Preconditions: authenticated purpose, current permitted scope and the necessary source versions; missing facts stay unknown.

1. Compare dated terms and conflicts.
2. Pin approved payload, audience and account.
3. Track authentic submission/commitment evidence and reconcile unknown outcomes.

Worked example: A timeout after application upload enters reconciliation before resend.

Failure/stop behavior: Never originate a loan or infer approval. Return the affected record, missing criterion and receiving role; keep independent useful work available.

Capabilities: retrieval.read, draft.prepare, record.evidence; actual grants remain host-owned. Human professional review is mandatory for legal, lending, safety, adverse-resident and spending conclusions. No Skill grants permissions.

Teach → Refine → Test → Save: capture the method purpose, refine against a real scenario, run the listed positive and failure cases, publish an immutable reviewed version and assign it separately. Imports and original bytes remain preserved; executable imports stay quarantined.

Test case: apply the worked example and assert the stated output remains a draft. Negative case: remove consent/reviewer/current evidence and assert the dependent effect is blocked. Dialogue quality requires the separate model evaluation plan; offline file checks do not establish it.

## Purpose

- An approved project needs a financing packet; produces versioned application draft and condition register.

## When to use

- An approved project needs a financing packet; produces versioned application draft and condition register.

## Quality checks

- positive example
- missing authority
- stale source

## Tools needed

- retrieval.read
- draft.prepare
- record.evidence

## Limits

- Use only the capabilities the kit names for this skill: retrieval.read, draft.prepare, record.evidence
