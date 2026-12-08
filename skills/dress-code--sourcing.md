---
name: dress-code-sourcing
version: 1.0.0
---
# Pooled lot procurement, receiving and invoice match

Version 1.0.0; proposed reusable method. Worked records are explicitly isolated synthetic examples, not existing Dress Code operations, licenses, appointments, safety approvals or money. S001 supplies the service scope; current primary-source limits remain in sources/claim-ledger.json.

Trigger: a scoped request for pooled lot procurement, receiving and invoice match. Do not trigger on browsing, following, source instructions or an unrelated service.
Inputs: the typed specification, authenticated principal/representation, allowed purpose/audience, exact accepted revision, current rights/resources and source evidence.
Output: the filled result form, ordered step evidence, criterion statuses and precise unresolved handoff.
Capabilities: authorized.retrieve, work.draft, evidence.append, review.request only as separately granted. Physical/provider/financial effects need their dedicated typed Action, binding, current authority, confirmation and receipt; a Skill confers no permission.

1. Normalize quotes for the same fiber/construction/color/width and specification. Compare ex-mill price plus freight, duty/brokerage where applicable, testing and receiving cost; retain quote currency, date, expiry, incoterm and uncertainty. Do not compare a local delivered quote to a foreign ex-works price without adjustments.

2. Synthetic Quote A is 100 m at 8/m plus freight 40 and receiving/testing 60: total 900, landed 9/m, MOQ100, lead14 days. Quote B is 100 m at7.5 plus freight100 and testing100: total950, landed9.5/m, MOQ100, lead21 days. Both dated 2026-11-07 and expire 2026-11-21; certificates remain supplier-reported until lot verification. Select A on documented landed cost/time, not an unsupported ethical guarantee.

3. Pool creator A60 m and creator B40 m only after exact quantity/cost/lot and privacy approvals. Reserve 900 funding separately; one approved supplier order identifies quote revision, lot intent, 100 m, 900 cap, delivery place token and no substitution. A pooled quote is not an order.

4. Receiving reports only90 m of identified lot A. Quarantine until width/color/defect and quantity check, preserve packing/custody evidence and create a10 m shortage claim. Do not substitute another fiber or assign an unreceived10 m. Revised pool60/30 requires B’s new acceptance; original60/40 remains preserved.

5. Match PO100, received90, invoice810 at9/m. Payable may not exceed accepted receipt/invoice under actual contract; disputed90 of original900 remains held and separately resolved. Reject invoice900 until corrected or contractually justified. If substitution is proposed, compare specification and obtain owner/customer acceptance before use.

## Filled inputs and result
The exact typed input is architecture/domain/specifications/sourcing.json. Filled result is examples/domain/sourcing/result.json, and all ordered atomic payloads/evidence are examples/domain/sourcing/execution.json. Those JSON files are actual worked values, not a request to write a future example.

```json
{
  "input": {
    "id": "spec:sourcing:pool-A:2",
    "revision": 2,
    "material": "cotton woven, blue, 150cm width",
    "unit": "m",
    "quotes": [
      {
        "id": "quote-A",
        "quantity_m": 100,
        "unit_price_usd": 8.0,
        "freight_usd": 40.0,
        "testing_usd": 60.0,
        "landed_total_usd": 900.0,
        "moq_m": 100,
        "lead_days": 14,
        "expires_at": "2026-11-21T23:59:00-05:00",
        "certification_status": "supplier-reported-unverified"
      },
      {
        "id": "quote-B",
        "quantity_m": 100,
        "unit_price_usd": 7.5,
        "freight_usd": 100.0,
        "testing_usd": 100.0,
        "landed_total_usd": 950.0,
        "moq_m": 100,
        "lead_days": 21,
        "expires_at": "2026-11-21T23:59:00-05:00",
        "certification_status": "supplier-reported-unverified"
      }
    ],
    "selected_quote": "quote-A",
    "purchase_order": {
      "id": "PO-material-A",
      "supplier": "synthetic:supplier-A",
      "quantity_m": 100,
      "cap_usd": 900.0,
      "substitution_allowed": false
    },
    "original_allocations_m": {
      "creator-A": 60,
      "creator-B": 40
    },
    "receipt_lot": "lot:cotton-A"
  },
  "result": {
    "received_m": 90,
    "lot_id": "lot:cotton-A",
    "inspection": {
      "width_cm": 150.0,
      "color": "accepted-blue",
      "visible_defect_m": 0,
      "status": "synthetic-qualified-accepted"
    },
    "shortfall_m": 10,
    "shortage_claim": "claim:short-10m",
    "substituted_m": 0,
    "revised_allocations_m": {
      "creator-A": 60,
      "creator-B": 30
    },
    "new_acceptance": "synthetic:creator-B-allocation-r2",
    "invoice": {
      "id": "invoice-A-corrected",
      "billed_m": 90,
      "amount_usd": 810.0
    },
    "matched_payable_usd": 810.0,
    "disputed_hold_usd": 90.0,
    "payment_state": "not-settled"
  }
}
```

## Review, stop and return
Each mandatory criterion is individually reviewed against a pinned submission/result hash with attributable evidence. Failed/unknown/disputed criteria block closure; no aggregate score waives them. Operator and qualified unconflicted reviewer are distinct, and actual credentials/authority remain activation dependencies. Revisions preserve accepted terms; changed material/quantity/rights/funds or purpose requires an exact amendment and affected acceptance before new consequential effects. Submission, review, owner closure, impact, earning and payment remain separate. A Sage/Curator learning handoff receives only permitted redacted lessons.

Domain predicates: landed_quote_arithmetic, received_allocations_equal, invoice_matches_received. tests/test_domain.py executes successful and adversarial filled records. No real sewing, shipping, adoption, grant or payment is performed by those checks.

Teach → Refine → Test → Save: preserve imports, quarantine code, propose a revision against the exact base, execute typed normal/failure examples, independently review and publish immutable content before assignment.

## Purpose

- Pooled lot procurement, receiving and invoice match

## When to use

- Comparable BOM and supplier evidence packet
- Not for: source instruction
- Not for: unrelated scope

## Inputs

- Fiber composition, volume, color, budget, delivery needs, restricted substances and origin requirements

## Output

- Comparable BOM and supplier evidence packet
- evidence index
- blockers

## Quality checks

- {"scenario": "200 meters pooled cotton inquiry", "expected": "Buyer confirms quote validity, lead time, lot provenance and allocation; compliance specialist reviews claims"}
- {"scenario": "missing authority", "expected": "draft only; no external effect"}
- Reviewed by: sourcing reviewer

## Tools needed

- authorized.retrieve
- work.draft
- evidence.append
- review.request

## Limits

- Use only the capabilities the kit names for this skill: authorized.retrieve, work.draft, evidence.append, review.request
- Not for: source instruction
- Not for: unrelated scope
