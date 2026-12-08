---
name: finance-model
description: Cost constrained capacity and cash, not unbounded demand
---
# Purpose

## Steps

Cost constrained capacity and cash, not unbounded demand for Dream Sequence, a proposed DUNA.
# When to use it
Use for the stated result within current tenant/project authority. It is a method, never a grant or professional credential.
# Inputs
{
  "unit_post": {
    "price": 3000,
    "labor_vendor": 1950,
    "compute": 50,
    "contribution": 1000
  },
  "extra_round": {
    "hours": 10,
    "rate": 65,
    "contribution_change": -650
  },
  "delivery_overrun": {
    "commission_cost": 9000,
    "ten_percent_change": -900
  },
  "compute_double_per_job": {
    "change": -50
  },
  "capacity": "regular production 200h + maximum expansion100h; demand400h -> 100h unmet and STOP",
  "funding_actual": null
}
Inputs above are synthetic examples; actual private assets require separate consent/ACL.
# Process
1. Load the single assumptions.json model_parameters; separately identify demand, price, real delivery cost, compute, local admin, central fixed cost and capital/collections. All are illustrative until actual quotes/results.
2. For every month compare skilled production/editor hours and shoot concurrency to available regular+maximum paid expansion capacity. Price expansion and flag STOP when unmet demand remains. Do not turn ceil(required FTE) into proof of supply.
3. Reconcile revenue to service volume×price, service contribution to direct/compute, Alliance result to admin, central result to central costs and consolidated eliminations. Grants/licensing/dues stay zero in baseline.
4. Reconcile opening cash+collections−cash costs−capex−reserve=closing cash. AR is one-month timing; depreciation is noncash. Negative cash triggers funding/scale decision before wages or restricted balances are diverted.
5. Run delivery cost, extra edit round, collection delay and compute sensitivities through the same model. Compare expected margin/cash changes numerically. Optional channel/funding cases have their own restrictions and do not make baseline revenue.
# Expected output
See worked-example.json for exact intermediate/final fields and status. Return source/terms revisions, responsible human, unresolved gates and permitted next step; never infer legal approval, paid status or impact.
# Worked example
{
  "unit_post": {
    "price": 3000,
    "labor_vendor": 1950,
    "compute": 50,
    "contribution": 1000
  },
  "extra_round": {
    "hours": 10,
    "rate": 65,
    "contribution_change": -650
  },
  "delivery_overrun": {
    "commission_cost": 9000,
    "ten_percent_change": -900
  },
  "compute_double_per_job": {
    "change": -50
  },
  "capacity": "regular production 200h + maximum expansion100h; demand400h -> 100h unmet and STOP",
  "funding_actual": null
}
# Quality checks and failures
Check current scope/revision and each method-specific decision above. Deny missing evidence or consent; preserve accepted obligations and private boundaries. Test test_capacity_limits_and_sensitivities exercises the meaningful result/failure; model dialogue quality remains not run.
# Capabilities and handoff
quote.prepare, payroll.prepare, report.prepare. Callable synthetic adapters are in reference/services.py; host/provider capability remains unbound. Human decision owner follows role in work catalog.
# Versioning
Teach -> Refine -> Test -> Save exact-base proposals. 1.0.0 candidate was repaired before release; failed independent review remains pending recheck. No prior published release/real accepted terms replaced.

Complete executable synthetic input/output case: `examples/method-cases/finance-model.json` (kit-root path). The trace includes actual calculations/records, blocked branch, correction and named human handoff. This is offline evidence, not model dialogue or professional approval.

Asset check: bind the explicit opening asset basis, new capex, residual and useful life; cap each depreciation charge at remaining depreciable basis and reconcile monthly/annual net book values. Current example has3600 USD basis,36 months and zero residual, so no depreciation after month36.

## Purpose

- Cost constrained capacity and cash, not unbounded demand

## When to use

- Cost constrained capacity and cash, not unbounded demand

## Inputs

- scope
- source/terms revisions
- current authority

## Output

- reviewable draft and blockers

## Quality checks

- tests/test_repairs.py::test_capacity_limits_and_sensitivities
- Reviewed by: domain method steward unresolved

## Tools needed

- quote.prepare
- payroll.prepare
- report.prepare

## Limits

- Use only the capabilities the kit names for this skill: quote.prepare, payroll.prepare, report.prepare
