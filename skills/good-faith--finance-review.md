---
name: good-faith-finance-review
description: an offer, budget or restricted funding proposal is needed; prepare bounded proposed work using reviewed templates.
version: 1.0.0
---
# Finance Review

Trigger: an offer, budget or restricted funding proposal is needed. Nontrigger: unrequested contact, automatic enrollment, unknown executable behavior or professional certification.
Inputs: Explicit assumptions/quotes, productive capacity, funding restriction and actual party.
Outputs: the complete capacity-budget body and exact domain failure/handoff shown below, with no inferred authority.

Procedure: Compute volume × price, direct human review/AI/tool cost, staffed capacity and central/shared-service allocations. Reconcile monthly/yearly P&L and cash, depreciation/capex/receivables/restricted funds. Stress churn, labor, price and staffing. Separate USD accounts, USDC compensated work and KI compute. Produce exact funded offer only under actual approval; no investor token sales or subsidizing deficits from restricted aid.

Preconditions: current principal/representation, exact catalog pins, purpose-limited evidence and actual resource/qualification review for affected operations. Missing production grants still permits public explanation/local authoring.
Allowed capabilities: finance.prepare, report.prepare. Each is a typed offline capability with production binding absent; the method grants no access.
Reviewer: activity-specific qualified independent role in work/activities.json. Return material exceptions with owner and acceptance criterion.

## Purpose
Produce the concrete capacity-budget result below while preserving Good Faith autonomy, actual scope and professional boundaries.

## When to use
Use the trigger and nontrigger above. This case is synthetic; it does not appoint operators or activate services.

## Inputs
The complete input and resulting artifacts are in [worked-case.json](worked-case.json).

[Current exact case and modeled output appear in the current capacity contract below.]

## Steps
1. Read canonical assumptions, not duplicated prose constants; calculate all services, skilled hours, restricted funds and cash from the same model.
2. Compare independent available delivery/reviewer/room capacity, cash reserve and authorized expansion ceiling before accepting demand; do not solve overload by silently adding FTE.
3. Reconcile service/Alliance/central internal allocations and eliminate transfers, then P&L/cash with collections/capex/tax stress.
4. Prepare hypothetical budget and precise resource gaps; actual funded lawful USDC work offer needs independent approval and actual signers.

## Output
[Current exact case and modeled output appear in the current capacity contract below.]

## Human review and return handoff
Finance steward, staffing owner and qualified independent reviewer validate actual quotes/funding before any price/offer.

## Failure, correction and recovered result
Failure input: 60 administration packages requested with only 1 FTE and 10 review hours.
Expected hold: demand 120 delivery/30 review hours overloads available 100/10; hold excess.
Correction: authorized priced expansion adds one FTE and 20 review hours if cash budget/approvals permit, otherwise waitlist.
Recovered output: "at most 60 served only after both capacities and cash pass; no unfunded hiring".

## Quality checks
Match the exact input/output body and digest, mandatory domain lines, scope/revision and required qualification. Do not confuse local artifact construction with actual delivery, adoption or settlement. Tests: `test_repaired.test_method_finance_review` validates the computed outputs and failure/correction. Language quality/model evaluation remains not run.

## Current capacity contract and resulting modeled output
The supplied available_delivery_fte, available_review_hours, paid_expansion_permitted and opening_cash_usd are passed as validated canonical model overrides. assumption_source must be exactly duna/financial-assumptions.json. Output names use the modeled month, never a misleading month-one label for later periods. Zero supply produces zero served package revenue and explicit unserved/deficits. Restored supply and actual hypothetically authorized funded expansion must pass both human capacities and the cash/ceiling checks; no source field grants real hiring authority.

```json
{
  "scenario": "base",
  "month_count": 1,
  "available_delivery_fte": 1,
  "available_review_hours": 10,
  "assumption_source": "duna/financial-assumptions.json",
  "paid_expansion_permitted": false,
  "opening_cash_usd": 90000
}
```

```json
{
  "kind": "capacity-budget",
  "scenario": "base",
  "modeled_month": 1,
  "uncommitted_opening_cash_usd": 90000,
  "admin_revenue_usd": 1800,
  "served_packages": 6,
  "unserved_packages": 0,
  "delivery_deficit_hours": 0,
  "review_deficit_hours": 0,
  "available_delivery_fte": 1,
  "available_review_hours": 10,
  "closing_cash_usd": 75645.15,
  "modeled_hires": 0,
  "expansion_gate": "eligible-for-human-review",
  "currency": "USD",
  "offer_approved": false,
  "compensation_terms": "actual funded USDC separately",
  "ki": "compute-only"
}
```

## Tools needed

- finance.prepare
- report.prepare

## Limits

- Use only the capabilities the kit names for this skill: finance.prepare, report.prepare
