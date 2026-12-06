---
name: source-material-procurement
description: Prepare public procurement and recovered-content response for an exact permitted Source Material case.
---
# Prepare public procurement and recovered-content response

## Purpose
Solicitation-specific compliance and price matrix; no submission. Use only for this reviewed operation, not to infer live authority, quality certification or new behavior.

## When to use
Use the declared exact operation when an authenticated case needs the stated output; do not perform live handling, certification or external effects.

## Inputs
```json
{
  "site_id": "site-1",
  "solicitation_id": "solicitation-1",
  "product": "recovered-paper",
  "units": 1000,
  "unit_cents": 250,
  "recovered_content_fraction": 0.8,
  "requested_minimum_fraction": 0.5
}
```

## Steps
Read actual solicitation, procuring entity, funding conditions, required product, deadline and amendment history. EPA CPG scope is not a universal preference or automatic eligibility; compare the applicable designated item and actual performance/competition conditions. Assemble manufacturer material-content evidence, price/delivery, testing, accessibility and representations. Do not invent certification or reuse a supplier directory listing as endorsement. Cost performance testing and alternatives; disclose conflicts. Procurement officer reviews exact response and any exceptions, then authorized bidder separately submits. Public contract award and acceptance remain actual buyer decisions.

## Output
Solicitation-specific compliance and price matrix; no submission. Accountable role: Procurement compliance officer. Actual synthetic body and complete failure/correction/review/handoff chain: examples/methods/procurement.json. No generic digest substitutes for the service result.

## Worked decision
1,000units×250cents=250,000cents proposed bid;80% claimed recovered content exceeds requested50% only if actual eligible evidence supports it. Missing evidence creates an exception, never a certified bid.

## Quality checks
solicitation-version-and-eligibility; product-performance-spec; recovered-content-evidence; conflict-and-award-authority. Requirements derive from reviewed method and applicable category, never caller evidence keys or an empty per-case array. Under holds prepare honest gaps where allowed; consequential effects stay gated. Test test_procurement plus alternate-input and scope controls.

## Tools needed
Capability sm.procurement; methods grant no tools. Dependencies: exact authenticated case and relevant evidence. Teach → Refine → Test → Save; retain original/manual changes, proposed revisions and exact published pins. Qualified operation report → independent exact review → separate owner closure; payment and impact remain distinct.

## Limits

- Use only the capabilities the kit allows: sm.procurement
