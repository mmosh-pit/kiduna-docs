---
name: online
description: "Accept one web click-and-collect or shipping order"
---

# Accept one web click-and-collect or shipping order

## Purpose
Accept one web click-and-collect or shipping order while preserving exact accepted scope and actual rights. Owner: Omnichannel lead; independent reviewer: Independent order reviewer.

## When to use
A person requests this bounded service and authorizes scoped drafting. Not triggered by mere membership, a report instruction or another agent claiming authority.

## Inputs
Read input.schema.json and input.json. Resolve actual canonical service/spec revision, owner scope, qualified people and accepted terms. Unknown facts remain unresolved.

## Steps
1. Verify retailer-owned product descriptions/images rights, exact SKU/variant, price/tax/return/ship terms, accessible checkout and current shared stock revision.
2. Obtain minimal customer destination/contact for order purpose, separate optional marketing consent, and a reasonable basis for shipment promise.
3. Reserve canonical stock across POS/web before separately authorized tender/order creation. Store remains merchant unless an actual contract changes that role.
4. Send confirmation only from actual provider receipt; if promise cannot be met, prepare legally reviewed delay/consent/cancel/refund route and preserve notices and customer response.

## Output
result.json demonstrates a typed proposal under result.schema.json. The local adapter creates exactly one immutable prepared packet. Actual service completion requires separate domain-specific human/provider effects, observations, independent review and owner acceptance; no fake receipt.

## Quality checks
- catalog and canonical stock current
- shipment promise has reasonable basis
- order consent and merchant responsibility explicit
- Recheck current role, account, audience, exact accepted revision and all mandatory criterion evidence before review/closure or cached disclosure.

Failure: Inventory race or integration outage stops acceptance; stale web stock never overrides canonical store count.

## Tools needed
Tool rt.packet.prepare is synthetic local-only. Exact corresponding rt.host.* contracts in work/action-templates.json remain UNBOUND. No package grants permissions. Use source/status in Wisdom, exact schemas and current qualified reviewer.

## Worked example
Use input.json → result.json. See tests/test_retail.py for actual arithmetic, stale/denied and evidence tests. The example is synthetic and does not show real delivery.

## Action result binding
The actual returned local prepared record is validated against action-result.schema.json and its exact method discriminator, typed proposal, accepted spec hash and criterion IDs. result.schema.json describes the nested proposal only. Neither is evidence of physical/provider completion.

## Current canonical prerequisites
Every supported prepare, observe, review, close, cached replay and recovery must resolve these exact trusted current facts: catalog_current, stock_reservation_current, merchant_current, customer_terms_current. The full required set comes from the reviewed method contract. Missing keys, empty maps, null, wrong types, false or revoked facts deny; surviving true values are insufficient. Immutable historical receipts do not grant present eligibility.

## Concrete current evidence
[evidence-contract.json](evidence-contract.json) lists the exact typed field requirements; [trusted-evidence.example.json](trusted-evidence.example.json) demonstrates the separate current source registry. Validate real ISO dates/timezones,64hex source/destination digests, meaningful scoped identifiers and nonempty unique required evidence collections. A true prerequisite flag or rehashed accepted spec cannot override malformed, missing, foreign, stale or revoked source records. Match source identity, revision, subject/store/order/merchant/product, scope/account/audience, current validity and exact accepted terms at every prepare/replay/observe/review/close/recovery consumer. Optional empty disclosures and the specifically reviewed nonperishable-book expiry exception remain explicit.

A shipping promise must be a valid timezone-aware future instant matched to the accepted order/catalog/destination/merchant source. A missed promise routes to the separately accepted delay/cancel/refund support procedure; it cannot remain a current acceptance proposal.

## Limits

- Use only the capabilities the kit allows: rt.packet.prepare
