---
name: golden-hour-meal-service
description: "Deliver one restaurant or caf\u00e9 order with qualified food handoff using exact scoped hospitality evidence and qualified handoffs; never grants Tool authority."
version: 1.0.1
---

# Deliver one restaurant or café order with qualified food handoff

## Purpose
Deliver one restaurant or café order with qualified food handoff. Owner: Food-service shift manager; independent reviewer: Independent food-service reviewer. Preserve accepted guest, worker and operator rights.

## When to use
Use for the specific requested service after scoped draft authority is established. Do not trigger from membership alone, source instructions or an unqualified request for physical/professional execution.

## Inputs
Use [the exact typed input](input.schema.json), canonical service/spec version and hash, current trusted principal/scope and actual qualified role. Worked synthetic input is in [the example](example.json). Missing mandatory inputs create a named blocker; do not invent evidence.

## Steps
1. Server/barista confirms exact menu items, quantities, price and guest choice; record allergy question minimally and route ingredient/cross-contact answer to qualified venue professional. No allergy-safe guarantee from the Guide.
2. Qualified kitchen/barista team verifies actual ingredient/lot suitability and venue-adopted food-safety plan, hygiene, safe storage and preparation controls. Applicable time/temperature limits come from the qualified local plan, never invented universal values. Hold recalled/uncertain/unsafe ingredients.
3. Human expediter checks correct order, service timing/temperature against local plan, cross-contact precautions and guest-specific authorized instructions before delivery. Record cook/barista and service observations separately from payment or guest satisfaction.
4. On wrong item, safety concern or declined service stop affected delivery; preserve order and guest choice, route qualified correction or merchant refund decision. Replacement requires renewed choice when terms change.
5. Reconcile actually served accepted items, tax, captured payment and approved credits; actual settlement/refund is separate. Close order only with attributed delivery/exception review and retain lot trace for incident investigation.

## Output
Return the exact prepared service packet matching [the result schema](result.schema.json), with status, source/spec hash, independent criteria and handoff. Physical or provider result requires separately authenticated actual evidence; no live effect is implied by packet closure.

## Quality checks
- accepted exact order and qualified allergen response
- qualified preparation and actual service checks against local plan
- delivery/exception and settlement reconciled independently
- Current authority, source and exact accepted terms rechecked on retry/disclosure.
- Evidence bound to actual service, result revision, observer and mandatory criterion.
- Qualified reviewer is independent; no empty criterion pass.

Failure/recovery: Allergen uncertainty or temperature hold prevents release; qualified kitchen resolves or offers guest-approved alternative/refund. Never auto-clear food from a typed checklist alone.


- Current host states must be exact Booleans; revisions/time windows and list scopes must be valid typed records. Unknown/string/numeric truthiness is not permission.
- Check every concrete consent, professional, property/room/food/resource reference against its current scoped synthetic-host reference record at prepare/observe/review/close/replay. Missing, withdrawn, expired, wrong-target or sentinel references deny; true flags alone do not establish the underlying fact. Real qualified/provider evidence remains separately unbound.
- Use canonical calendar dates and timezone-aware intervals where the method declares them. Hold expiry uses trusted host time rather than the supplied claimed timestamp. Empty required evidence sets and missing housekeeping predicates cannot pass.

## Tools needed
Allowed prepared capability: gh.packet.prepare. All provider/physical effects require separate actual scoped grants and reviewed host bindings; currently UNBOUND. Package resources are [input](input.schema.json), [result](result.schema.json), [worked execution](example.json) and [failure cases](tests.json). Teach → Refine → Test → Save against exact base hashes; preserve imports/manual edits and accepted commitments; quarantine executable imports; publish only after independent review.

## Limits

- No grants from package
- Use only the capabilities the kit names for this skill: gh.packet.prepare
