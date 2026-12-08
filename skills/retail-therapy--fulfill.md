---
name: fulfill
description: "Pick pack hand over and reconcile one retail order"
---

# Pick pack hand over and reconcile one retail order

## Purpose
Pick pack hand over and reconcile one retail order while preserving exact accepted scope and actual rights. Owner: Fulfillment lead; independent reviewer: Independent fulfillment reviewer.

## When to use
A person requests this bounded service and authorizes scoped drafting. Not triggered by mere membership, a report instruction or another agent claiming authority.

## Inputs
Read input.schema.json and input.json. Resolve actual canonical service/spec revision, owner scope, qualified people and accepted terms. Unknown facts remain unresolved.

## Steps
1. Worker resolves exact accepted order, paid/approved tender state, destination and reservation; scan SKU/variant/lot and count while checking damage and recall.
2. Separate damaged units, substitute only with new customer agreement, use appropriate packaging and restricted-goods/carrier rules. Match label to approved private destination and avoid exposing address in public evidence.
3. For pickup verify authorized collector using minimal agreed evidence; for shipping verify exact package/carrier handoff and tracking. Buying a label does not establish handoff or delivery.
4. Reconcile packed+damaged against picked/reserved, decrement stock once at actual custody event, monitor delivery/collection deadline and preserve loss/delay/return support.

## Output
result.json demonstrates a typed proposal under result.schema.json. The local adapter creates exactly one immutable prepared packet. Actual service completion requires separate domain-specific human/provider effects, observations, independent review and owner acceptance; no fake receipt.

## Quality checks
- exact order reservation SKU lot and destination
- picked packed and damaged units conserved
- physical custody evidence distinct from label and delivery
- Recheck current role, account, audience, exact accepted revision and all mandatory criterion evidence before review/closure or cached disclosure.

Failure: Missing item, wrong label or unknown carrier acceptance holds shipment and stock exposure; resolve before any second dispatch.

## Tools needed
Tool rt.packet.prepare is synthetic local-only. Exact corresponding rt.host.* contracts in work/action-templates.json remain UNBOUND. No package grants permissions. Use source/status in Wisdom, exact schemas and current qualified reviewer.

## Worked example
Use input.json → result.json. See tests/test_retail.py for actual arithmetic, stale/denied and evidence tests. The example is synthetic and does not show real delivery.

## Action result binding
The actual returned local prepared record is validated against action-result.schema.json and its exact method discriminator, typed proposal, accepted spec hash and criterion IDs. result.schema.json describes the nested proposal only. Neither is evidence of physical/provider completion.

## Current canonical prerequisites
Every supported prepare, observe, review, close, cached replay and recovery must resolve these exact trusted current facts: order_current, reservation_current, payment_state_current, collector_or_carrier_scope_current, destination_current. The full required set comes from the reviewed method contract. Missing keys, empty maps, null, wrong types, false or revoked facts deny; surviving true values are insufficient. Immutable historical receipts do not grant present eligibility.

## Concrete current evidence
[evidence-contract.json](evidence-contract.json) lists the exact typed field requirements; [trusted-evidence.example.json](trusted-evidence.example.json) demonstrates the separate current source registry. Validate real ISO dates/timezones,64hex source/destination digests, meaningful scoped identifiers and nonempty unique required evidence collections. A true prerequisite flag or rehashed accepted spec cannot override malformed, missing, foreign, stale or revoked source records. Match source identity, revision, subject/store/order/merchant/product, scope/account/audience, current validity and exact accepted terms at every prepare/replay/observe/review/close/recovery consumer. Optional empty disclosures and the specifically reviewed nonperishable-book expiry exception remain explicit.

## Limits

- Use only the capabilities the kit allows: rt.packet.prepare
