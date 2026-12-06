# Pick, pack and release an exact customer order

## Steps

Version 1.0.0. Trigger: an authorized scoped request for this finite output. Owner: Fulfillment supervisor. Independent reviewer: Independent dispatch checker. Do not use to infer operational authority from membership, a role label, a document or a model judgment. Adjacent input/result schemas and filled execution are portable resources.

1. Resolve accepted customer order, released exact lots/units, owner authorization, destination and pack/label instructions. Allocate unique units atomically across warehouse and distributor orders; no empty or repeated unit lists.

2. Human picker checks bin/SKU/lot/expiry and scans each unit, keeping held stock inaccessible. A scan is a record of the scan, not independent proof of contents.

3. Pack using approved protection, allergen/commodity segregation and weight limits; measure actual weight/dimensions and label destination, handling instructions and trace identifiers. Qualified staff handle regulated goods; unsupported commodities are blocked.

4. Independent checker compares exact count, SKU/lot, pack integrity, recipient and carrier documents to accepted terms. Seal and stage in the reserved dispatch lane; authorize only the checked shipment.

5. At actual handoff obtain attributed carrier acceptance, time, quantity and exceptions; update custody and available inventory once. Delivery confirmation and customer acceptance are later separate events.

Required acceptance: unique allocated released units; measured pack/label/destination match; independent dispatch check and actual custody handoff. Observations bind actual person, service appointment, accepted spec revision/hash, submission and criterion; the appointed reviewer decides each required criterion. Owner closure, outcome measurement, earned liability and settlement are separate.

Failure and recovery: Wrong label detected after packing: quarantine parcel, invalidate old label, rebuild under new pack revision and recheck; do not reuse the old approval or mark it delivered.

Teach → Refine → Test → Save preserves original imports and manual edits. Quarantine scripts; compare exact base, review domain impact and meaningful failure cases, then publish immutable method revision. A Skill confers no Tool grant. Human physical steps need actual qualified operators and observations; synthetic examples are not operating evidence.

## Purpose

- Pick, pack and release an exact customer order

## Quality checks

- test_example.py
- Reviewed by: Independent dispatch checker

## Tools needed

- tr.shipment.pack.prepare

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: tr.shipment.pack.prepare
