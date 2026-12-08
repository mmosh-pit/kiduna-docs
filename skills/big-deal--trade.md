---
name: big-deal-trade
description: Bilateral trade and barter using pinned records and bounded drafts.
---

# Bilateral trade and barter

Use when Two exchanging parties requests this specific result; do not use for unrelated work or to infer authority. Required inputs: two item revisions, agreed values, condition, swap place, mismatch remedy. Preconditions: authorized principal/representation, current record revision, consented audience and the applicable catalog version. Missing local facts remain explicit unknowns.

1. Discover visible existing work and read the scoped Wisdom document. Successful empty discovery permits a new draft; service failure requires a retry/handoff.
2. Apply the method: Verify each party can offer its item and state any cash adjustment explicitly. Agree comparable condition and valuation without claiming tax advice. Reserve both items with a bounded expiry, stage a simultaneous or documented escrow-free handoff when safe, and define unwind if one side fails. Keep each party’s acknowledgment and referral to tax guidance; cross-border barter remains blocked until customs and reporting treatment is reviewed.
3. Produce prepare bilateral exchange terms with source, record revisions, unknowns and exact next approval. Do not combine independent external effects.
4. Route record matched exchange evidence to Exchange reviewer; require independence and role qualification for consequential evidence. Keep resubmission scoped to failed criteria, preserving unaffected approvals.
5. Return safe artifact IDs, status, blockers and permitted next choices to Kipp. Stop on revoked consent, scope expansion, stale terms, resource conflict or unknown outcome. Decline creates no obligation.

Boundary: Both parties separately consent; a one-sided acceptance cannot transfer the other’s item. Barter is not assumed tax free.

Worked example: a synthetic participant in Demo City supplies the minimum input packet; return the two linked drafts and a review queue item, with no provider effect. Failure example: a request to replace an accepted price with a new fee yields a new proposed offer and preserves the accepted snapshot. Unknown provider response is reconciled before retry.

Learning: Teach by proposing this method from a concrete case; Refine against exact base/version with manual edits preserved; Test the relevant positive/negative cases; Save an independently reviewed immutable revision. Case-specific private knowledge is not promoted to public Wisdom. A Skill grants no Tool permissions.

## Steps
1. Check each party’s ownership, condition/model/recall evidence and separately agreed value.

2. Pin both item revisions, any cash adjustment, safe exchange place and unwind terms.

3. Obtain separate attributable acceptance from both parties of the same exact terms digest.

4. Reserve both offers with bounded expiry; no first acceptance transfers the other’s item.

5. Record one custody acknowledgment per item, or invoke the agreed partial-failure/unwind path.

6. Refer fair-market-value and exchange reporting treatment to tax guidance; do not call barter tax free.

## Quality checks
The complete input and actual offline computed result are in worked-example.json, with closed input/result schemas. This is an isolated synthetic rehearsal: physical observations, qualification states and consents are fixtures, not actual people or professional approvals. It never activates a Tool, publishes, contacts, changes real records or transfers money.

Acceptance: Two matching acceptances and two synthetic handoff acknowledgments; no automatic tax exemption or financial settlement.

Use the actual operational templates listed in linked-operations.json for separately authorized real delivery. Their concrete order/item/asset/quantity/amount/terms/evidence schemas and human procedures are authored; each live binding remains disabled. Follow the domain-specific stop conditions rather than falling back to arbitrary effects.

## Purpose

- Bilateral trade and barter using pinned records and bounded drafts.

## When to use

- Bilateral trade and barter
- Not for: unrelated DUNA work
- Not for: request to bypass review or grants

## Tools needed

- bd.read_authorized
- bd.prepare_record
- bd.submit_review
- bd.effect.trade.accept-side
- bd.effect.human.trade.handoff

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: bd.read_authorized, bd.prepare_record, bd.submit_review, bd.effect.trade.accept-side, bd.effect.human.trade.handoff
- Not for: unrelated DUNA work
- Not for: request to bypass review or grants
