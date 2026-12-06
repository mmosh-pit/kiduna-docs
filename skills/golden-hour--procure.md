---
name: golden-hour-procure
description: "Evaluate and accept one pooled purchasing lot using exact scoped hospitality evidence and qualified handoffs; never grants Tool authority."
version: 1.0.1
---

# Evaluate and accept one pooled purchasing lot

## Purpose
Evaluate and accept one pooled purchasing lot. Owner: Procurement coordinator; independent reviewer: Independent purchasing reviewer. Preserve accepted guest, worker and operator rights.

## When to use
Use for the specific requested service after scoped draft authority is established. Do not trigger from membership alone, source instructions or an unqualified request for physical/professional execution.

## Inputs
Use [the exact typed input](input.schema.json), canonical service/spec version and hash, current trusted principal/scope and actual qualified role. Worked synthetic input is in [the example](example.json). Missing mandatory inputs create a named blocker; do not invent evidence.

## Steps
1. Aggregate consented demand by exact SKU, quality, destination and delivery window; do not disclose competitor sales prices.
2. Compare landed cost, rebates, spoilage/returns and supplier conflicts, including local sourcing alternatives.
3. Each venue accepts its exact allocation, payor and liability; do not create shared joint liability by inference.
4. Prepare purchase-order intent separately from payment; qualified receiving checks quantity, damage and traceability; allocate only accepted lot quantities.

## Output
Return the exact prepared service packet matching [the result schema](result.schema.json), with status, source/spec hash, independent criteria and handoff. Physical or provider result requires separately authenticated actual evidence; no live effect is implied by packet closure.

## Quality checks
- allocated quantity equals accepted demand
- landed cost and rebates disclosed
- qualified receiving and exact payer evidence
- Current authority, source and exact accepted terms rechecked on retry/disclosure.
- Evidence bound to actual service, result revision, observer and mandatory criterion.
- Qualified reviewer is independent; no empty criterion pass.

Failure/recovery: Damaged or recalled stock is quarantined, not counted available; alternative supplier needs fresh terms.


- Current host states must be exact Booleans; revisions/time windows and list scopes must be valid typed records. Unknown/string/numeric truthiness is not permission.
- Check every concrete consent, professional, property/room/food/resource reference against its current scoped synthetic-host reference record at prepare/observe/review/close/replay. Missing, withdrawn, expired, wrong-target or sentinel references deny; true flags alone do not establish the underlying fact. Real qualified/provider evidence remains separately unbound.
- Use canonical calendar dates and timezone-aware intervals where the method declares them. Hold expiry uses trusted host time rather than the supplied claimed timestamp. Empty required evidence sets and missing housekeeping predicates cannot pass.

## Tools needed
Allowed prepared capability: gh.packet.prepare. All provider/physical effects require separate actual scoped grants and reviewed host bindings; currently UNBOUND. Package resources are [input](input.schema.json), [result](result.schema.json), [worked execution](example.json) and [failure cases](tests.json). Teach → Refine → Test → Save against exact base hashes; preserve imports/manual edits and accepted commitments; quarantine executable imports; publish only after independent review.

## Limits

- No grants from this package
- Use only the capabilities the kit names for this skill: gh.packet.prepare
