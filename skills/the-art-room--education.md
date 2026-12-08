---
name: education
version: 1.0.1
description: Prepare an accessible art workshop with safeguarding
---

# Prepare an accessible art workshop with safeguarding

## Purpose
Prepare an accessible art workshop with safeguarding with accountable human service and a complete typed artifact.

## When to use
Trigger: Prepare an accessible art workshop with safeguarding. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: qualified educator and safeguarding lead.

## Inputs
Input contract: work/case-schemas/education.input.json. Output contract: work/case-schemas/education.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Set a finite learning goal, age-appropriate materials, educator competence, venue capacity, accessibility and supervision. For minors resolve guardian consent, authorized collection, safeguarding reporting and screening requirements with local qualified owner.

2. Separate attendance, emergency contact, photographs/publicity and artwork reproduction permissions. Declining photos does not exclude a learner from the workshop.

3. Human educator demonstrates safe technique and supervises making with approved materials/equipment. Offer nonparticipating observation and accessible alternatives; no forced proof of enjoyment.

4. Record attendance in protected store, aggregate output only and incident escalation. Reconcile educator fee/materials and feedback; learning completion is not a professional certificate.

## Complete synthetic worked case
Input values:

```json
{
  "workshop": "WS-01",
  "seats": 12,
  "venue_capacity": 15,
  "educator_capacity": 12,
  "ticket_usd": 25,
  "educator_fee_usd": 180,
  "materials_per_person_usd": 4,
  "access_cost_usd": 40,
  "photo_opt_ins": 5
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "workshop_plan": {
    "capacity": 12,
    "goal": "Explore paper collage composition with a seated tactile option",
    "schedule": [
      "10-minute welcome and demonstration",
      "40-minute supported making",
      "10-minute optional reflection"
    ],
    "photo_rule": "Only 5 separately consented participants may be documented; no names in public gallery"
  },
  "gross_ticket_usd": 300,
  "delivery_cost_usd": 268,
  "contribution_usd": 32,
  "attendance_observed": null
}
```

The accountable human performs the actual artistic/physical service; qualified independent qualified educator and safeguarding lead reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:education, project:tidal, reviewer-rin and owner-sam; review must bind operation education, Domain Care, artifact digest and evidence:synthetic:education.

## Limits
With thirteen learners and educator capacity twelve, deny expansion until approved staffing/resources. A guardian attendance consent does not permit publicity; revoked photo consent removes images from all current projections.

## Quality checks
Acceptance: Human supervision and exact consent separation; Finite accessible learning experience. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/education/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_education`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.
