---
name: exhibition
version: 1.0.1
description: Produce a finite exhibition and deinstallation plan
---

# Produce a finite exhibition and deinstallation plan

## Purpose
Produce a finite exhibition and deinstallation plan with accountable human service and a complete typed artifact.

## When to use
Trigger: Produce a finite exhibition and deinstallation plan. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: exhibition producer, curator and registrar.

## Inputs
Input contract: work/case-schemas/exhibition.input.json. Output contract: work/case-schemas/exhibition.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Assemble loan/consignment list, artist fees, venue dates, access interpretation, condition/insurance and approved publicity permissions. Match staffing and safe visitor capacity to the actual venue.

2. Human curator designs coherent presentation with artists; registrar schedules inbound condition, installation inspections, daily checks and complaint route. Public labels use reviewed copy only.

3. Front-of-house staff welcome visitors, offer accessible alternatives and record aggregate voluntary attendance without inferring sensitive traits. Report incidents privately and stop unsafe access.

4. At closure qualified crew deinstalls under approved handling plan, registrar compares condition and lender receives return. Reconcile artist pay, damage claims, loans and permitted outcome records before project closure.

## Complete synthetic worked case
Input values:

```json
{
  "show": "SHOW-01",
  "artworks": [
    "ART-01",
    "ART-02"
  ],
  "days": 10,
  "safe_daily_capacity": 60,
  "planned_visits": 400,
  "artist_fees_usd": 1200,
  "venue_usd": 1000,
  "staff_usd": 1600,
  "access_usd": 400,
  "logistics_usd": 600
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "show_plan": {
    "id": "SHOW-01",
    "works": [
      "ART-01",
      "ART-02"
    ],
    "days": 10,
    "capacity_visits": 600,
    "target_visits": 400,
    "program": "Artist-led interpretation with seated and large-print alternatives; participation optional",
    "return_checklist": [
      "deinstallation approval",
      "outgoing condition comparison",
      "lender receipt",
      "loan closure"
    ]
  },
  "delivery_budget_usd": 4800,
  "audience_observed": null,
  "show_opened": false
}
```

The accountable human performs the actual artistic/physical service; qualified independent exhibition producer, curator and registrar reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:exhibition, project:tidal, reviewer-rin and owner-sam; review must bind operation exhibition, Domain Culture, artifact digest and evidence:synthetic:exhibition.

## Limits
Condition discrepancy at deinstallation holds loan closure and new circulation; notify authorized lender/insurer via a separate approved contact step, obtain conservator assessment and agree return/treatment without admitting unsupported causation.

## Quality checks
Acceptance: Funded artist fees/access/physical return; Attendance target not observed impact. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/exhibition/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_exhibition`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.
