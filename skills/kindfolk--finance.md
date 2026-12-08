# Fair compensation, invoices and restricted subsidies

## Steps

Version 1.0.2. Trigger: a scoped request for this care service. Do not use to diagnose, prescribe, administer medication, determine legal incapacity or bypass local licensing. Owner: Treasury accountant. Independent reviewer: Independent finance signer. Input and result examples are fictional, typed in the adjacent schemas.

1. Pin employer/contractor classification, wage/hour/travel/training/cancellation terms, approved budget, service tariff and payer before offer. Caregiver earned wages are not contingent on family rating or delayed collection.

2. Resolve actual time, independent service evidence and exceptions; separate task acceptance from lawful payroll owed. Disputed care quality triggers investigation, never automatic wage forfeiture.

3. Compute gross pay, overtime where applicable, taxes/benefits/reimbursements and total customer liability. Funded subsidies reduce family liability and consume restricted award once; internal transfers are eliminated.

4. Independent signer checks canonical invoice/visit liability and remaining entitlement across aliases. Reserve spendable account funds excluding restrictions and commitments; exact USDC work offers remain distinct from legally required payroll rails and USD books.

5. Approve payable separately from settlement. Confirm exact recipient/account/currency/amount and reconcile authenticated provider outcome before retry; record fees/exchange separately. Month-end reconcile receivables, restricted cash, liabilities and runway.

Mandatory criteria: time/pay/tax and accepted payer terms reconcile; restricted subsidy and canonical liability not duplicated; independent approval distinct from actual settlement. Resolve observations against exact recipient, caregiver, commitment, submission revision/hash and criterion; require appointed qualified independent reviewer. Closure, outcome, lawful earning approval and settlement are separate.

Failure/recovery: Payment response unknown: retain underlying invoice and funds reservation through restart; no second key can pay it again. Authorized provider reconciliation determines applied/not-applied; payroll lead ensures lawful timely pay.

Teach → Refine → Test → Save: preserve exact source baseline and manual edits; quarantine imported code; review affected procedures and safety cases, then publish immutable version. Skills confer no Tool grants. Worked execution is in worked-execution.json; human professional judgment has not been performed by the offline reference.


## Round 01 connected-contract repair
Invoice and payable resolve the same actual child-visit-1, caregiver-A, accepted terms, attested timecard and immutable wage-liability basis. Standard basis resolves exact childcare result, attributed observations, independent review and owner closure. A separately qualified payroll adjudicator can approve a documented lawful wage exception when service review is disputed/missing: actual worked time and lawful pay remain owed independent of satisfaction. A finance-calculation review alone is insufficient.


Full network costing: Operating views in operating-views.json reconcile service lines, the modeled local Alliance, central shared overhead and consolidation. Internal transfers are explicitly zero. Local fixed cost is $9,000/month; central is remaining fixed overhead ($3,000 plus expansion management). At full capacity each worker delivers 120 care hours, with 14.4 paid travel hours, 7.2 paid training hours, 8.4 paid admin/break hours and 10 paid standby/backup hours: exactly 160 paid hours, $3,840 gross wages plus $576 employment burden. The $2 per care-hour cancellation/backup provision funds those ten standby/backup hours and is not added again. Capacity shrinks when travel or standby needs increase. The 160-hour roster availability ceiling is not a guaranteed paid shift. At lower demand every committed care, travel, training, admin/break and standby hour remains costed; uncommitted availability is neither assigned work nor unpaid required standby. If actual accepted terms guarantee a shift or require additional waiting/overtime, the budget must fund that obligation before acceptance. Actual local roster, employment, supervision and continuity terms remain activation dependencies.

The worked worker liability is a separate actual-time example: 180 care minutes plus 30 travel minutes at $24/hour = $84 gross. Other compensated time, lawful payroll obligations and overhead cannot be hidden in this example or conditioned on family satisfaction. See finance/README.md for the complete cost and cash model.


One full earned-wage obligation is keyed by actual canonical visit and worker, independently of invoice, payable, finance-spec or wage-basis wrapper IDs. Its immutable accepted terms/timecard hashes fix the full USDC-minor entitlement. Every invoice/payable must resolve that same basis. Atomic payment dispatch reserves remaining entitlement across all invoice roots and pending/unknown outcomes. Authenticated applied reconciliation consumes exactly its own reservation; authenticated not-applied releases exactly its own reservation, permitting one replacement for the remaining full entitlement. Own reservations are excluded from duplicate checks during recovery, and historical not-applied receipts cannot release a newer reservation. Changing accepted terms/time in place is denied. This reference supports one full settlement, not partial installments or later same-visit adjustments; those need a separately designed and reviewed liability amendment contract. A separately accepted different actual visit/worker obligation remains independently payable. Lawful wage exceptions preserve this same conservation rule and never make wages contingent on satisfaction.

## Purpose

- Fair compensation, invoices and restricted subsidies

## When to use

- Fair compensation, invoices and restricted subsidies

## Quality checks

- tests/test_care.py
- tests/test_round02.py
- Reviewed by: Independent finance signer

## Tools needed

- kf.invoice.issue
- kf.payable.approve
- kf.payment.settle
- kf.refund.issue

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: kf.invoice.issue, kf.payable.approve, kf.payment.settle, kf.refund.issue
