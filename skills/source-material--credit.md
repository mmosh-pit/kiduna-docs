---
name: source-material-credit
description: Prepare historical credit and collection reconciliation for an exact permitted Source Material case.
---
# Prepare historical credit and collection reconciliation

## Purpose
Exact historical credit memo and collection status; no external settlement. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "lot_id": "lot-1",
  "order_id": "order-1",
  "return_id": "return-1",
  "account_id": "account-1",
  "credit_cents": 15000,
  "currency": "USD"
}
```

## Steps
Reconcile accepted order, invoice, receiving adjustment, credit evidence and settled/unknown payments. Distinguish gross material pass-through, earned brokerage, client money and DUNA revenue. Current account owner, payer, currency and authority must match the exact accepted liability. A future listing withdrawal or new price must not erase an old authorized credit; an account transfer or unresolved settlement does block it. Prepare a credit memo in integer cents and update only the synthetic bounded ledger. Do not relabel USDC as USD, release escrow or retry an unknown provider transfer. Independent controller approves exact liability; separate authorized signer executes a real payment after reconciliation.

## Output
Exact historical credit memo and collection status; no external settlement. Accountable role: Finance controller. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/credit.json. No generic digest substitutes for the service result.

## Worked decision
15,000cents credit against the order’s300,000cents collected liability is prepared once forReturn-1. Arbitrary new request keys cannot duplicate it. Changing account owner denies; a listing revision does not. USD credit memo is not a USDC transfer.

## Quality checks
accepted-order-and-liability; current-payer-account-authority; settlement-status; approved-credit-review. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_credit plus alternate-input and scope controls.

## Tools needed
Capability sm.credit; methods grant no tools. Dependencies: returns. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Limits

- Use only the capabilities the kit allows: sm.credit
