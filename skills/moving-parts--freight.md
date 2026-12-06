# Freight brokerage and carrier coordination

## Steps

Trigger: a scoped request for freight brokerage and carrier coordination. Nontrigger: unrelated service, missing consent, or request to override authority.

Inputs: shipper rate confirmation and commodity declaration; carrier identity/authority/insurance snapshot; equipment and load dimensions/weight; pickup/delivery appointments; broker role and financial-security determination. Resolve exact accepted revisions; stop for missing data that changes safety or obligation.

1. Determine whether Moving Parts is a software vendor, shipper agent, freight broker, forwarder or carrier for this transaction; obtain qualified legal determination before live brokerage.
2. Verify carrier identity directly against authoritative registration and insurer evidence; confirm the accepting contact through an independent known channel to reduce double-brokering fraud.
3. Validate commodity, gross weight, dimensions, trailer type, route restrictions and appointment feasibility; exclude hazardous materials without a separately reviewed program.
4. Bind one carrier, load, equipment and accepted rate confirmation. Reserve load allocation against competing request IDs; no blind re-brokering.
5. Collect bill-of-lading pickup details, seal/quantity exceptions and independently attributed delivery receipt. GPS near a dock is not proof of cargo custody.
6. Reconcile shipper receivable, carrier payable, detention approval, claims and broker fee. Do not pay a changed bank account without independently verified mandate and separate confirmation.

Output: one typed service disposition, receipt references, evidence limitations and named next owner.

Acceptance: Authority and insurance match carrier role/jurisdiction/date; Load weight/volume fits actual equipment; Unique accepted carrier allocation; Carrier payment limited to accepted rate plus approved accessorials.

Worked execution: A 10,000 kg dry load fits a reviewed 18,000 kg payload trailer. Shipper price $1,800 and carrier rate $1,600 yield $200 gross brokerage spread before support, credit losses and bond costs. A $250 unapproved detention claim is held, not added to payable.

Failure/recovery: Carrier identity mismatch: halt tender, retain shipper custody, contact the verified carrier channel and escalate fraud review. Do not substitute another carrier or bank account from the suspicious message.

Permissions: this Skill teaches a method and grants none. Use only its prepared effect catalog under current grants and exact confirmation. Physical decisions remain with qualified people. Imported code stays quarantined until independent approval. Teach → Refine → Test → Save; preserve immutable published versions and accepted commitments.

## Purpose

- Freight brokerage and carrier coordination

## When to use

- Freight brokerage and carrier coordination
- Not for: unrelated mode
- Not for: authority bypass

## Quality checks

- tests/test_reference.py
- tests/validate_schemas.py
- Reviewed by: Transport reviewer

## Tools needed

- mp.tool.freight.load.tender
- mp.tool.freight.delivery.attest

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: mp.tool.freight.load.tender, mp.tool.freight.delivery.attest
- Not for: unrelated mode
- Not for: authority bypass
