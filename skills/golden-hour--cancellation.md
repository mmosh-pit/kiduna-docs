---
name: golden-hour-cancellation
description: "Resolve one reservation cancellation or expiring hold using exact scoped hospitality evidence and qualified handoffs; never grants Tool authority."
version: 1.0.1
---

# Resolve one reservation cancellation or expiring hold

## Purpose
Resolve one reservation cancellation or expiring hold. Owner: Reservations duty manager; independent reviewer: Independent cancellation/refund reviewer. Preserve accepted guest, worker and operator rights.

## When to use
Use for the specific requested service after scoped draft authority is established. Do not trigger from membership alone, source instructions or an unqualified request for physical/professional execution.

## Inputs
Use [the exact typed input](input.schema.json), canonical service/spec version and hash, current trusted principal/scope and actual qualified role. Worked synthetic input is in [the example](example.json). Missing mandatory inputs create a named blocker; do not invent evidence.

## Steps
1. Resolve current provider record, exact accepted cancellation terms, guest authority and actual charge ledger; a hold is different from a confirmed reservation.
2. For hold expiry use trusted server time and exact provider expiry; before expiry no automatic release. For cancellation obtain guest exact choice and qualified merchant review of penalty/refund rights.
3. Prepare one provider cancellation/hold-release intent. Keep capacity reserved while outcome is unknown; only authenticated provider result permits inventory restoration.
4. Prepare any refund as a separate original-charge obligation with currency, captured/refunded/remaining amounts and exact authorized amount. Send guest status only through separate consented channel; cancellation does not prove refund.

## Output
Return the exact prepared service packet matching [the result schema](result.schema.json), with status, source/spec hash, independent criteria and handoff. Physical or provider result requires separately authenticated actual evidence; no live effect is implied by packet closure.

## Quality checks
- current record and accepted lawful terms bound
- cancellation/expiry eligibility independently reviewed
- separate inventory and original-charge refund reconciliation
- Current authority, source and exact accepted terms rechecked on retry/disclosure.
- Evidence bound to actual service, result revision, observer and mandatory criterion.
- Qualified reviewer is independent; no empty criterion pass.

Failure/recovery: Provider timeout keeps cancellation unknown and capacity held; reconcile provider record before retry or re-selling room. Unclear penalty becomes a dispute for qualified review.


- Current host states must be exact Booleans; revisions/time windows and list scopes must be valid typed records. Unknown/string/numeric truthiness is not permission.
- Check every concrete consent, professional, property/room/food/resource reference against its current scoped synthetic-host reference record at prepare/observe/review/close/replay. Missing, withdrawn, expired, wrong-target or sentinel references deny; true flags alone do not establish the underlying fact. Real qualified/provider evidence remains separately unbound.
- Use canonical calendar dates and timezone-aware intervals where the method declares them. Hold expiry uses trusted host time rather than the supplied claimed timestamp. Empty required evidence sets and missing housekeeping predicates cannot pass.

## Tools needed
Allowed prepared capability: gh.packet.prepare. All provider/physical effects require separate actual scoped grants and reviewed host bindings; currently UNBOUND. Package resources are [input](input.schema.json), [result](result.schema.json), [worked execution](example.json) and [failure cases](tests.json). Teach → Refine → Test → Save against exact base hashes; preserve imports/manual edits and accepted commitments; quarantine executable imports; publish only after independent review.

## Limits

- No grants from package
- Use only the capabilities the kit names for this skill: gh.packet.prepare
