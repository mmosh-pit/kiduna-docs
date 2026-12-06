---
name: golden-hour-departure
description: "Reconcile one lodging departure and folio using exact scoped hospitality evidence and qualified handoffs; never grants Tool authority."
version: 1.0.1
---

# Reconcile one lodging departure and folio

## Purpose
Reconcile one lodging departure and folio. Owner: Front desk settlement coordinator; independent reviewer: Independent folio reviewer. Preserve accepted guest, worker and operator rights.

## When to use
Use for the specific requested service after scoped draft authority is established. Do not trigger from membership alone, source instructions or an unqualified request for physical/professional execution.

## Inputs
Use [the exact typed input](input.schema.json), canonical service/spec version and hash, current trusted principal/scope and actual qualified role. Worked synthetic input is in [the example](example.json). Missing mandatory inputs create a named blocker; do not invent evidence.

## Steps
1. Resolve exact accepted booking, delivered extras, taxes and actual charge/refund ledger from venue/provider. Do not add damage, minibar or late fees merely from a model inference.
2. Present itemized folio with guest questions and disputed lines separated. Independent reviewer reconciles amounts and actual accepted terms; lawful dispute/refund rights remain intact.
3. Qualified front desk records departure/key status and luggage/access assistance choice; missing key is not automatic authority for a fee.
4. Prepare exact settlement/receipt or refund request under merchant authority; actual payment and refund remain separate provider actions. Hand vacated room to housekeeping only on actual departure observation; folio closure does not certify room readiness.

## Output
Return the exact prepared service packet matching [the result schema](result.schema.json), with status, source/spec hash, independent criteria and handoff. Physical or provider result requires separately authenticated actual evidence; no live effect is implied by packet closure.

## Quality checks
- accepted delivered charges and taxes reconciled
- disputes retained and actual charge/refund ledger matched
- departure-to-housekeeping handoff attributable
- Current authority, source and exact accepted terms rechecked on retry/disclosure.
- Evidence bound to actual service, result revision, observer and mandatory criterion.
- Qualified reviewer is independent; no empty criterion pass.

Failure/recovery: Guest disputes an unaccepted extra: exclude automatic settlement, preserve evidence and route independent merchant review; do not block statutory remedies or silently alter accepted room terms.


- Current host states must be exact Booleans; revisions/time windows and list scopes must be valid typed records. Unknown/string/numeric truthiness is not permission.
- Check every concrete consent, professional, property/room/food/resource reference against its current scoped synthetic-host reference record at prepare/observe/review/close/replay. Missing, withdrawn, expired, wrong-target or sentinel references deny; true flags alone do not establish the underlying fact. Real qualified/provider evidence remains separately unbound.
- Use canonical calendar dates and timezone-aware intervals where the method declares them. Hold expiry uses trusted host time rather than the supplied claimed timestamp. Empty required evidence sets and missing housekeeping predicates cannot pass.

## Tools needed
Allowed prepared capability: gh.packet.prepare. All provider/physical effects require separate actual scoped grants and reviewed host bindings; currently UNBOUND. Package resources are [input](input.schema.json), [result](result.schema.json), [worked execution](example.json) and [failure cases](tests.json). Teach → Refine → Test → Save against exact base hashes; preserve imports/manual edits and accepted commitments; quarantine executable imports; publish only after independent review.

## Limits

- No grants from package
- Use only the capabilities the kit names for this skill: gh.packet.prepare
