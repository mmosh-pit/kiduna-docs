---
name: practice
version: 1.0.1
description: Prepare an artist practice and opportunity plan
---

# Prepare an artist practice and opportunity plan

## Purpose
Prepare an artist practice and opportunity plan with accountable human service and a complete typed artifact.

## When to use
Trigger: Prepare an artist practice and opportunity plan. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: artist and independent practice mentor.

## Inputs
Input contract: work/case-schemas/practice.input.json. Output contract: work/case-schemas/practice.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Ask the artist which materials, process, access needs, income goals and public exposure they choose to share. Keep studio address, private biography and rejected drafts out of public profiles.

2. Inventory finished works, time for new work, portfolio permissions and current representation restrictions. Separate creative development from promises of sales or juried selection.

3. Compare commission, exhibition, licensing, teaching and residency pathways by fit, actual application effort and cost. Reserve realistic making time; an agent cannot make, authenticate or price an artwork on the artist’s behalf.

4. Artist approves a finite four-week plan and specific portfolio selection. Mentor checks workload; paid services do not buy curatorial acceptance. Return a revised plan if costs or capacity fail.

## Complete synthetic worked case
Input values:

```json
{
  "artist": "artist-ada",
  "available_hours": 40,
  "making_hours": 24,
  "application_hours": 8,
  "documentation_hours": 4,
  "review_hours": 4,
  "public_portfolio": [
    "ART-01"
  ],
  "income_goal_usd": 1500
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "practice_plan": {
    "artist": "artist-ada",
    "weeks": 4,
    "making_hours": 24,
    "applications": [
      {
        "route": "funded commission",
        "hours": 8,
        "count": 1
      }
    ],
    "documentation_hours": 4,
    "mentor_review_hours": 4,
    "total_hours": 40,
    "portfolio": [
      "ART-01"
    ]
  },
  "income_goal_usd": 1500,
  "income_guaranteed": false,
  "public_profile_draft": "Ada develops material-led visual work and welcomes scoped commission conversations."
}
```

The accountable human performs the actual artistic/physical service; qualified independent artist and independent practice mentor reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:practice, project:tidal, reviewer-rin and owner-sam; review must bind operation practice, Domain Culture, artifact digest and evidence:synthetic:practice.

## Limits
With only 30 available hours, a 40-hour plan is rejected. Correct by reducing making to 18, application to 4 and review to 4 while keeping documentation 4; obtain artist agreement rather than assuming unpaid overtime.

## Quality checks
Acceptance: Artist-controlled public portfolio and realistic time; No sales or selection guarantee. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/practice/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_practice`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.
