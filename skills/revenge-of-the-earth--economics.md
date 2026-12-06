---
name: rte-economics
description: Quote and sustain independent services
version: 1.0.0
---

# Quote and sustain independent services

Trigger: buyer or funding request.

Do not use for ungranted external effects or to replace required qualified review.

Inputs: scope, supplier quotes, labor, restrictions and capacity.

Output: price/budget scenario and funding gap.

## Steps
1. Separate direct costs, overhead, contribution and cash.
2. Include QA, blanks, re-collection, transport and review.
3. Test price/cost/collection sensitivity.
4. Match restricted funds to allowed expenses.
5. Prepare exact terms and independence clauses; no approval is inferred.

## Worked case
A $25,000 quote with $17,500 direct cost has 30% contribution before overhead.

## Limits
Do not call gross contribution net surplus or assume receivables are cash. Return a reasoned blocker and a useful permitted next step. Retain source/version and return Activity context.

## Authority and lifecycle
Use only declared capability references with actual grants. This Skill conveys no permission. Teach → Refine → Test → Save uses one Markdown source, immutable published versions and exact-base reviewed edits. Imported scripts remain quarantined. Qualified/domain review and live execution are separate from authoring review.

## Purpose

- Quote and sustain independent services

## When to use

- buyer or funding request

## Inputs

- scope, supplier quotes, labor, restrictions and capacity

## Output

- price/budget scenario and funding gap

## Quality checks

- tests.json
- Reviewed by: Codex authoring review; domain review needed before operation

## Tools needed

- rte.discover
- rte.retrieve
- rte.artifact.prepare
