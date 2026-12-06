---
name: fulfillment
version: 1.0.0
description: Allocate and reconcile a book order
---

# Allocate and reconcile a book order

Trigger: Reviewed direct/retail/library/school order. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: fulfillment operator.

Input contract: work/case-schemas/fulfillment.input.json. Output contract: work/case-schemas/fulfillment.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Validate customer/channel terms, exact edition, ship-to purpose consent, stock location and account owner. Separate order acceptance, reservation, pick/pack, shipment and cash receipt.

2. Reserve available good inventory under lock; never sell damaged/quarantined stock. Human picks/counts edition/lot, packs and verifies label without exposing addresses in public artifacts.

3. Carrier receipt records tracking and actual count. Reconcile partial/unknown shipment before retry; use the original order key, not a new blind shipment.

4. Buyer confirms or disputes delivery; close order quantity only after receipt/reconciliation. Refunds and royalties remain separate financial actions.

## Output
Complete synthetic worked case

Input values:

```json
{
  "order": "O-100",
  "edition": "E-PRINT-EN",
  "channel": "direct",
  "units": 12,
  "stock_good": 194,
  "reserved": 5,
  "unit_usd": 18,
  "shipping_usd": 7
}
```

Apply the ordered decisions above. The resulting complete body is:

```json
{
  "allocation": {
    "order": "O-100",
    "units": 12,
    "available_before": 189,
    "available_after": 177
  },
  "invoice_candidate_usd": 223,
  "pick_list": [
    {
      "edition": "E-PRINT-EN",
      "quantity": 12,
      "lot": "LOT-1"
    }
  ],
  "ship_status": "not-shipped"
}
```

The accountable human performs the actual editorial/physical service; qualified independent fulfillment operator reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:fulfillment, project:river, reviewer-rin and owner-sam; review must bind operation fulfillment, Domain Economics, artifact digest and evidence:synthetic:fulfillment.

## Limits
An order for 190 units fails with available 189; propose 189 now and a separately accepted backorder. Unknown carrier result blocks reshipment until reconciled.

Acceptance: No oversell or address disclosure; Shipment not inferred from pick list. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private manuscript bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/literary quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Purpose
Allocate and reconcile a book order.

## When to use
Reviewed direct/retail/library/school order.

## Inputs
Use the exact typed case and worked values above; current host grants are separately required.

## Quality checks
No oversell or address disclosure; Shipment not inferred from pick list.

## Tools needed
Declared Tool: etb.tool.fulfillment; actual human qualification and exact source/rights/master evidence. No Tool grant follows from this package.


## Revision 1.1.0 exact executable input and full output
This complete current example supersedes the earlier worked fixture. Supported variable fields are derived through every body and nested identity. All other changes get a typed UNSUPPORTED error before writes until a human authors/reviews a new body. Prepared or held artifacts are never actual final production.

```json
{
  "input": {
    "order": "O-100",
    "edition": "E-PRINT-EN",
    "channel": "direct",
    "units": 12,
    "stock_good": 194,
    "reserved": 5,
    "unit_usd": 18,
    "shipping_usd": 7
  },
  "output": {
    "allocation": {
      "order": "O-100",
      "units": 12,
      "available_before": 189,
      "available_after": 177
    },
    "invoice_candidate_usd": 223.0,
    "pick_list": [
      {
        "edition": "E-PRINT-EN",
        "quantity": 12,
        "lot": "LOT-1"
      }
    ],
    "ship_status": "not-shipped",
    "input_basis": {
      "order": "O-100",
      "edition": "E-PRINT-EN",
      "channel": "direct",
      "units": 12,
      "stock_good": 194,
      "reserved": 5,
      "unit_usd": 18,
      "shipping_usd": 7
    }
  },
  "variability": {
    "mutable_fields": [
      "order",
      "units",
      "stock_good",
      "reserved",
      "unit_usd",
      "shipping_usd"
    ],
    "other_fields": "Explicit UNSUPPORTED before writes; requires a separately authored reviewed case/body. No arbitrary professional work claimed."
  }
}
```

Actual executed failure, corrected full artifact, independent synthetic review and separate owner closure: examples/domain/fulfillment/executed-trace.json. Accepted production needs the target-specific human evidence contract, not merely closure of a preparation.
