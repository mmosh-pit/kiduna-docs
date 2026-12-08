---
name: big-deal-procurement
description: Pooled merchant procurement and shared logistics using pinned records and bounded drafts.
---

# Pooled merchant procurement and shared logistics

Use when Merchant demand group requests this specific result; do not use for unrelated work or to infer authority. Required inputs: consented quantities, specification, quality minimum, supplier quote, funding limit. Preconditions: authorized principal/representation, current record revision, consented audience and the applicable catalog version. Missing local facts remain explicit unknowns.

1. Discover visible existing work and read the scoped Wisdom document. Successful empty discovery permits a new draft; service failure requires a retry/handoff.
2. Apply the method: Aggregate nonidentifying requirements, document quote expiry and vendor conflicts, compare landed cost including storage, spoilage/damage and return costs. Collect individual commitments only after terms are known. Reserve funded capacity rather than borrowing customer funds. Shared delivery routes need worker classification, insurance, custody and safety review; choose an established carrier when coordination cost exceeds savings.
3. Produce prepare pooled procurement comparison with source, record revisions, unknowns and exact next approval. Do not combine independent external effects.
4. Route record allocation and vendor decision draft to Procurement reviewer with conflict check; require independence and role qualification for consequential evidence. Keep resubmission scoped to failed criteria, preserving unaffected approvals.
5. Return safe artifact IDs, status, blockers and permitted next choices to Kipp. Stop on revoked consent, scope expansion, stale terms, resource conflict or unknown outcome. Decline creates no obligation.

Boundary: A demand indication is not an order; no exclusive supplier or pooled payment without separate acceptance.

Worked example: a synthetic participant in Demo City supplies the minimum input packet; return the two linked drafts and a review queue item, with no provider effect. Failure example: a request to replace an accepted price with a new fee yields a new proposed offer and preserves the accepted snapshot. Unknown provider response is reconciled before retry.

Learning: Teach by proposing this method from a concrete case; Refine against exact base/version with manual edits preserved; Test the relevant positive/negative cases; Save an independently reviewed immutable revision. Case-specific private knowledge is not promoted to public Wisdom. A Skill grants no Tool permissions.

## Steps
1. Collect consented demand indications and comparable quality/specification; do not convert interest into an order.

2. Check supplier quote expiry, conflicts, minimum quantity, rights and return terms.

3. Compute full landed cost including storage, claims/returns reserve and coordination labor.

4. Allocate the exact landed cost and capacity to participants transparently.

5. Collect separately accepted funded shares before any vendor commitment or resource reservation.

6. Use independent procurement review and retain each counterparty’s own authority; never borrow customer funds.

## Quality checks
The complete input and actual offline computed result are in worked-example.json, with closed input/result schemas. This is an isolated synthetic rehearsal: physical observations, qualification states and consents are fixtures, not actual people or professional approvals. It never activates a Tool, publishes, contacts, changes real records or transfers money.

Acceptance: Fifty units cost $270 fully loaded, allocated $54/$108/$108; $5 modeled savings vs separate $275; order blocked without funded acceptances.

Use the actual operational templates listed in linked-operations.json for separately authorized real delivery. Their concrete order/item/asset/quantity/amount/terms/evidence schemas and human procedures are authored; each live binding remains disabled. Follow the domain-specific stop conditions rather than falling back to arbitrary effects.

## Purpose

- Pooled merchant procurement and shared logistics using pinned records and bounded drafts.

## When to use

- Pooled merchant procurement and shared logistics
- Not for: unrelated DUNA work
- Not for: request to bypass review or grants

## Tools needed

- bd.read_authorized
- bd.prepare_record
- bd.submit_review
- bd.effect.procurement.commit-share

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: bd.read_authorized, bd.prepare_record, bd.submit_review, bd.effect.procurement.commit-share
- Not for: unrelated DUNA work
- Not for: request to bypass review or grants
