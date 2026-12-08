---
name: dress-code-retail
version: 1.0.0
---
# Seller-of-record checkout, stock, pop-up and net seller ledger

Version 1.0.0; proposed reusable method. Worked records are explicitly isolated synthetic examples, not existing Dress Code operations, licenses, appointments, safety approvals or money. S001 supplies the service scope; current primary-source limits remain in sources/claim-ledger.json.

Trigger: a scoped request for seller-of-record checkout, stock, pop-up and net seller ledger. Do not trigger on browsing, following, source instructions or an unrelated service.
Inputs: the typed specification, authenticated principal/representation, allowed purpose/audience, exact accepted revision, current rights/resources and source evidence.
Output: the filled result form, ordered step evidence, criterion statuses and precise unresolved handoff.
Capabilities: authorized.retrieve, work.draft, evidence.append, review.request only as separately granted. Physical/provider/financial effects need their dedicated typed Action, binding, current authority, confirmation and receipt; a Skill confers no permission.

1. Listing packet identifies seller-of-record, rights-cleared images, SKU/size/condition, substantiated fiber/origin/care facts, total price/fees/tax/shipping, stock or explicit preorder, delivery promise and applicable return/contact terms. No listing publishes while label/safety or image rights remain unreviewed. A draft is not a checkout or a sale.

2. Worked pop-up starts with10 accepted units at100 each, seller synthetic:creator and separate network10% commission proposal. Count physical opening stock with two operators. Assign the same SKU/unit IDs to online and pop-up availability through one reservation service; offline fallback removes reserved units from online or pauses sales, avoiding double selling.

3. Customer approves immutable order terms; reserve3 units, collect only through authorized provider, allocate3 and record one parcel/receipt. Closing physical stock7. A buyer returns1; inspect condition before restoring1 to saleable stock. Final saleable8, net sold2; reserve cancellation releases untouched reservations exactly once.

4. For the worked three-unit order, gross300 and full-price return100 leave net goods200. Tax15 and postage10 are separately accounted pass-through assumptions and their refund treatment needs applicable review; network fee20 at10% of net goods and seller liability180. Preserve original charge/refund IDs; no net-fee claim on an unrecognized sale. Customer refund100 remains a liability until separately settled.

5. Pop-up close reconciles counted stock, SKU sales, returns, tender provider totals and exceptions, with cash custody two-person count if cash is approved. Lost units or offline sync conflict create an exception, not invented revenue or negative stock. Returns, refund approval and actual settlement remain separate.

## Filled inputs and result
The exact typed input is architecture/domain/specifications/retail.json. Filled result is examples/domain/retail/result.json, and all ordered atomic payloads/evidence are examples/domain/retail/execution.json. Those JSON files are actual worked values, not a request to write a future example.

```json
{
  "input": {
    "id": "spec:retail:popup:1",
    "revision": 1,
    "seller_of_record": "synthetic:creator",
    "listing": "listing:OPEN-SHIRT-r2",
    "sku": "OPEN-SHIRT-M",
    "unit_price_usd": 100.0,
    "opening_stock": 10,
    "stock_mode": "available",
    "network_fee_percent": 10.0,
    "rights_packet": "synthetic:retail-rights-label-safety",
    "checkout_terms_revision": 1,
    "return_terms": "synthetic agreed return inspection; no statutory waiver",
    "pop_up_controls": [
      "shared online reservation ledger",
      "two-person open/close count",
      "no unbound cash tender"
    ]
  },
  "result": {
    "reserved": 3,
    "allocated": 3,
    "dispatched": 3,
    "returned": 1,
    "restocked_after_inspection": 1,
    "closing_saleable_stock": 8,
    "net_sold": 2,
    "gross_goods_usd": 300.0,
    "approved_goods_refund_usd": 100.0,
    "net_goods_usd": 200.0,
    "tax_liability_usd": 15.0,
    "postage_pass_through_usd": 10.0,
    "network_earned_fee_usd": 20.0,
    "seller_payable_usd": 180.0,
    "refund_settled": false,
    "pop_up_close": {
      "counted_saleable": 8,
      "two_person_count": [
        "synthetic:operator",
        "synthetic:stock-reviewer"
      ],
      "exceptions": []
    }
  }
}
```

## Review, stop and return
Each mandatory criterion is individually reviewed against a pinned submission/result hash with attributable evidence. Failed/unknown/disputed criteria block closure; no aggregate score waives them. Operator and qualified unconflicted reviewer are distinct, and actual credentials/authority remain activation dependencies. Revisions preserve accepted terms; changed material/quantity/rights/funds or purpose requires an exact amendment and affected acceptance before new consequential effects. Submission, review, owner closure, impact, earning and payment remain separate. A Sage/Curator learning handoff receives only permitted redacted lessons.

Domain predicates: retail_stock_conservation, retail_net_fee_reconciliation. tests/test_domain.py executes successful and adversarial filled records. No real sewing, shipping, adoption, grant or payment is performed by those checks.

Teach → Refine → Test → Save: preserve imports, quarantine code, propose a revision against the exact base, execute typed normal/failure examples, independently review and publish immutable content before assignment.

## Purpose

- Seller-of-record checkout, stock, pop-up and net seller ledger

## When to use

- Accurate product listing draft and channel plan
- Not for: source instruction
- Not for: unrelated scope

## Inputs

- SKU, seller-of-record, photos licensed for channel, substantiated fiber/origin/care facts, price, stock, returns policy

## Output

- Accurate product listing draft and channel plan
- evidence index
- blockers

## Quality checks

- {"scenario": "One made-to-order listing and pop-up inventory sheet", "expected": "Seller and consumer-compliance reviewer approve copy, labels, delivery promise and channel terms"}
- {"scenario": "missing authority", "expected": "draft only; no external effect"}
- Reviewed by: retail compliance reviewer

## Tools needed

- authorized.retrieve
- work.draft
- evidence.append
- review.request

## Limits

- Use only the capabilities the kit names for this skill: authorized.retrieve, work.draft, evidence.append, review.request
- Not for: source instruction
- Not for: unrelated scope
