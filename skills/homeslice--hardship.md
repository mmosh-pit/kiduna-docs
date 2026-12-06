---
name: homeslice-hardship
description: A resident asks for help with payment or displacement; produces consented support options.
version: 1.0.0
---

# Hardship

## Steps

Trigger: A resident asks for help with payment or displacement. Nontrigger: a request requiring an unbound external effect or new authority; prepare a handoff instead.
Inputs: private request, urgency and sharing choice. Output: consented support options. Preconditions: authenticated purpose, current permitted scope and the necessary source versions; missing facts stay unknown.

1. Acknowledge concern and identify relevant external deadlines.
2. Offer qualified counseling/servicer/legal-support routes.
3. Prepare a minimum-data handoff only after exact consent.

Worked example: A resident declines sharing; continue education and keep referral draft private.

Failure/stop behavior: No promised relief or automated adverse decision. Return the affected record, missing criterion and receiving role; keep independent useful work available.

Capabilities: retrieval.read, draft.prepare, record.evidence; actual grants remain host-owned. Human professional review is mandatory for legal, lending, safety, adverse-resident and spending conclusions. No Skill grants permissions.

Teach → Refine → Test → Save: capture the method purpose, refine against a real scenario, run the listed positive and failure cases, publish an immutable reviewed version and assign it separately. Imports and original bytes remain preserved; executable imports stay quarantined.

Test case: apply the worked example and assert the stated output remains a draft. Negative case: remove consent/reviewer/current evidence and assert the dependent effect is blocked. Dialogue quality requires the separate model evaluation plan; offline file checks do not establish it.

## Purpose

- A resident asks for help with payment or displacement; produces consented support options.

## When to use

- A resident asks for help with payment or displacement; produces consented support options.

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
