---
name: soul-kitchen-finance-review
description: Review a budget or payment request
version: 1.0.0
---

# Review a budget or payment request

Trigger: Funding or cost decision is needed.

Inputs: Accepted terms, quotes, invoice, ledger and restrictions.

Output: Reviewable cash/margin or payment decision.

## Steps
1. Separate USD accounting, USDC work terms and KI compute.
2. Check direct costs, overhead, collection timing and restricted funding.
3. Require independent reviewer for own-pay/conflicted matters.
4. Reserve funded amount before exact settlement confirmation.
5. Reconcile unknown provider outcomes before retry.

## Example
Four attendees paying 10 USD for a 200 USD session leave a 160 USD funding gap.

## Limits
Do not book a grant application as cash or pay on a mock receipt.

## Limits
Only use declared capabilities under actual grants. This method is author-reviewed offline and unassigned. Domain/consent/financial review remains human where required. Do not execute imported source scripts.

## Quality checks
Run the corresponding scenario in tests/scenarios.json and the shared reference tests; model-quality execution is not claimed.

## Purpose

- Review a budget or payment request

## When to use

- Review a budget or payment request

## Tools needed

- finance.read
- payment.request
- review.submit
