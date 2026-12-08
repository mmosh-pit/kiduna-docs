# Allocate owned inventory for a wholesale distribution order

## Steps

Version 1.0.1. Trigger: an authorized scoped request for this finite output. Owner: Distribution manager. Independent reviewer: Independent inventory controller. Do not use to infer operational authority from membership, a role label, a document or a model judgment. Adjacent input/result schemas and filled execution are portable resources.

1. Determine whether the contracting party is principal wholesaler or disclosed coordination agent. Only the inventory owner can authorize a sale; warehouse custody or Alliance membership does not create title. The connected principal-wholesale example owns 96 accepted bags under PO1 and reserves 60, leaving 36. A customer-owned coordination case retains that customer as title owner and requires the owner’s exact disposition authority; it is not booked as Trade Routes goods revenue.

2. Resolve lot identity, quantity, quality release, expiry and physical bin balance. Subtract all reservations across customers and aliases; apply first-expiring eligible lot policy and customer shelf-life requirement.

3. Credit controller approves buyer limit, receivable age and exact terms, or requires cleared payment. Use accepted purchase-backed replenishment first; any owned inventory program needs explicit cap, insurance, loss policy and cash stress review.

4. Reserve unique units/bags for the order; issue pick instructions to the authorized custodian. Reconcile actual picks, shortages, damages and backorders to the same lot ledger before invoice.

5. Record revenue and cost of goods only under the actual accounting policy and contract; separate goods principal margin, coordination fee, shipping pass-through and tax. Independent reviewer verifies allocation and customer terms.

Required acceptance: actual title and sale authority; lot quantity and aggregate reservations reconcile; credit and goods-versus-service economics explicit. Observations bind actual person, service appointment, accepted spec revision/hash, submission and criterion; the appointed reviewer decides each required criterion. Owner closure, outcome measurement, earned liability and settlement are separate.

Failure and recovery: Another distributor aliases the same lot: canonical lot reservation rejects double allocation; manager may release its own unused reservation only with authenticated cancellation and buyer notification.

Teach → Refine → Test → Save preserves original imports and manual edits. Quarantine scripts; compare exact base, review domain impact and meaningful failure cases, then publish immutable method revision. A Skill confers no Tool grant. Human physical steps need actual qualified operators and observations; synthetic examples are not operating evidence.

## Purpose

- Allocate owned inventory for a wholesale distribution order

## Quality checks

- test_example.py
- Reviewed by: Independent inventory controller

## Tools needed

- tr.inventory.allocate.prepare

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: tr.inventory.allocate.prepare
