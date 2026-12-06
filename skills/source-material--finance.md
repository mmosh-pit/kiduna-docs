---
name: source-material-finance
description: Regenerate constrained financial scenarios for an exact permitted Source Material case.
---
# Regenerate constrained financial scenarios

## Purpose
24-month and five-year scenario projections with capacity/cash gap. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "scenario": "base",
  "capacity_multiplier": 1.0,
  "collection_lag_months": 1,
  "compute_multiplier": 1.0,
  "transport_multiplier": 1.0,
  "rejection_multiplier": 1.0,
  "paid_expansion_hours": 0.0
}
```

## Steps
Read one canonical input and preserve its digest. Model brokerage gross material value separately from agency fee revenue, net service fees, membership and earned restricted grants; future principal material sales need separate gross revenue/COGS/title funding. Cap actual delivery by paid qualified labor and machine capacity; paid expansion always incurs its purchased cost. Calculate inspection, rejection, collection, transport, labor, insurance, compute and premises costs. Roll receivables, payables, restricted liabilities, capex and per-vintage depreciation; annual flows sum while year-end stocks use December. Consolidate central/Alliance accounts by eliminating internal service fees. Test downside/base/upside and cash gaps, not a promised funding line. Independent controller signs reconciliations; owner selects a funded budget separately.

## Output
24-month and five-year scenario projections with capacity/cash gap. Accountable role: Finance controller. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/finance.json. No generic digest substitutes for the service result.

## Worked decision
At100MUSD gross material value and5% fee brokerage revenue is5M, not8M. An8M total would need separately earned3M from disclosed other streams; the canonical model does not assume that target. Zero capacity must reduce delivery revenue; paid unused expansion still costs money.

## Quality checks
canonical-assumptions; capacity-and-expansion-cost; cash-and-restriction-reconciliation. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_finance plus alternate-input and scope controls.

## Tools needed
Capability sm.finance; methods grant no tools. Dependencies: bids, facilities, grants. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Bounded machine availability
capacity_multiplier scales purchased coordination and facility labor from0to10; it scales installed-machine utilization only up to1.0. The canonical installed monthly availability ceilings by operating year are0,0,80,120,160hours after maintenance, shared scheduling and operating-window limits. More paid labor cannot invent machinery. These are proposed scenario constraints, not verified plant records. Optional paid_machine_hours purchases0to160additional external machine hours per month at7,500USD cents/hour, charged in direct cost and cash outflow even when unused. This separately modeled toll-processor availability includes equipment/space/maintenance; qualified operator labor, transport and variable costs remain separate. Actual commissioning/availability or a funded provider contract is required before live work. Availability above160external hours is unsupported and rejected. Idle installed capacity creates no fabricated capex; future owned asset vintages retain bounded depreciation. Processing plus principal material throughput cannot exceed total supported machine-hours times2tonnes/hour or the separately paid labor limit.

## Limits

- Use only the capabilities the kit allows: sm.finance
