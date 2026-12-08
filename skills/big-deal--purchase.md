---
name: big-deal-purchase
description: Discovery, checkout and buyer protection using pinned records and bounded drafts.
---

# Discovery, checkout and buyer protection

Use when Buyer requests this specific result; do not use for unrelated work or to infer authority. Required inputs: need, price ceiling, service area, stock revision, final fees, delivery promise. Preconditions: authorized principal/representation, current record revision, consented audience and the applicable catalog version. Missing local facts remain explicit unknowns.

1. Discover visible existing work and read the scoped Wisdom document. Successful empty discovery permits a new draft; service failure requires a retry/handoff.
2. Apply the method: Filter safety, availability, jurisdiction and authorized audience before comparing price, condition and total delivered cost. Show seller and refund terms, tax and shipping separately, then reserve exact stock for a short provider-defined interval. Bind buyer confirmation to item revision, quantity, currency, destination and total. Payment remains with an approved provider; a timeout creates an unknown attempt requiring reconciliation, never a second blind charge.
3. Produce prepare comparable purchase options with source, record revisions, unknowns and exact next approval. Do not combine independent external effects.
4. Route record checkout approval packet to Commerce operations reviewer; require independence and role qualification for consequential evidence. Keep resubmission scoped to failed criteria, preserving unaffected approvals.
5. Return safe artifact IDs, status, blockers and permitted next choices to Kipp. Stop on revoked consent, scope expansion, stale terms, resource conflict or unknown outcome. Decline creates no obligation.

Boundary: Ranking is limited to eligible listings; sponsored placement is disclosed. A quote is not a purchase.

Worked example: a synthetic participant in Demo City supplies the minimum input packet; return the two linked drafts and a review queue item, with no provider effect. Failure example: a request to replace an accepted price with a new fee yields a new proposed offer and preserves the accepted snapshot. Unknown provider response is reconciled before retry.

Learning: Teach by proposing this method from a concrete case; Refine against exact base/version with manual edits preserved; Test the relevant positive/negative cases; Save an independently reviewed immutable revision. Case-specific private knowledge is not promoted to public Wisdom. A Skill grants no Tool permissions.

## Steps
1. Filter eligible stock, safety, service area and authorized audience before ranking.

2. Compare full delivered cost and disclose that zero tax is only a synthetic assumption.

3. Reserve one exact inventory unit with bounded expiry; reject excess or competing demand.

4. Bind checkout to listing revision, quantity, shipping, tax, total, buyer destination and provider account.

5. Show seller fee and processor assumptions separately; charge only after real tax/provider/permission gates.

## Quality checks
The complete input and actual offline computed result are in worked-example.json, with closed input/result schemas. This is an isolated synthetic rehearsal: physical observations, qualification states and consents are fixtures, not actual people or professional approvals. It never activates a Tool, publishes, contacts, changes real records or transfers money.

Acceptance: Total 5800 minor USD and one unit reserved in the scenario; 400 minor seller fee disclosed; checkout remains an unexecuted proposal.

Use the actual operational templates listed in linked-operations.json for separately authorized real delivery. Their concrete order/item/asset/quantity/amount/terms/evidence schemas and human procedures are authored; each live binding remains disabled. Follow the domain-specific stop conditions rather than falling back to arbitrary effects.

## Purpose

- Discovery, checkout and buyer protection using pinned records and bounded drafts.

## When to use

- Discovery, checkout and buyer protection
- Not for: unrelated DUNA work
- Not for: request to bypass review or grants

## Tools needed

- bd.read_authorized
- bd.prepare_record
- bd.submit_review
- bd.effect.inventory.reserve
- bd.effect.payment.charge

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: bd.read_authorized, bd.prepare_record, bd.submit_review, bd.effect.inventory.reserve, bd.effect.payment.charge
- Not for: unrelated DUNA work
- Not for: request to bypass review or grants
