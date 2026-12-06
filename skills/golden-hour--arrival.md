---
name: golden-hour-arrival
description: "Coordinate one lodging arrival and exact room assignment using exact scoped hospitality evidence and qualified handoffs; never grants Tool authority."
version: 1.0.1
---

# Coordinate one lodging arrival and exact room assignment

## Purpose
Coordinate one lodging arrival and exact room assignment. Owner: Front desk duty manager; independent reviewer: Independent arrival/access reviewer. Preserve accepted guest, worker and operator rights.

## When to use
Use for the specific requested service after scoped draft authority is established. Do not trigger from membership alone, source instructions or an unqualified request for physical/professional execution.

## Inputs
Use [the exact typed input](input.schema.json), canonical service/spec version and hash, current trusted principal/scope and actual qualified role. Worked synthetic input is in [the example](example.json). Missing mandatory inputs create a named blocker; do not invent evidence.

## Steps
1. Front desk resolves current confirmed reservation, dates, guest/authorized representative and separately accepted deposit/payment terms; verify identity through lawful operator procedure without copying unnecessary IDs into Guide memory.
2. Select exact available ready room from operator inventory and independent room inspection. Match capacity and all requested accessible features; never substitute a room silently.
3. Human checks physical key/access readiness and guest understanding of route, quiet hours, safety contact and service choices; a key record does not prove arrival.
4. Prepare exact room-assignment and key-issue intents separately. Confirm actual provider assignment and human handover receipts before marking checked in; note declined optional service and minimum contact consent.

## Output
Return the exact prepared service packet matching [the result schema](result.schema.json), with status, source/spec hash, independent criteria and handoff. Physical or provider result requires separately authenticated actual evidence; no live effect is implied by packet closure.

## Quality checks
- current confirmed reservation and guest choice bound
- ready exact room meets occupancy and access requirements
- actual assignment/handover attributable separately
- Current authority, source and exact accepted terms rechecked on retry/disclosure.
- Evidence bound to actual service, result revision, observer and mandatory criterion.
- Qualified reviewer is independent; no empty criterion pass.

Failure/recovery: Room fails access match or is not ready: hold assignment, ask guest choice and route duty manager to a verified alternative or lawful cancellation/refund; no inaccessible substitute.


- Current host states must be exact Booleans; revisions/time windows and list scopes must be valid typed records. Unknown/string/numeric truthiness is not permission.
- Check every concrete consent, professional, property/room/food/resource reference against its current scoped synthetic-host reference record at prepare/observe/review/close/replay. Missing, withdrawn, expired, wrong-target or sentinel references deny; true flags alone do not establish the underlying fact. Real qualified/provider evidence remains separately unbound.
- Use canonical calendar dates and timezone-aware intervals where the method declares them. Hold expiry uses trusted host time rather than the supplied claimed timestamp. Empty required evidence sets and missing housekeeping predicates cannot pass.

## Tools needed
Allowed prepared capability: gh.packet.prepare. All provider/physical effects require separate actual scoped grants and reviewed host bindings; currently UNBOUND. Package resources are [input](input.schema.json), [result](result.schema.json), [worked execution](example.json) and [failure cases](tests.json). Teach → Refine → Test → Save against exact base hashes; preserve imports/manual edits and accepted commitments; quarantine executable imports; publish only after independent review.

## Limits

- No grants from package
- Use only the capabilities the kit names for this skill: gh.packet.prepare
