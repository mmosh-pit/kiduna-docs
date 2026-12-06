---
name: big-kiduna-compute
description: Route and meter a bounded workload.
---

# Route and meter a bounded workload

Skill big-kiduna:skill:compute, version 1.0.0. Authored method; grants no Tool permission. Runtime assignment remains inactive.

## Trigger and boundaries
A task needs a model or compute capacity. Do not invoke as authority for a live effect or a new executable Action. Inputs: Task class, quality floor, privacy, latency, provider costs and KI cap. Output: Eligible route proposal and metering record.

## Steps
1. Reject incompatible providers before scoring.
2. Compare candidates under fixed evaluation version.
3. Reserve compute and cost envelope.
4. Prepare exact authorized invocation.
5. Record provider usage and retries without double billing.
6. Reconcile unknown use and release unused reserve.

## Worked example
A cheap model fails the quality floor; choose the next eligible route within budget or stop.

## Limits
Never route around privacy, exhausted balance or incompatible quality. If a binding, reviewer or authority is missing, return the useful local artifact with that exact blocker. Preserve accepted terms and completed effect receipts. A source update uses baseline/current/incoming comparison; publication and assignment are separate.

## Verification
Review output against the stated result, source status, affected scope and exact effect boundaries. Deterministic controls are exercised by tests/test_reference.py; dialogue quality is listed in tests/golden-conversations.jsonl and remains unassessed until a named model run. Teach → Refine → Test → Save uses the canonical Abilities contract in contracts/abilities; never invent a separate Skill lifecycle or execute imported code implicitly.

## Purpose

- Route and meter a bounded workload.

## When to use

- A task needs a model or compute capacity

## Inputs

- Task class, quality floor, privacy, latency, provider costs and KI cap

## Output

- Eligible route proposal and metering record

## Tools needed

- authorized.read
- artifact.prepare
