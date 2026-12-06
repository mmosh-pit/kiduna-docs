---
name: residency
version: 1.0.1
description: Plan a paid residency or cross-place exchange
---

# Plan a paid residency or cross-place exchange

## Purpose
Plan a paid residency or cross-place exchange with accountable human service and a complete typed artifact.

## When to use
Trigger: Plan a paid residency or cross-place exchange. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: residency host, artist and safeguarding/access lead.

## Inputs
Input contract: work/case-schemas/residency.input.json. Output contract: work/case-schemas/residency.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Define artistic purpose, selection, studio/housing access, stipend, materials, travel, visa/work status, insurance and accessibility. Host owns real facility readiness; no promised immigration outcome.

2. Artist and host agree deliverables proportionate to funded time, ownership/credit, voluntary public event and cancellation. Residency is not unpaid production labor disguised as opportunity.

3. Human host orients artist to equipment, local context, emergency support and quiet/work access. Specialist induction is required before hazardous tools/materials.

4. Close with artist-controlled reflection, actual payment reconciliation, condition return and private grievance route. An exchange between Alliances does not transfer immigration, insurance or data permission.

## Complete synthetic worked case
Input values:

```json
{
  "residency": "RES-01",
  "weeks": 4,
  "stipend_week_usd": 400,
  "materials_usd": 500,
  "travel_usd": 300,
  "housing_week_usd": 250,
  "studio_hours_week": 20,
  "available_studio_hours": 80
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "residency_offer": {
    "weeks": 4,
    "stipend_usd": 1600,
    "materials_usd": 500,
    "travel_usd": 300,
    "housing_usd": 1000,
    "studio_hours": 80,
    "public_event": "optional artist conversation; separate documentation consent",
    "rights": "artist retains work and IP unless separate exact agreement"
  },
  "total_budget_usd": 3400,
  "accepted": false
}
```

The accountable human performs the actual artistic/physical service; qualified independent residency host, artist and safeguarding/access lead reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:residency, project:tidal, reviewer-rin and owner-sam; review must bind operation residency, Domain Culture, artifact digest and evidence:synthetic:residency.

## Limits
Host loses accessible accommodation: pause acceptance, offer artist-approved equivalent or cancellation with agreed costs. Do not reduce stipend to cover a host failure or pressure a public performance.

## Quality checks
Acceptance: Paid capacity and host obligations; Artist rights and optional participation. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/residency/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_residency`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.
