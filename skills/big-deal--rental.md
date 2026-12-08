---
name: big-deal-rental
description: Rental reservation, inspection and return using pinned records and bounded drafts.
---

# Rental reservation, inspection and return

Use when Owner and renter requests this specific result; do not use for unrelated work or to infer authority. Required inputs: asset serial, availability interval, maintenance status, inspection, deposit terms, insurance review. Preconditions: authorized principal/representation, current record revision, consented audience and the applicable catalog version. Missing local facts remain explicit unknowns.

1. Discover visible existing work and read the scoped Wisdom document. Successful empty discovery permits a new draft; service failure requires a retry/handoff.
2. Apply the method: Check item maintenance, age restrictions where applicable, safe-use instructions and exclusions. Pin pickup/return intervals, use restrictions, replacement-value basis, late-return process and cancellation before acceptance. Compare dated before/after inspections with consent, distinguish ordinary wear from damage, and refer contested liability to an independent reviewer. Hold provider-managed deposits under the reviewed contract; return inspection never automatically confiscates a deposit.
3. Produce prepare rental readiness and reservation record with source, record revisions, unknowns and exact next approval. Do not combine independent external effects.
4. Route record return condition comparison to Qualified rental inspector; require independence and role qualification for consequential evidence. Keep resubmission scoped to failed criteria, preserving unaffected approvals.
5. Return safe artifact IDs, status, blockers and permitted next choices to Kipp. Stop on revoked consent, scope expansion, stale terms, resource conflict or unknown outcome. Decline creates no obligation.

Boundary: No overlapping asset reservation or release of unsafe equipment; deposits are liabilities, not revenue.

Worked example: a synthetic participant in Demo City supplies the minimum input packet; return the two linked drafts and a review queue item, with no provider effect. Failure example: a request to replace an accepted price with a new fee yields a new proposed offer and preserves the accepted snapshot. Unknown provider response is reconciled before retry.

Learning: Teach by proposing this method from a concrete case; Refine against exact base/version with manual edits preserved; Test the relevant positive/negative cases; Save an independently reviewed immutable revision. Case-specific private knowledge is not promoted to public Wisdom. A Skill grants no Tool permissions.

## Steps
1. Check maintenance, model-specific safe-use exclusions, insurance and qualified inspector before accepting a booking.

2. Atomically test interval overlap and reserve the exact asset; next booking at end boundary may be allowed.

3. Bind separately accepted price/deposit/late-return/cancellation/use restrictions and liability rules.

4. Record pre-release condition and two-party custody handoff; a provider-managed deposit stays a liability.

5. Receive the asset at return, record custody and compare independently inspected before/after condition.

6. Distinguish wear, damage and unknown cause; disputed crack pauses deposit disposition for independent remedy review.

7. Release future availability only after qualified safety clearance; settle any deposit/refund only through a separately approved provider effect.

## Quality checks
The complete input and actual offline computed result are in worked-example.json, with closed input/result schemas. This is an isolated synthetic rehearsal: physical observations, qualification states and consents are fixtures, not actual people or professional approvals. It never activates a Tool, publishes, contacts, changes real records or transfers money.

Acceptance: Full reserved→inspected→released→returned→return-inspected trace; disputed crack holds further rental, deposit not confiscated.

Use the actual operational templates listed in linked-operations.json for separately authorized real delivery. Their concrete order/item/asset/quantity/amount/terms/evidence schemas and human procedures are authored; each live binding remains disabled. Follow the domain-specific stop conditions rather than falling back to arbitrary effects.

## Purpose

- Rental reservation, inspection and return using pinned records and bounded drafts.

## When to use

- Rental reservation, inspection and return
- Not for: unrelated DUNA work
- Not for: request to bypass review or grants

## Tools needed

- bd.read_authorized
- bd.prepare_record
- bd.submit_review
- bd.effect.rental.reserve
- bd.effect.human.asset.inspect
- bd.effect.human.rental.release
- bd.effect.human.asset.return-inspect

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: bd.read_authorized, bd.prepare_record, bd.submit_review, bd.effect.rental.reserve, bd.effect.human.asset.inspect, bd.effect.human.rental.release, bd.effect.human.asset.return-inspect
- Not for: unrelated DUNA work
- Not for: request to bypass review or grants
