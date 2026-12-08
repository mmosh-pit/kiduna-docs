---
name: big-kiduna-cash-positive
description: Gate operations against cleared KI receipts.
---

# Gate operations against cleared KI receipts

Skill big-kiduna:skill:cash-positive, version 1.0.0. Authored method; grants no Tool permission. Runtime assignment remains inactive.

## Trigger and boundaries
A KI offer, spending request or growth commitment is proposed. Do not invoke as authority for a live effect or a new executable Action. Inputs: KI terms, cleared cash, obligations, earned revenue and cost envelope. Output: Affordable offer or explicit financial blocker.

## Steps
1. Confirm KI instrument and accepted unit definition.
2. Use cleared receipts, not sales pipeline.
3. Reserve delivery, refund, fee, tax and payable obligations.
4. Calculate available operating cash and recognized margin separately.
5. Reject any spend creating a cash deficit or operating loss.
6. Price or reduce scope before offering.
7. Record exact budget and review.

## Worked example
A proposed hire is deferred when cleared KI margin cannot fund its full committed cost.

## Limits
Prepayments are not automatically revenue; do not spend service reserves on growth. If a binding, reviewer or authority is missing, return the useful local artifact with that exact blocker. Preserve accepted terms and completed effect receipts. A source update uses baseline/current/incoming comparison; publication and assignment are separate.

## Verification
Review output against the stated result, source status, affected scope and exact effect boundaries. Deterministic controls are exercised by tests/test_reference.py; dialogue quality is listed in tests/golden-conversations.jsonl and remains unassessed until a named model run. Teach → Refine → Test → Save uses the canonical Abilities contract in contracts/abilities; never invent a separate Skill lifecycle or execute imported code implicitly.

## Purpose

- Gate operations against cleared KI receipts.

## When to use

- A KI offer, spending request or growth commitment is proposed

## Inputs

- KI terms, cleared cash, obligations, earned revenue and cost envelope

## Output

- Affordable offer or explicit financial blocker

## Tools needed

- authorized.read
- artifact.prepare
