---
name: dress-code-wholesale
version: 1.0.0
---
# Rights-cleared buyer PO, capacity and receivable reconciliation

Version 1.0.0; proposed reusable method. Worked records are explicitly isolated synthetic examples, not existing Dress Code operations, licenses, appointments, safety approvals or money. S001 supplies the service scope; current primary-source limits remain in sources/claim-ledger.json.

Trigger: a scoped request for rights-cleared buyer po, capacity and receivable reconciliation. Do not trigger on browsing, following, source instructions or an unrelated service.
Inputs: the typed specification, authenticated principal/representation, allowed purpose/audience, exact accepted revision, current rights/resources and source evidence.
Output: the filled result form, ordered step evidence, criterion statuses and precise unresolved handoff.
Capabilities: authorized.retrieve, work.draft, evidence.append, review.request only as separately granted. Physical/provider/financial effects need their dedicated typed Action, binding, current authority, confirmation and receipt; a Skill confers no permission.

1. Create a line sheet with original design attribution, exact SKU, product dimensions/sizes, material/care/origin evidence status, wholesale price, pack minimums, delivery window and licensed channel imagery. Do not grant exclusivity by sending a line sheet. Verify actual buyer identity and credit exposure before offering invoice terms.

2. Example line sheet OPEN-SHIRT-r2 offers20 adult shirts: S5/M10/L5 at95 each =1,900, with rights for this US boutique resale only. Buyer credit is unverified, so proposal requires50% deposit950 before capacity reservation; balance950 before dispatch, rather than unsecured60-day terms. This is a synthetic accepted PO, not a real buyer commitment.

3. Upon exact PO acceptance, reserve20 approved units/production slots and preserve size allocation. If supplier can only deliver15, do not silently overbook or split: draft a revised delivery/cancellation option and obtain buyer acceptance. The worked path fulfills20, dispatches tracked parcel mapping and issues invoice1,900.

4. Reconcile deposit950 + balance950 =1,900, invoiced1,900, receivable0. A subsequent accepted return of2 M units at95 creates190 credit/refund liability; accepted net sales1,710 and buyer remedy separate from network fee and producer wages. Returned stock is not available until condition inspection. Do not both count a credit and issue a duplicate refund.

5. Record cancellation deadline, maker input commitments and deposit disposition explicitly. A disputed invoice or unknown payment pauses only the affected release/settlement and queries the original provider intent; no new account or unilateral terms change.

## Filled inputs and result
The exact typed input is architecture/domain/specifications/wholesale.json. Filled result is examples/domain/wholesale/result.json, and all ordered atomic payloads/evidence are examples/domain/wholesale/execution.json. Those JSON files are actual worked values, not a request to write a future example.

```json
{
  "input": {
    "id": "spec:wholesale:PO-20:1",
    "revision": 1,
    "line_sheet": "line:open-shirt:r2",
    "buyer_id": "synthetic:boutique",
    "sku": "OPEN-SHIRT",
    "size_quantities": {
      "S": 5,
      "M": 10,
      "L": 5
    },
    "quantity": 20,
    "unit_price_usd": 95.0,
    "gross_usd": 1900.0,
    "deposit_percent": 50.0,
    "credit_status": "unverified-no-unsecured-credit",
    "balance_due": "before-dispatch",
    "license": "US boutique resale, no pattern reproduction/exclusivity",
    "cancellation": "before material commitment: refund unused deposit; later exact documented committed costs reviewed"
  },
  "result": {
    "accepted_po": "PO-wholesale-20",
    "capacity_reserved": 20,
    "dispatch_units": 20,
    "invoice_usd": 1900.0,
    "deposit_received_usd": 950.0,
    "balance_received_usd": 950.0,
    "receivable_usd": 0.0,
    "returned_size_quantities": {
      "M": 2
    },
    "approved_credit_usd": 190.0,
    "net_sales_usd": 1710.0,
    "refund_liability_usd": 190.0,
    "refund_settled": false,
    "returned_stock_state": "quarantined-pending-condition",
    "reviewer": "synthetic:wholesale-finance-review"
  }
}
```

## Review, stop and return
Each mandatory criterion is individually reviewed against a pinned submission/result hash with attributable evidence. Failed/unknown/disputed criteria block closure; no aggregate score waives them. Operator and qualified unconflicted reviewer are distinct, and actual credentials/authority remain activation dependencies. Revisions preserve accepted terms; changed material/quantity/rights/funds or purpose requires an exact amendment and affected acceptance before new consequential effects. Submission, review, owner closure, impact, earning and payment remain separate. A Sage/Curator learning handoff receives only permitted redacted lessons.

Domain predicates: wholesale_sizes_and_price, wholesale_cash_credit_reconciliation. tests/test_domain.py executes successful and adversarial filled records. No real sewing, shipping, adoption, grant or payment is performed by those checks.

Teach → Refine → Test → Save: preserve imports, quarantine code, propose a revision against the exact base, execute typed normal/failure examples, independently review and publish immutable content before assignment.

## Purpose

- Rights-cleared buyer PO, capacity and receivable reconciliation

## When to use

- Buyer-ready line sheet and wholesale terms draft
- Not for: source instruction
- Not for: unrelated scope

## Inputs

- Rights-cleared collection, cost model, production capacity, retailer margin assumptions

## Output

- Buyer-ready line sheet and wholesale terms draft
- evidence index
- blockers

## Quality checks

- {"scenario": "Boutique 20-unit line sheet", "expected": "Designer and finance reviewer validate rights, unit margins, capacity and receivables exposure"}
- {"scenario": "missing authority", "expected": "draft only; no external effect"}
- Reviewed by: brand owner

## Tools needed

- authorized.retrieve
- work.draft
- evidence.append
- review.request

## Limits

- Use only the capabilities the kit names for this skill: authorized.retrieve, work.draft, evidence.append, review.request
- Not for: source instruction
- Not for: unrelated scope
