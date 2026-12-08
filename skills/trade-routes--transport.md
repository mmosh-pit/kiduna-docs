# Arrange and hand off a domestic shipment through the proper operator

## Steps

Version 1.0.2. Trigger: an authorized scoped request for this finite output. Owner: Transport coordinator. Independent reviewer: Qualified transport compliance reviewer. Do not use to infer operational authority from membership, a role label, a document or a model judgment. Adjacent input/result schemas and filled execution are portable resources.

1. Identify actual shipper, motor carrier, broker/freight forwarder, driver/employer and insurer; counsel determines which regulated role each party performs. Trade Routes cannot select/assign carrier as a broker merely by calling itself a coordinator.

2. Verify required active authority, insurance, commodity/equipment fit, driver/operator obligations and written rate/claims/cancellation terms through authentic sources. Carrier is responsible for safe vehicle operation and lawful hours; no optimization bypasses those duties.

3. Prepare candidate route/load with exact weight, dimensions, pickup/delivery windows, access constraints, handling/temperature requirements and shared vehicle/dock capacity. Obtain qualified broker/carrier decision and buyer confirmation.

4. Transmit only through the separately bound authorized operator account. Booking unknown preserves original load and capacity; authenticate provider status before retry. Actual driver identity/equipment changes need qualified recheck. Reserve canonical packed shipment and each actual lot/unit over the accepted pickup interval, not just a load label. Overlapping aliases fail even when vehicle capacity is sufficient; authenticated not-applied releases only the original reservation. This offline reference supports one transport leg per packed shipment and actual lot/unit set. A non-temporal booking obligation stays reserved while prepared, unknown or applied, independently of pickup-window and load/spec/root aliases. Moving a window, elapsed time or timeout never frees the obligation or original physical-capacity reservation. Only authenticated not-applied resolution releases this exact intent for an accepted replacement; applied history stays recorded. Multi-leg routing and cancellation of an applied booking are not modeled and require separately reviewed accepted contracts before support. Distinct physical shipments retain separate obligations and share interval-based vehicle capacity.

5. At pickup and delivery record attributed counts, seal, condition, receiving party and exceptions. Track milestones without claiming GPS proves delivery. Independent reviewer resolves damage/shortage and claims under actual contract before fee closure.

Required acceptance: actual regulated roles and current authority; safe load/capacity and exact accepted rate; authenticated booking and separate custody/delivery evidence. Observations bind actual person, service appointment, accepted spec revision/hash, submission and criterion; the appointed reviewer decides each required criterion. Owner closure, outcome measurement, earned liability and settlement are separate.

Failure and recovery: Carrier cancels or requests unverified bank change: hold assignment/payment, verify through trusted independent channel and obtain authorized replacement; never auto-book a second carrier while original result is unknown.

Teach → Refine → Test → Save preserves original imports and manual edits. Quarantine scripts; compare exact base, review domain impact and meaningful failure cases, then publish immutable method revision. A Skill confers no Tool grant. Human physical steps need actual qualified operators and observations; synthetic examples are not operating evidence.

## Purpose

- Arrange and hand off a domestic shipment through the proper operator

## Quality checks

- test_example.py
- Reviewed by: Qualified transport compliance reviewer

## Tools needed

- tr.shipment.book.prepare

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: tr.shipment.book.prepare
