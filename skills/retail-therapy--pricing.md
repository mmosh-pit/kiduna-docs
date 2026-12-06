---
name: pricing
description: "Review one store-owned price promotion and checkout total"
---

# Review one store-owned price promotion and checkout total

## Purpose
Review one store-owned price promotion and checkout total while preserving exact accepted scope and actual rights. Owner: Store pricing owner; independent reviewer: Independent consumer/finance reviewer.

## When to use
A person requests this bounded service and authorizes scoped drafting. Not triggered by mere membership, a report instruction or another agent claiming authority.

## Inputs
Read input.schema.json and input.json. Resolve actual canonical service/spec revision, owner scope, qualified people and accepted terms. Unknown facts remain unresolved.

## Steps
1. Obtain retailer-authorized SKU/channel/currency/validity and applicable tax configuration; compare shelf, product page and POS revision.
2. Validate eligibility, stock, exclusions, genuine reference-price evidence and coupon stacking. Display truthful total and all material conditions before acceptance.
3. Compute line subtotal less valid discount plus tax, selected delivery and disclosed fees; qualified reviewer checks local consumer/unit-pricing/tax rules, not a generic network claim.
4. Retailer approves exact revision for its own store; publishing and charging are separate effects. Do not share or coordinate competitor current/future prices or wages.

## Output
result.json demonstrates a typed proposal under result.schema.json. The local adapter creates exactly one immutable prepared packet. Actual service completion requires separate domain-specific human/provider effects, observations, independent review and owner acceptance; no fake receipt.

## Quality checks
- retailer independently owns exact price
- discount and full total truthful
- applicable tax and promotion reviewed
- Recheck current role, account, audience, exact accepted revision and all mandatory criterion evidence before review/closure or cached disclosure.

Failure: Negative total, stale shelf price or unavailable offer pauses checkout; disclose correction and customer choice.

## Tools needed
Tool rt.packet.prepare is synthetic local-only. Exact corresponding rt.host.* contracts in work/action-templates.json remain UNBOUND. No package grants permissions. Use source/status in Wisdom, exact schemas and current qualified reviewer.

## Worked example
Use input.json → result.json. See tests/test_retail.py for actual arithmetic, stale/denied and evidence tests. The example is synthetic and does not show real delivery.

## Action result binding
The actual returned local prepared record is validated against action-result.schema.json and its exact method discriminator, typed proposal, accepted spec hash and criterion IDs. result.schema.json describes the nested proposal only. Neither is evidence of physical/provider completion.

## Current canonical prerequisites
Every supported prepare, observe, review, close, cached replay and recovery must resolve these exact trusted current facts: independent_owner_price_current, tax_config_current, promotion_terms_current. The full required set comes from the reviewed method contract. Missing keys, empty maps, null, wrong types, false or revoked facts deny; surviving true values are insufficient. Immutable historical receipts do not grant present eligibility.

## Concrete current evidence
[evidence-contract.json](evidence-contract.json) lists the exact typed field requirements; [trusted-evidence.example.json](trusted-evidence.example.json) demonstrates the separate current source registry. Validate real ISO dates/timezones,64hex source/destination digests, meaningful scoped identifiers and nonempty unique required evidence collections. A true prerequisite flag or rehashed accepted spec cannot override malformed, missing, foreign, stale or revoked source records. Match source identity, revision, subject/store/order/merchant/product, scope/account/audience, current validity and exact accepted terms at every prepare/replay/observe/review/close/recovery consumer. Optional empty disclosures and the specifically reviewed nonperishable-book expiry exception remain explicit.

## Limits

- Use only the capabilities the kit allows: rt.packet.prepare
