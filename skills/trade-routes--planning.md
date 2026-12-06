# Compute an explainable replenishment proposal

## Steps

Version 1.0.0. Trigger: an authorized scoped request for this finite output. Owner: Inventory planner. Independent reviewer: Independent demand-plan reviewer. Do not use to infer operational authority from membership, a role label, a document or a model judgment. Adjacent input/result schemas and filled execution are portable resources.

1. Normalize SKU/unit-of-measure, date coverage, cancellations, lost sales and returns; separate actual consumption from orders and promotions. Quantify missing days and unusual demand before forecasting.

2. Calculate transparent baseline mean and lead-time demand, then choose a proposed safety stock using locally measured variability and service objective. No arbitrary universal fill-rate promise.

3. Inventory position equals usable on-hand plus confirmed on-order minus backorders and committed allocations not already netted. Exclude quarantined or expired stock, and never subtract reservations twice.

4. Compare position to reorder point and shelf-life/storage/funding limits. If triggered, round a target-stock shortfall up to supplier pack multiple and show cash, waste and capacity consequences. Human buyer accepts a separate PO.

5. Backtest against a simple baseline by SKU/season, log forecast error and stockout/waste tradeoffs, and revise parameters prospectively. Supply disruption changes lead-time assumptions through reviewed evidence.

Required acceptance: unit-consistent reconciled inputs; reproducible arithmetic and threshold; bounded cash/shelf-life proposal; no automatic purchase. Observations bind actual person, service appointment, accepted spec revision/hash, submission and criterion; the appointed reviewer decides each required criterion. Owner closure, outcome measurement, earned liability and settlement are separate.

Failure and recovery: Sales feed has a missing week or expired stock counted available: produce a data-quality blocker, reconcile physical inventory and rerun; do not fabricate demand or order from stale totals.

Teach → Refine → Test → Save preserves original imports and manual edits. Quarantine scripts; compare exact base, review domain impact and meaningful failure cases, then publish immutable method revision. A Skill confers no Tool grant. Human physical steps need actual qualified operators and observations; synthetic examples are not operating evidence.

## Purpose

- Compute an explainable replenishment proposal

## Quality checks

- test_example.py
- Reviewed by: Independent demand-plan reviewer

## Tools needed

- tr.replenishment.propose.prepare

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: tr.replenishment.propose.prepare
