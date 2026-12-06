---
name: funding-fair-price
description: Cost and fund services without unpaid safety labor; use for The Field Guide field-learning and evidence workflows.
---

## Purpose
Cost and fund services without unpaid safety labor. This method teaches preparation and review; host grants and professional judgment remain separate.

## When to use
Invoke when cost and fund services without unpaid safety labor is the requested finite result. Select this package rather than loading every method.

## Inputs
service mix, price drivers, available hours/gear, unrestricted/restricted ledgers. Also require authenticated principal, Activity/case revision, permission references, exact selected method version and stop conditions. Unknowns remain explicit.

## Steps
1. Count participant versus whole-session versus contract units explicitly. Include prep, travel, delivery, QA, repair, compute, cancellation and payment fees.

2. Use available qualified staff and gear as independent supply. Reject overbooked hours; price additional capacity before offering expansion.

3. Compare service contribution with regional/central fixed cost and funded public-access obligations; never treat nonprofit status or volunteering as margin.

4. Reconcile cash using collection delay, restricted grant balance, deposits, capex/depreciation and tax uncertainty. Opening funding remains proposed until received.

5. Run downside/base/upside and price/wage/cancellation sensitivities from one assumptions source; reserve funds for accepted compensation and refunds.

6. Present exact proposed USD accounting quote and separate funded USDC Activity terms; no token-sales financing. Stop expansion if unrestricted cash violates adopted reserve rules.

## Output
### Complete worked example

10 walk seats ×95 USD=950. Paid lead/assistant 12 hours×45=540; logistics 100; fee/compute 30.50 -> contribution 279.50 before fixed costs. At 8 seats revenue760, same paid staffing and base costs -> contribution95.20. Required accepted USDC offer remains null until funded treasury terms; no silent USD/USDC conversion.

Output envelope contains proposed/held/reviewed status, exact case/resource revision, artifact paths, evidence limits, accountable human and next permitted step. No mock result is field evidence.

## Quality checks
Check the actual output against each step, preserve provenance and accepted terms, and confirm independent domain review before delivery/publication. The paired offline test `test_fair_capacity` probes the named failure; model use quality is not established by it.

## Limits
Unknown wage/classification/tax, grant-restricted cash, insufficient available lead hours or no refund reserve: quote stays proposed and booking disabled.

## Capabilities and dependencies
Typed Tool `finance.quote` is mocked/offline; import is a method, not permission. Only assigned reviewed version may run, and actual external use requires separate account/grant/current consent. See manifest for executable dependency declaration. Scripts imported with Skills remain quarantined; kit reference code is reviewed authoring code, not imported user execution.

## Full input-to-handoff artifact
See [worked-case.json](worked-case.json) for actual input values, step decisions, complete output, handoff and failure/correction. These are authored synthetic examples; executable counterpart is in the named test.

## Executed typed artifacts
Read `runtime-cases.json` for this method’s complete synthetic inputs, actual dispatched typed outputs, exact-artifact review handoff and current-revision denial/correction. The original worked case above remains the full human procedure; these records expose its bounded callable preparation/claim contracts.

## Tools needed

- finance.quote
- activity.close
- artifact.review
- physical.attest
- work.prepare
