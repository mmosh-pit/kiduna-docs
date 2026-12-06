---
name: ambient-accept-booking-terms
description: Record a represented guest's exact acceptance of held booking and cancellation/deposit terms without confirming a booking or taking payment.
---
# Accept exact guest booking terms
## Purpose
Preserve the guest's informed choice for exact site/unit/dates/party/price and cancellation/deposit terms. Finite contribution acceptance is a separate operation.
## When to use
An authenticated guest or narrowly authorized representative chooses the complete current held offer. Generic consent, an inquiry or a payment is not acceptance.
## Inputs
hold-1, guest-1 and the SHA256 of the complete held terms. The synthetic fixture has June1–3, one treehouse unit, two guests,360 USD, terms revision1, operator-closure full refund, disclosed guest cancellation rule and zero damage deposit. Display all terms before the trusted host records exact confirmation.
## Steps
Resolve actual representation, current guest/hold/site rights and hold expiry. Compare held immutable terms against the current quoted revision; changed future terms before acceptance require a new offer/acceptance. Match the exact digest to the authenticated human confirmation. Store a deep snapshot and accepted timestamp with principal/guest/hold bindings. Do not confirm the stay or collect money. Confirmation separately checks exact acceptance, settled payment, current site evidence and inventory.
## Output
booking-acceptance-1, exact terms digest, accepted-synthetic and booking_confirmed=false. Confirmation snapshots those accepted terms. A later listing price/terms revision cannot rewrite a completed booking or prevent an otherwise authorized historical refund.
## Worked case and correction
The guest sees360 USD, June1–3 and operator-closure full refund; accept-booking-terms records that snapshot. Confirm-booking uses payment-1 and booking-acceptance-1. Removing the acceptance denies confirmation even with settled payment. Changing cancellation revision before confirmation also denies; the coordinator presents revised terms through a fresh hold/choice, never edits the old acceptance. After confirmed booking1, a new listing price200 USD does not change its360 USD refund liability.
## Quality checks
Test absent/revoked/stale acceptance, wrong guest/representation/digest, exact snapshot hash, changed future price/terms, partial refund/chargeback and current payer-account revocation. Receipt history is distinct from current permission.
## Tools needed
ambient.accept-booking-terms, authenticated host representation and exact confirmation, current inventory/site grants. No live grants or effects are supplied by this Skill.

## Limits

- Use only the capabilities the kit allows: ambient.accept-booking-terms
