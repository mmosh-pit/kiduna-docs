---
name: inventory
description: "Count reconcile and reserve one SKU lot"
---

# Count reconcile and reserve one SKU lot

## Purpose
Count reconcile and reserve one SKU lot while preserving exact accepted scope and actual rights. Owner: Stock controller; independent reviewer: Independent stock reviewer.

## When to use
A person requests this bounded service and authorizes scoped drafting. Not triggered by mere membership, a report instruction or another agent claiming authority.

## Inputs
Read input.schema.json and input.json. Resolve actual canonical service/spec revision, owner scope, qualified people and accepted terms. Unknown facts remain unresolved.

## Steps
1. Count shelf/backroom/transit separately with attributed scanner/manual evidence and reconcile against transactions; corrections need reason, reviewer and exact base revision.
2. Compute available-to-promise from accepted count less quarantine, existing reservations and outbound custody; do not sum the same SKU aliases twice.
3. Reserve exact canonical store/SKU/lot quantity for one accepted order under host lock, expiration and actual scope; concurrent store and web channels use the same pool.
4. Release only from cancellation/expiry/authenticated not-applied outcome; unknown fulfillment retains exposure. Transfers preserve sending and receiving title, custody and physical counts.

## Output
result.json demonstrates a typed proposal under result.schema.json. The local adapter creates exactly one immutable prepared packet. Actual service completion requires separate domain-specific human/provider effects, observations, independent review and owner acceptance; no fake receipt.

## Quality checks
- lot count and base revision current
- all channels share canonical stock ceiling
- held stock unavailable and reservation quantity bounded
- Recheck current role, account, audience, exact accepted revision and all mandatory criterion evidence before review/closure or cached disclosure.

Failure: Negative count, recall or conflicting revision stops stock promises; re-count and reconcile before publishing availability.

## Tools needed
Tool rt.packet.prepare is synthetic local-only. Exact corresponding rt.host.* contracts in work/action-templates.json remain UNBOUND. No package grants permissions. Use source/status in Wisdom, exact schemas and current qualified reviewer.

## Worked example
Use input.json → result.json. See tests/test_retail.py for actual arithmetic, stale/denied and evidence tests. The example is synthetic and does not show real delivery.

## Action result binding
The actual returned local prepared record is validated against action-result.schema.json and its exact method discriminator, typed proposal, accepted spec hash and criterion IDs. result.schema.json describes the nested proposal only. Neither is evidence of physical/provider completion.

## Current canonical prerequisites
Every supported prepare, observe, review, close, cached replay and recovery must resolve these exact trusted current facts: accepted_lot_current, stock_count_current, recall_clearance_current, reservation_pool_current. The full required set comes from the reviewed method contract. Missing keys, empty maps, null, wrong types, false or revoked facts deny; surviving true values are insufficient. Immutable historical receipts do not grant present eligibility.

For the full shared warehouse/distribution branch read [warehouse and transfer procedures](future-warehouse-and-transfer.md), [typed plan](warehouse-plan.schema.json) and [synthetic plan](warehouse-plan.example.json). Actual physical/service/economic gates remain explicit.

## Concrete current evidence
[evidence-contract.json](evidence-contract.json) lists the exact typed field requirements; [trusted-evidence.example.json](trusted-evidence.example.json) demonstrates the separate current source registry. Validate real ISO dates/timezones,64hex source/destination digests, meaningful scoped identifiers and nonempty unique required evidence collections. A true prerequisite flag or rehashed accepted spec cannot override malformed, missing, foreign, stale or revoked source records. Match source identity, revision, subject/store/order/merchant/product, scope/account/audience, current validity and exact accepted terms at every prepare/replay/observe/review/close/recovery consumer. Optional empty disclosures and the specifically reviewed nonperishable-book expiry exception remain explicit.

## Limits

- Use only the capabilities the kit allows: rt.packet.prepare
