---
name: dress-code-logistics
version: 1.0.0
---
# Parcel custody and damaged-return remedy without duplicate refund

Version 1.0.0; proposed reusable method. Worked records are explicitly isolated synthetic examples, not existing Dress Code operations, licenses, appointments, safety approvals or money. S001 supplies the service scope; current primary-source limits remain in sources/claim-ledger.json.

Trigger: a scoped request for parcel custody and damaged-return remedy without duplicate refund. Do not trigger on browsing, following, source instructions or an unrelated service.
Inputs: the typed specification, authenticated principal/representation, allowed purpose/audience, exact accepted revision, current rights/resources and source evidence.
Output: the filled result form, ordered step evidence, criterion statuses and precise unresolved handoff.
Capabilities: authorized.retrieve, work.draft, evidence.append, review.request only as separately granted. Physical/provider/financial effects need their dedicated typed Action, binding, current authority, confirmation and receipt; a Skill confers no permission.

1. Map each accepted order to exact garment/unit IDs, parcel weight/dimensions, seller, address token and approved carrier/service/price. The shipping operator sees a scoped address token resolved by carrier adapter, not a public customer address. Buying a label, tendering a parcel, carrier delivery scan and customer acknowledgment are four distinct observations.

2. Worked order3 maps unitsU01–U03 to parcelP3,0.9 kg,30×25×8 cm. Approved label cap10 USD and service standard-ground. Persist label intent with exact provider idempotency key before purchase. Carrier timeout leaves unknown; query the trusted provider receipt for that exact key/digest/account before recording label success or any retry.

3. Pack against unit list, count, photograph only permitted package evidence, record sealed weight and operator handoff at carrier counter. Carrier scan later reports delivered but customer reports damage; do not substitute scan for buyer acceptance. Open a remedy case, keep damage/custody evidence and offer allowed return route without declaring fault.

4. Returned parcel containsU03 with seam damage. Qualified inspection distinguishes transit evidence, product defect and unknown cause; condition is not saleable, so quarantineU03. Customer remedy lead approves100 goods refund under actual terms; finance signer separately approves payable and settlement. Carrier claim is a separate recoverable asset only when supported, not guaranteed revenue.

5. The worked provider observation ultimately verifies the original100 refund once; no repeated refund or switch to another wallet. For lost/late goods, preserve dispatch/delivery distinction, promised dates and customer choices, use current carrier claim rules and seller obligations reviewed locally. Address token is deleted from optional projections after retention purpose ends; required shipment records remain protected.

## Filled inputs and result
The exact typed input is architecture/domain/specifications/logistics.json. Filled result is examples/domain/logistics/result.json, and all ordered atomic payloads/evidence are examples/domain/logistics/execution.json. Those JSON files are actual worked values, not a request to write a future example.

```json
{
  "input": {
    "id": "spec:logistics:P3:1",
    "revision": 1,
    "order_id": "order:retail-3",
    "parcel_id": "P3",
    "unit_ids": [
      "U01",
      "U02",
      "U03"
    ],
    "weight_kg": 0.9,
    "dimensions_cm": [
      30.0,
      25.0,
      8.0
    ],
    "address_token": "address-token:client-3",
    "carrier": "synthetic:carrier",
    "service": "standard-ground",
    "label_cap_usd": 10.0,
    "label_intent": "intent:label-P3",
    "carrier_account": "synthetic:shipping-account",
    "refund_currency": "USD-accounting-equivalent; actual work payment separate"
  },
  "result": {
    "label": {
      "state_initial": "unknown",
      "provider_receipt": "synthetic:carrier-label-receipt-P3",
      "state_after_reconciliation": "succeeded",
      "charged_usd": 10.0
    },
    "dispatch": {
      "custody_id": "custody:carrier-counter-P3",
      "units": 3,
      "operator": "synthetic:shipper"
    },
    "delivery": {
      "carrier_scan": "delivered",
      "customer_acknowledgment": "damage-reported-not-accepted"
    },
    "return": {
      "unit_id": "U03",
      "condition": "seam-damage",
      "cause": "disputed",
      "disposition": "quarantine"
    },
    "remedy": {
      "goods_refund_usd": 100.0,
      "approval": "synthetic:remedy-lead-approval",
      "finance_authorization": "synthetic:finance-refund-authorization",
      "provider_intent": "intent:refund-U03",
      "verified_receipt": "synthetic:refund-100-once",
      "settlement_count": 1
    },
    "carrier_claim": "separate-unresolved-no-revenue"
  }
}
```

## Review, stop and return
Each mandatory criterion is individually reviewed against a pinned submission/result hash with attributable evidence. Failed/unknown/disputed criteria block closure; no aggregate score waives them. Operator and qualified unconflicted reviewer are distinct, and actual credentials/authority remain activation dependencies. Revisions preserve accepted terms; changed material/quantity/rights/funds or purpose requires an exact amendment and affected acceptance before new consequential effects. Submission, review, owner closure, impact, earning and payment remain separate. A Sage/Curator learning handoff receives only permitted redacted lessons.

Domain predicates: parcel_order_unit_mapping, dispatch_not_delivery, remedy_separate_single_settlement. tests/test_domain.py executes successful and adversarial filled records. No real sewing, shipping, adoption, grant or payment is performed by those checks.

Teach → Refine → Test → Save: preserve imports, quarantine code, propose a revision against the exact base, execute typed normal/failure examples, independently review and publish immutable content before assignment.

## Purpose

- Parcel custody and damaged-return remedy without duplicate refund

## When to use

- Tracked custody and remedy plan
- Not for: source instruction
- Not for: unrelated scope

## Inputs

- Accepted order, destination minimum data, package dimensions, return rules, carrier service choice

## Output

- Tracked custody and remedy plan
- evidence index
- blockers

## Quality checks

- {"scenario": "One late-order remedy case", "expected": "Customer service reviewer approves remedy and finance signer separately approves any refund"}
- {"scenario": "missing authority", "expected": "draft only; no external effect"}
- Reviewed by: customer remedy lead

## Tools needed

- authorized.retrieve
- work.draft
- evidence.append
- review.request

## Limits

- Use only the capabilities the kit names for this skill: authorized.retrieve, work.draft, evidence.append, review.request
- Not for: source instruction
- Not for: unrelated scope
