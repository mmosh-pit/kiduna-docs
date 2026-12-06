---
name: commission
version: 1.0.1
description: Cost and stage a new artwork commission
---

# Cost and stage a new artwork commission

## Purpose
Cost and stage a new artwork commission with accountable human service and a complete typed artifact.

## When to use
Trigger: Cost and stage a new artwork commission. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: artist, commissioning producer and client reviewer.

## Inputs
Input contract: work/case-schemas/commission.input.json. Output contract: work/case-schemas/commission.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Convert commissioner’s purpose into an artist-reviewed brief: site, dimensions/material constraints, creative freedom, accessibility, maintenance, deliverable and exclusions. Disclose selection conflicts and do not promise speculative unpaid proposals.

2. Budget artist creative fee separately from fabrication, materials, installation, transport, insurance, contingency and coordination. Define deposit, design approval, fabrication and acceptance milestones, kill fee and scope-change process.

3. Artist makes sketches/mockup and then actual work only after accepted contract, funding and site readiness. Client approval is exact brief revision, not a transferable permission for changed dimensions or location.

4. Producer reconciles milestone evidence; independent qualified reviewers check installation and condition separately. Final owner acceptance releases only a payment proposal; receipt and settlement are separately verified.

## Complete synthetic worked case
Input values:

```json
{
  "artwork": "ART-01",
  "brief_revision": 3,
  "artist_fee_usd": 4000,
  "materials_usd": 1800,
  "fabrication_usd": 1200,
  "installation_usd": 900,
  "transport_usd": 300,
  "insurance_usd": 200,
  "contingency_usd": 600,
  "coordination_usd": 1000,
  "milestone_percent": [
    30,
    30,
    30,
    10
  ]
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "budget_usd": 10000,
  "artist_fee_usd": 4000,
  "production_expenses_usd": 5000,
  "duna_coordination_usd": 1000,
  "milestones": [
    {
      "name": "signed funded brief",
      "usd": 3000
    },
    {
      "name": "design approval r3",
      "usd": 3000
    },
    {
      "name": "fabrication reviewed",
      "usd": 3000
    },
    {
      "name": "accepted installation and condition",
      "usd": 1000
    }
  ],
  "commission_state": "proposal",
  "payment_executed": false
}
```

The accountable human performs the actual artistic/physical service; qualified independent artist, commissioning producer and client reviewer reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:commission, project:tidal, reviewer-rin and owner-sam; review must bind operation commission, Domain Economics, artifact digest and evidence:synthetic:commission.

## Limits
Client changes wall/site after design approval: invalidate affected site/installation approvals, preserve already earned design fee, price a change order and obtain artist/client acceptance. A refused change uses agreed cancellation and return obligations.

## Quality checks
Acceptance: Budget sums and separate artist fee; Exact milestone/brief approval before actual making. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/commission/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_commission`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.
