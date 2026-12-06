---
name: receive
description: "Receive inspect and disposition one actual SKU lot"
---

# Receive inspect and disposition one actual SKU lot

## Purpose
Receive inspect and disposition one actual SKU lot while preserving exact accepted scope and actual rights. Owner: Receiving lead; independent reviewer: Independent inventory reviewer.

## When to use
A person requests this bounded service and authorizes scoped drafting. Not triggered by mere membership, a report instruction or another agent claiming authority.

## Inputs
Read input.schema.json and input.json. Resolve actual canonical service/spec revision, owner scope, qualified people and accepted terms. Unknown facts remain unresolved.

## Steps
1. Authorized receiving worker matches actual PO, supplier, shipment, title/custody, SKU/barcode/variant, pack and delivered quantity; independent count before stock posting.
2. Inspect damage, tampering, lot/serial, recall status and category-required temperature/date/label; qualified food lead applies actual adopted code where relevant. Unsafe/uncertain items enter a separate held location.
3. Reconcile ordered=delivered+short and delivered=accepted+quarantined; record overage through explicit PO amendment rather than silently accepting title. Capture observer, timestamp, evidence and supplier claim deadline.
4. Post only independently accepted quantities to available stock; match invoice to receipt and PO; pursue exact shortage/damage credit or supplier return with separate approval.

## Output
result.json demonstrates a typed proposal under result.schema.json. The local adapter creates exactly one immutable prepared packet. Actual service completion requires separate domain-specific human/provider effects, observations, independent review and owner acceptance; no fake receipt.

## Quality checks
- actual PO SKU lot and observer match
- quantity and disposition conserved
- quarantine excluded from available stock
- Recheck current role, account, audience, exact accepted revision and all mandatory criterion evidence before review/closure or cached disclosure.

Failure: Unmatched shipment remains unaccepted; inventory is not available because a carrier marks delivered.

## Tools needed
Tool rt.packet.prepare is synthetic local-only. Exact corresponding rt.host.* contracts in work/action-templates.json remain UNBOUND. No package grants permissions. Use source/status in Wisdom, exact schemas and current qualified reviewer.

## Worked example
Use input.json → result.json. See tests/test_retail.py for actual arithmetic, stale/denied and evidence tests. The example is synthetic and does not show real delivery.

## Action result binding
The actual returned local prepared record is validated against action-result.schema.json and its exact method discriminator, typed proposal, accepted spec hash and criterion IDs. result.schema.json describes the nested proposal only. Neither is evidence of physical/provider completion.

## Current canonical prerequisites
Every supported prepare, observe, review, close, cached replay and recovery must resolve these exact trusted current facts: po_current, receiver_qualified, recall_clearance_current. The full required set comes from the reviewed method contract. Missing keys, empty maps, null, wrong types, false or revoked facts deny; surviving true values are insufficient. Immutable historical receipts do not grant present eligibility.

## Concrete current evidence
[evidence-contract.json](evidence-contract.json) lists the exact typed field requirements; [trusted-evidence.example.json](trusted-evidence.example.json) demonstrates the separate current source registry. Validate real ISO dates/timezones,64hex source/destination digests, meaningful scoped identifiers and nonempty unique required evidence collections. A true prerequisite flag or rehashed accepted spec cannot override malformed, missing, foreign, stale or revoked source records. Match source identity, revision, subject/store/order/merchant/product, scope/account/audience, current validity and exact accepted terms at every prepare/replay/observe/review/close/recovery consumer. Optional empty disclosures and the specifically reviewed nonperishable-book expiry exception remain explicit.

## Limits

- Use only the capabilities the kit allows: rt.packet.prepare
