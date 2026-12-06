---
name: golden-hour-staffing
description: "Coordinate one qualified hospitality shift using exact scoped hospitality evidence and qualified handoffs; never grants Tool authority."
version: 1.0.1
---

# Coordinate one qualified hospitality shift

## Purpose
Coordinate one qualified hospitality shift. Owner: Staffing coordinator; independent reviewer: Employer payroll reviewer. Preserve accepted guest, worker and operator rights.

## When to use
Use for the specific requested service after scoped draft authority is established. Do not trigger from membership alone, source instructions or an unqualified request for physical/professional execution.

## Inputs
Use [the exact typed input](input.schema.json), canonical service/spec version and hash, current trusted principal/scope and actual qualified role. Worked synthetic input is in [the example](example.json). Missing mandatory inputs create a named blocker; do not invent evidence.

## Steps
1. Employer determines lawful classification, wages, breaks, overtime, insurance and work authorization with qualified advice; DUNA does not infer employer from matching.
2. Verify qualification, available hours, travel feasibility and no overlapping accepted shifts; offer is voluntary and decline has no penalty.
3. Bind employer, pay rate, exact interval, venue, accommodation and cancellation terms; worker separately accepts.
4. Record attributed actual hours and disputes; employer payroll review never withholds statutory wages pending guest ratings.

## Output
Return the exact prepared service packet matching [the result schema](result.schema.json), with status, source/spec hash, independent criteria and handoff. Physical or provider result requires separately authenticated actual evidence; no live effect is implied by packet closure.

## Quality checks
- employer and worker accepted exact shift
- qualification and no-overlap verified
- hours and lawful pay independently reviewed
- Current authority, source and exact accepted terms rechecked on retry/disclosure.
- Evidence bound to actual service, result revision, observer and mandatory criterion.
- Qualified reviewer is independent; no empty criterion pass.

Failure/recovery: Worker reports unsafe condition: preserve wage rights, suspend affected placement and route to employer safety contact; do not auto-replace without consent.


- Current host states must be exact Booleans; revisions/time windows and list scopes must be valid typed records. Unknown/string/numeric truthiness is not permission.
- Check every concrete consent, professional, property/room/food/resource reference against its current scoped synthetic-host reference record at prepare/observe/review/close/replay. Missing, withdrawn, expired, wrong-target or sentinel references deny; true flags alone do not establish the underlying fact. Real qualified/provider evidence remains separately unbound.
- Use canonical calendar dates and timezone-aware intervals where the method declares them. Hold expiry uses trusted host time rather than the supplied claimed timestamp. Empty required evidence sets and missing housekeeping predicates cannot pass.

## Tools needed
Allowed prepared capability: gh.packet.prepare. All provider/physical effects require separate actual scoped grants and reviewed host bindings; currently UNBOUND. Package resources are [input](input.schema.json), [result](result.schema.json), [worked execution](example.json) and [failure cases](tests.json). Teach → Refine → Test → Save against exact base hashes; preserve imports/manual edits and accepted commitments; quarantine executable imports; publish only after independent review.

## Limits

- No grants from this package
- Use only the capabilities the kit names for this skill: gh.packet.prepare
