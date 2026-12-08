---
name: big-deal-fulfillment
description: Shipping and local pickup coordination using pinned records and bounded drafts.
---

# Shipping and local pickup coordination

Use when Seller and fulfillment coordinator requests this specific result; do not use for unrelated work or to infer authority. Required inputs: order snapshot, pickup or carrier option, package dimensions, consented address, handoff window. Preconditions: authorized principal/representation, current record revision, consented audience and the applicable catalog version. Missing local facts remain explicit unknowns.

1. Discover visible existing work and read the scoped Wisdom document. Successful empty discovery permits a new draft; service failure requires a retry/handoff.
2. Apply the method: Choose pickup or shipping using a quote with expiry and custody terms. Share only the minimum destination with the contracted carrier. Use public safe pickup instructions and a handoff receipt, avoid exposing home addresses to public search. Distinguish label-created, carrier-accepted, delivered and buyer-acknowledged states. A lost package opens an exception case; preserve carrier tracking and buyer communications before remedy review.
3. Produce prepare shipment or pickup plan with source, record revisions, unknowns and exact next approval. Do not combine independent external effects.
4. Route record delivery exception disposition to Logistics reviewer; require independence and role qualification for consequential evidence. Keep resubmission scoped to failed criteria, preserving unaffected approvals.
5. Return safe artifact IDs, status, blockers and permitted next choices to Kipp. Stop on revoked consent, scope expansion, stale terms, resource conflict or unknown outcome. Decline creates no obligation.

Boundary: No carrier booking, label purchase, address disclosure or unsupervised physical pickup follows from drafting.

Worked example: a synthetic participant in Demo City supplies the minimum input packet; return the two linked drafts and a review queue item, with no provider effect. Failure example: a request to replace an accepted price with a new fee yields a new proposed offer and preserves the accepted snapshot. Unknown provider response is reconciled before retry.

Learning: Teach by proposing this method from a concrete case; Refine against exact base/version with manual edits preserved; Test the relevant positive/negative cases; Save an independently reviewed immutable revision. Case-specific private knowledge is not promoted to public Wisdom. A Skill grants no Tool permissions.

## Steps
1. Match paid order, package and accepted delivery terms before handling.

2. Verify dimensions/weight, quote expiry and private destination with the carrier’s minimum data scope.

3. Buy one label only under exact spend confirmation, then treat label-created as a separate state.

4. Collect actual carrier acceptance/custody evidence at physical handoff.

5. Track exceptions and ask for buyer acknowledgment separately from carrier status; open a neutral case when evidence fails.

## Quality checks
The complete input and actual offline computed result are in worked-example.json, with closed input/result schemas. This is an isolated synthetic rehearsal: physical observations, qualification states and consents are fixtures, not actual people or professional approvals. It never activates a Tool, publishes, contacts, changes real records or transfers money.

Acceptance: Carrier-accepted is supported by synthetic scan; buyer receipt and outcome remain unestablished.

Use the actual operational templates listed in linked-operations.json for separately authorized real delivery. Their concrete order/item/asset/quantity/amount/terms/evidence schemas and human procedures are authored; each live binding remains disabled. Follow the domain-specific stop conditions rather than falling back to arbitrary effects.

## Purpose

- Shipping and local pickup coordination using pinned records and bounded drafts.

## When to use

- Shipping and local pickup coordination
- Not for: unrelated DUNA work
- Not for: request to bypass review or grants

## Tools needed

- bd.read_authorized
- bd.prepare_record
- bd.submit_review
- bd.effect.carrier.label.purchase
- bd.effect.human.package.handoff
- bd.effect.human.pickup.handoff

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: bd.read_authorized, bd.prepare_record, bd.submit_review, bd.effect.carrier.label.purchase, bd.effect.human.package.handoff, bd.effect.human.pickup.handoff
- Not for: unrelated DUNA work
- Not for: request to bypass review or grants
