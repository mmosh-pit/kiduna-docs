---
name: extracurricular-refund
description: Reconcile historic accepted refund for the exact permitted Extracurricular Activities case.
---
# Reconcile historic accepted refund
## Purpose
Synthetic refund ledger receipt with remaining liability and immutable accepted terms.
## When to use
Use for reconcile historic accepted refund with an authenticated scoped request. Do not infer permission, professional qualifications or live effects.
## Inputs
Synthetic worked input:
```json
{
  "asset_id": "stock-1",
  "use": "refund",
  "accepted_id": "sale-1",
  "account_id": "account-1",
  "amount_usd": 19.0
}
```
## Steps
Retrieve immutable accepted customer/item/price/return terms and actual collected/refunded/chargeback ledger. Evaluate current receiving-account ownership/currency and finance authority, not unrelated current listing or new-service qualification. Calculate remaining liability, preserve historical terms and prepare/post only one explicit synthetic refund receipt. Unknown real provider outcome must reconcile before retry. Return/custody inspection is separate from financial entitlement; no automatic penalty or duplicate settlement.
## Output
Synthetic refund ledger receipt with remaining liability and immutable accepted terms.
Human owner: finance steward. Actual output body example is in examples/methods/refund.json. All domain-specific input values derive the output; no generic receipt substitutes for delivery.
## Worked example and correction
Sale-1 collected19 USD at9.50 per pad. New listing12 USD leaves the original19 liability intact. Refund19 posts once; duplicate returns historic receipt after current account rights checks. Wrong payer/currency is denied; corrected current original-payer account recovers.
The accountable operator records actual physical observations. Independent qualified review binds exact body, case, asset, use, method, Domain and revisions; the owner closes separately. No hash proves physical truth.
## Quality checks
Mandatory requirements: exact scoped artifact and applicable human judgment. Test the named test_refund case and alternate valid input in tests/test_reference.py. Missing evidence cannot reduce this checklist. Safe gap reports remain possible under holds; consequential execution remains blocked.
## Tools needed
Capability ea.refund; current host scope, reviewed catalog and actual qualification/evidence are independent prerequisites. Methods grant no tools. Teach → Refine → Test → Save preserves source imports/manual changes; publication is a new reviewed immutable version.

## Executed recovery contract
See examples/recoveries/refund.json and reference/recovery_cases.py::exercise for actual failed input/state/result, exact correction, revised output and qualified or administrative handoff. Coordination uses exact result/receipt and authorized revision handoff; a human administrative declaration never becomes a physical inspection.

## Limits

- Use only the capabilities the kit allows: ea.refund
