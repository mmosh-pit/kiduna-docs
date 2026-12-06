---
name: grant
version: 1.0.1
description: Cost a restricted access grant and subsidy
---

# Cost a restricted access grant and subsidy

## Purpose
Cost a restricted access grant and subsidy with accountable human service and a complete typed artifact.

## When to use
Trigger: Cost a restricted access grant and subsidy. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: grant manager and independent treasurer.

## Inputs
Input contract: work/case-schemas/grant.input.json. Output contract: work/case-schemas/grant.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Read exact funder eligibility, deadline, allowable costs, match, indirect-cost rule, reporting and rights conditions. Proposed DUNA identity cannot claim exemption, deductibility or guaranteed eligibility.

2. Cost artist stipends, venue/access, educator/materials and administration against finite capacity. Separate requested grant, award, cash receipt, restricted liability and permitted release.

3. Prepare truthful narrative, outputs, evidence plan and conflict disclosures. Independent reviewer checks source claims and budget; actual submission and award acceptance remain separate authorized acts.

4. Reconcile restricted expenditure by project and return unspent amounts under actual agreement. Subsidies are approved beneficiary access, not investor distributions or untracked general revenue.

## Complete synthetic worked case
Input values:

```json
{
  "artist_stipends_usd": 2000,
  "access_venue_usd": 1000,
  "education_usd": 1200,
  "materials_usd": 300,
  "indirect_rate": 0.1,
  "requested_usd": 4950
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "grant_budget": {
    "direct_usd": 4500,
    "indirect_usd": 450,
    "request_usd": 4950,
    "purpose": "Fund two artist stipends and accessible community exhibition/workshop delivery",
    "outputs": [
      "two funded artist scopes",
      "one accessible program",
      "restricted expenditure reconciliation"
    ]
  },
  "application_submitted": false,
  "award_received": false
}
```

The accountable human performs the actual artistic/physical service; qualified independent grant manager and independent treasurer reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:grant, project:tidal, reviewer-rin and owner-sam; review must bind operation grant, Domain Economics, artifact digest and evidence:synthetic:grant.

## Limits
Funder excludes indirect cost: revise request to4500 or identify permitted separate funding; do not reclassify administration as materials. Changed agreement revision invalidates cached budget and eligibility review.

## Quality checks
Acceptance: Exact funder restrictions and arithmetic; No award or tax eligibility invented. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/grant/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_grant`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.
