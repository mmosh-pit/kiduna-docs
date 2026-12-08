---
name: sale
description: "Serve and complete one in-store retail sale"
---

# Serve and complete one in-store retail sale

## Purpose
Serve and complete one in-store retail sale while preserving exact accepted scope and actual rights. Owner: Store sales lead; independent reviewer: Independent sales reconciliation reviewer.

## When to use
A person requests this bounded service and authorizes scoped drafting. Not triggered by mere membership, a report instruction or another agent claiming authority.

## Inputs
Read input.schema.json and input.json. Resolve actual canonical service/spec revision, owner scope, qualified people and accepted terms. Unknown facts remain unresolved.

## Steps
1. Sales worker welcomes customer, answers product questions within competence, offers accessible communication/retrieval and preserves the choice to decline. No forced loyalty enrollment.
2. Scan exact product/variant, confirm stock reservation, displayed price, tax, accepted promotion and return terms; seek explicit customer authorization before tender.
3. Bound merchant provider processes card without card secrets entering Kiduna; cashier follows actual cash/till controls. Unknown tender status requires provider reconciliation before retry.
4. Hand correct goods and receipt to customer; record physical custody transfer, inventory decrement and tender receipt separately. End-of-day independent till/provider/returns reconciliation handles discrepancies.

## Output
result.json demonstrates a typed proposal under result.schema.json. The local adapter creates exactly one immutable prepared packet. Actual service completion requires separate domain-specific human/provider effects, observations, independent review and owner acceptance; no fake receipt.

## Quality checks
- customer accepted exact goods total and terms
- actual tender receipt and goods handoff distinct
- inventory and till reconciled without duplicate charge
- Recheck current role, account, audience, exact accepted revision and all mandatory criterion evidence before review/closure or cached disclosure.

Failure: Declined or unknown payment does not prove sale; retain proper stock hold, offer customer choice and reconcile exact original intent.

## Tools needed
Tool rt.packet.prepare is synthetic local-only. Exact corresponding rt.host.* contracts in work/action-templates.json remain UNBOUND. No package grants permissions. Use source/status in Wisdom, exact schemas and current qualified reviewer.

## Worked example
Use input.json → result.json. See tests/test_retail.py for actual arithmetic, stale/denied and evidence tests. The example is synthetic and does not show real delivery.

## Action result binding
The actual returned local prepared record is validated against action-result.schema.json and its exact method discriminator, typed proposal, accepted spec hash and criterion IDs. result.schema.json describes the nested proposal only. Neither is evidence of physical/provider completion.

## Current canonical prerequisites
Every supported prepare, observe, review, close, cached replay and recovery must resolve these exact trusted current facts: stock_reservation_current, merchant_current, customer_consent_current. The full required set comes from the reviewed method contract. Missing keys, empty maps, null, wrong types, false or revoked facts deny; surviving true values are insufficient. Immutable historical receipts do not grant present eligibility.

## Concrete current evidence
[evidence-contract.json](evidence-contract.json) lists the exact typed field requirements; [trusted-evidence.example.json](trusted-evidence.example.json) demonstrates the separate current source registry. Validate real ISO dates/timezones,64hex source/destination digests, meaningful scoped identifiers and nonempty unique required evidence collections. A true prerequisite flag or rehashed accepted spec cannot override malformed, missing, foreign, stale or revoked source records. Match source identity, revision, subject/store/order/merchant/product, scope/account/audience, current validity and exact accepted terms at every prepare/replay/observe/review/close/recovery consumer. Optional empty disclosures and the specifically reviewed nonperishable-book expiry exception remain explicit.

## Limits

- Use only the capabilities the kit allows: rt.packet.prepare
