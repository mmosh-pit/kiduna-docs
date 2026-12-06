---
name: wonder-finance
description: Regenerate the full operating model from canonical assumptions and assess available skilled labor and equipment before promising more delivery.
---
# Capacity, quote and cash stewardship

## Purpose
Regenerate the full operating model from canonical assumptions and assess available skilled labor and equipment before promising more delivery. Forecasts are proposals with no evidenced opening funding.
## When to use
Use when a funding request reaches the named finance-lead. Do not use as evidence of live approval, professional qualification or deployed integration.

## Inputs
Use the typed case in worked-example.json plus exact tenant/project/resource revisions, source evidence and current caller scope. Resolve absent facts as hold states. Read the linked work Activity and accepted terms before proposing change.

## Steps
1. Select scenario and quote assumptions. Price creator/rehearsal/technical/front-of-house labor, freight, venue, rights, maintenance, access, merchant fees, central support and AI usage; distinguish revenue earned from collections.
2. Compare demand to crew hours, technical hours and set-days. Use only priced expansion blocks within limits. Defer excess demand; do not fabricate an FTE by dividing hours. Keep replacement capex and depreciation bounded by asset basis.
3. Inspect service/Alliance/central consolidation, restricted funds, tax assumptions, reserves and cash runway. Recompute demand, wage, collection and compute sensitivities. Finance lead signs a quote only with funded resources and human review.

## Output
Produce the complete case outcome in worked-example.json, retain the input and reasons, and route to finance-lead. Reviewer checks the named domain criteria, source identity and revision. Work completion, outcome observation and settlement remain separate. Capabilities: finance.calculate; these method references confer no grants.

## Fully worked synthetic case
Input artifact:
```json
{
  "requested_show_days": 24,
  "crew_capacity_days": 18,
  "max_extra_days": 4,
  "extra_cost_usd_day": 450,
  "price_usd_day": 2800
}
```
Applying the procedure yields this completed draft artifact:
```json
{
  "deliverable_days": 22,
  "deferred_days": 2,
  "expansion_cost_usd": 1800,
  "revenue_ceiling_usd": 61600,
  "decision": "quote 22 days or defer two"
}
```
Human handoff: finance-lead receives this output with the original inputs, missing evidence and exact revision. In this synthetic case no external service is contacted and no professional approval is asserted.

## Limits
Buyer requests 30 days at unchanged staffing. Do not increase revenue blindly. Model caps delivery at 22; a separately funded crew and inspected set expansion is a new capacity decision, not an optimistic forecast.
Retain the failed revision and result. The corrected artifact is a new revision with the changed field and reviewer evidence; affected downstream approvals are invalidated. Unaffected earned work and private evidence remain intact.

## Quality checks
Run the named case test in tests/test_reference.py: test_method_finance. This checks actual case structure and relevant deterministic domain controls; tests/evaluation-plan.md separates model and human evaluation. 

## Tools needed
Capabilities: finance.calculate; current scoped grants and the named human reviewer are independent prerequisites. Teach → Refine → Test → Save preserves source imports and manual edits; publish a new immutable method version before runtime selection.

## Completed correction artifact
```json
{
  "requested_days": 30,
  "deliverable_days": 22,
  "deferred_days": 8,
  "extra_cost_usd": 1800,
  "revenue_ceiling_usd": 61600,
  "expansion": "separate funded capacity decision"
}
```
The named reviewer receives the failed and corrected revisions together. This artifact demonstrates the proposed handoff, not a real inspection, legal clearance or external effect.

## Lifecycle and reporting adapter
report.calculate consumes the canonical model and exact scenario/month range. It returns only that period’s earned revenue, delivery cost and ending cash, clearly marked proposed-model USD. It is not a report of actual bank activity.

## Acquisition, retained buyers and contribution recovery
Use the complete proposed assumptions in `economics/assumptions.json` and run `economics/model.py` into a separate output directory. The existing day-capacity quote remains an independent finite service calculation. For the organization model, begin with the opening buyer stock, apply monthly churn, and add constrained acquisitions. A retained buyer purchases with the proposed repeat frequency; first and repeat purchases have separately declared service-unit sizes. Allocate those units using the retained service mix and seasonality before the finite labor/equipment scheduler. Deferred demand is never earned revenue.

Compute CAC as actual modeled acquisition spend divided by new buyers. Calculate contribution after all delivery cost and allocate it to acquisition cohorts in proportion to requested service units; identify the first month cumulative delivered contribution recovers the cohort's acquisition spend. Keep the instantaneous contribution-per-active-buyer ratio separate from cohort payback. Zero buyers and zero/negative contribution yield an explicit hold and null payback. Compare acquisition-half, churn-times-two and repeat-half scenarios and inspect cash, delivered units and active buyer stock. The completed numeric supplement in worked-example.json records actual canonical outputs and a failure/correction, not observed customers. Obtain independent finance review before any funded offer.
