---
name: civic-fury-finance
description: Cost services and reconcile obligations
version: 1.0.0
---

# Cost services and reconcile obligations

Trigger: A service offer or payment is proposed.

Inputs: hours, loaded costs, terms, funds and receipts.
Output: costed offer or reconciled obligation.

## Steps
1. Estimate direct hours and access costs with capacity limits.
2. Separate restricted funds, cash, receivables and payables.
3. Model downside and delay; do not count pipeline as cash.
4. Pin accepted USDC terms for paid Activities.
5. Prepare exact payment only after earning review, funds and authority.
6. Reconcile unknown outcome before retry.

## Worked example
A 60-hour $10k proposal at modeled costs contributes $5.6k before overhead.

## Limits
Prices and cash are assumptions until evidenced; no automatic conversion from USD models. Return a precise blocker and the next permitted local preparation.

## Authority and maintenance
This method grants no Tools. Use only current host-authorized scopes and reviewed catalogs. Teach → Refine → Test → Save. Preserve source imports and exact-base manual edits; quarantine imported code. New versions do not rewrite accepted work. Review behavior against the named example and failure before publication.

## Purpose

- Cost services and reconcile obligations

## When to use

- A service offer or payment is proposed
- Not for: unrelated work
- Not for: missing authority for external effects

## Inputs

- hours, loaded costs, terms, funds and receipts

## Output

- costed offer or reconciled obligation

## Quality checks

- {"case": "worked-example", "expected": "A 60-hour $10k proposal at modeled costs contributes $5.6k before overhead.", "kind": "authored"}
- {"case": "failure", "expected": "Prices and cash are assumptions until evidenced; no automatic conversion from USD models.", "kind": "authored"}
- Reviewed by: authoring-agent

## Tools needed

- public-source.read
- authorized-record.read
- local.artifact.save
