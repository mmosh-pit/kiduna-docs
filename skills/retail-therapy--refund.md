---
name: refund
description: "Prepare one exact original-charge refund"
---

# Prepare one exact original-charge refund

## Purpose
Prepare one exact original-charge refund while preserving exact accepted scope and actual rights. Owner: Merchant refund owner; independent reviewer: Independent payment reviewer.

## When to use
A person requests this bounded service and authorizes scoped drafting. Not triggered by mere membership, a report instruction or another agent claiming authority.

## Inputs
Read input.schema.json and input.json. Resolve actual canonical service/spec revision, owner scope, qualified people and accepted terms. Unknown facts remain unresolved.

## Steps
1. Resolve canonical original merchant charge, currency, actual captured amount and applicable refund/cancellation liability; do not use a generic order packet as payment authority.
2. Calculate remaining refundable amount net of all settled and unknown/pending refunds across return aliases; charge dispute/chargeback status may require provider-specific handling.
3. Independent authorized reviewer approves exact amount/reason/account/customer destination; confirmation does not expand signer authority. Never request card secrets.
4. Persist exact refund intent and canonical charge reservation before bound provider dispatch; unknown result retains exposure, authenticated reconciliation decides applied/not-applied, separate settlement records actual receipt.

## Output
result.json demonstrates a typed proposal under result.schema.json. The local adapter creates exactly one immutable prepared packet. Actual service completion requires separate domain-specific human/provider effects, observations, independent review and owner acceptance; no fake receipt.

## Quality checks
- canonical charge and liability exact
- aggregate refundable balance conserved
- current signer and exact confirmation separately required
- Recheck current role, account, audience, exact accepted revision and all mandatory criterion evidence before review/closure or cached disclosure.

Failure: Provider timeout leaves original refund unknown; no new return ID or request key bypasses charge-level exposure.

## Tools needed
Tool rt.packet.prepare is synthetic local-only. Exact corresponding rt.host.* contracts in work/action-templates.json remain UNBOUND. No package grants permissions. Use source/status in Wisdom, exact schemas and current qualified reviewer.

## Worked example
Use input.json → result.json. See tests/test_retail.py for actual arithmetic, stale/denied and evidence tests. The example is synthetic and does not show real delivery.

## Action result binding
The actual returned local prepared record is validated against action-result.schema.json and its exact method discriminator, typed proposal, accepted spec hash and criterion IDs. result.schema.json describes the nested proposal only. Neither is evidence of physical/provider completion.

## Current canonical prerequisites
Every supported prepare, observe, review, close, cached replay and recovery must resolve these exact trusted current facts: original_charge_current, refund_liability_current, signer_current, customer_choice_current, remaining_charge_balance_current. The full required set comes from the reviewed method contract. Missing keys, empty maps, null, wrong types, false or revoked facts deny; surviving true values are insufficient. Immutable historical receipts do not grant present eligibility.

## Concrete current evidence
[evidence-contract.json](evidence-contract.json) lists the exact typed field requirements; [trusted-evidence.example.json](trusted-evidence.example.json) demonstrates the separate current source registry. Validate real ISO dates/timezones,64hex source/destination digests, meaningful scoped identifiers and nonempty unique required evidence collections. A true prerequisite flag or rehashed accepted spec cannot override malformed, missing, foreign, stale or revoked source records. Match source identity, revision, subject/store/order/merchant/product, scope/account/audience, current validity and exact accepted terms at every prepare/replay/observe/review/close/recovery consumer. Optional empty disclosures and the specifically reviewed nonperishable-book expiry exception remain explicit.

## Limits

- Use only the capabilities the kit allows: rt.packet.prepare
