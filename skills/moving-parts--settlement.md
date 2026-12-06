# Fare, subsidy and operator settlement

## Steps

Trigger: a scoped request for fare, subsidy and operator settlement. Nontrigger: unrelated service, missing consent, or request to override authority.

Inputs: accepted fare/rate and payer authority; verified trip/custody completion; subsidy eligibility and restricted budget; provider capture and refund receipts; operator invoice and bank mandate. Resolve exact accepted revisions; stop for missing data that changes safety or obligation.

1. Classify each contract as principal or agent with accountant review. Gross fares collected for an operator are a liability; coordination revenue is the separately earned fee.
2. Bind capture to exact payer consent, currency, fare ceiling and single obligation. Reserve the obligation across request keys before invoking a provider.
3. Apply subsidy only to eligible completed trips and permitted costs, keeping restricted balances separate from operating cash.
4. Resolve independent completion review and operator invoice; reject duplicate trip IDs, unapproved accessorials and amounts above accepted payable.
5. Prepare settlement to the verified payee/account with exact human confirmation. Unknown outcomes hold the obligation; reconcile rather than retry a second transfer.
6. Reconcile bank/provider balances, receivables, payable and refunds. A dispute can hold disputed sums while paying independently verified undisputed obligations under adopted policy.

Output: one typed service disposition, receipt references, evidence limitations and named next owner.

Acceptance: Capture and refunds do not exceed exact obligation and net captured amount; Restricted funding is not unrestricted runway; Operator payable and coordination revenue are not double counted; Unknown effect blocks alternate-key duplication.

Worked execution: Passenger fare $15 with 12% coordination fee gives fee $1.80 and $13.20 operator liability when Moving Parts is agent. Refunding $15 after a $15 capture leaves zero refundable balance. A second request for the same refund obligation is denied.

Failure/recovery: Provider timeout: retain unknown state and reserved obligation; reconcile authenticated provider receipt. A caller Boolean or screenshot is insufficient to mark paid.

Permissions: this Skill teaches a method and grants none. Use only its prepared effect catalog under current grants and exact confirmation. Physical decisions remain with qualified people. Imported code stays quarantined until independent approval. Teach → Refine → Test → Save; preserve immutable published versions and accepted commitments.

## Purpose

- Fare, subsidy and operator settlement

## When to use

- Fare, subsidy and operator settlement
- Not for: unrelated mode
- Not for: authority bypass

## Quality checks

- tests/test_reference.py
- tests/validate_schemas.py
- Reviewed by: Transport reviewer

## Tools needed

- mp.tool.fare.capture
- mp.tool.operator.payment
- mp.tool.fare.refund

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: mp.tool.fare.capture, mp.tool.operator.payment, mp.tool.fare.refund
- Not for: unrelated mode
- Not for: authority bypass
