---
name: golden-hour-booking
description: "Prepare and reconcile one lodging reservation using exact scoped hospitality evidence and qualified handoffs; never grants Tool authority."
version: 1.0.1
---

# Prepare and reconcile one lodging reservation

## Purpose
Prepare and reconcile one lodging reservation. Owner: Reservations coordinator; independent reviewer: Independent booking reviewer. Preserve accepted guest, worker and operator rights.

## When to use
Use for the specific requested service after scoped draft authority is established. Do not trigger from membership alone, source instructions or an unqualified request for physical/professional execution.

## Inputs
Use [the exact typed input](input.schema.json), canonical service/spec version and hash, current trusted principal/scope and actual qualified role. Worked synthetic input is in [the example](example.json). Missing mandatory inputs create a named blocker; do not invent evidence.

## Steps
1. Resolve current PMS inventory and exact room type, dates, occupancy, accessibility features and cancellation terms.
2. Compute prominent total including mandatory fees; disclose taxes and selected optional items before payment request.
3. Hold canonical room-night inventory only through a verified provider contract; obtain guest exact confirmation and operator scope.
4. Dispatch a single provider booking only through bound service; persist intent and reconcile unknown outcome before any retry.
5. Match provider reservation ID, room nights, amount and receipt; do not call a draft a confirmed stay.

## Output
Return the exact prepared service packet matching [the result schema](result.schema.json), with status, source/spec hash, independent criteria and handoff. Physical or provider result requires separately authenticated actual evidence; no live effect is implied by packet closure.

## Quality checks
- exact inventory and accessibility matched
- full price and cancellation accepted
- provider receipt matches confirmed payload
- Current authority, source and exact accepted terms rechecked on retry/disclosure.
- Evidence bound to actual service, result revision, observer and mandatory criterion.
- Qualified reviewer is independent; no empty criterion pass.

Failure/recovery: PMS timeout leaves booking unknown, blocks duplicate room-night exposure; human calls verified provider channel and records authenticated status.


- Current host states must be exact Booleans; revisions/time windows and list scopes must be valid typed records. Unknown/string/numeric truthiness is not permission.
- Check every concrete consent, professional, property/room/food/resource reference against its current scoped synthetic-host reference record at prepare/observe/review/close/replay. Missing, withdrawn, expired, wrong-target or sentinel references deny; true flags alone do not establish the underlying fact. Real qualified/provider evidence remains separately unbound.
- Use canonical calendar dates and timezone-aware intervals where the method declares them. Hold expiry uses trusted host time rather than the supplied claimed timestamp. Empty required evidence sets and missing housekeeping predicates cannot pass.

## Tools needed
Allowed prepared capability: gh.packet.prepare. All provider/physical effects require separate actual scoped grants and reviewed host bindings; currently UNBOUND. Package resources are [input](input.schema.json), [result](result.schema.json), [worked execution](example.json) and [failure cases](tests.json). Teach → Refine → Test → Save against exact base hashes; preserve imports/manual edits and accepted commitments; quarantine executable imports; publish only after independent review.

## Limits

- No grants from this package
- Use only the capabilities the kit names for this skill: gh.packet.prepare
