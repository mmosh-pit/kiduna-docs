---
name: installation
version: 1.0.1
description: Prepare a venue installation and opening gate
---

# Prepare a venue installation and opening gate

## Purpose
Prepare a venue installation and opening gate with accountable human service and a complete typed artifact.

## When to use
Trigger: Prepare a venue installation and opening gate. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: qualified installer, venue safety lead and registrar.

## Inputs
Input contract: work/case-schemas/installation.input.json. Output contract: work/case-schemas/installation.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Inspect actual approved venue layout, access, object loads, mounting design, electrical/fire/circulation constraints and lender environmental conditions. Structural/electrical decisions belong to qualified local professionals.

2. Bind installation plan to artwork, venue, wall/anchor design revision and exact installation team. Reserve crew time and equipment; venue permission is not engineering signoff.

3. Human crew installs according to approved design, records deviations and as-installed condition. Venue safety lead checks egress/access and competent installer verifies mounting; curator checks labels and artist-approved interpretation.

4. Collect separate qualified signoffs before opening. A failed inspection blocks affected opening and triggers repair/reinspection; scheduled publicity or a sold ticket cannot override it.

## Complete synthetic worked case
Input values:

```json
{
  "artwork": "ART-01",
  "venue": "VENUE-1",
  "design_revision": 4,
  "crew_hours": 12,
  "available_crew_hours": 16,
  "mounting_review": "pending",
  "venue_access_review": "pending",
  "label": "Tidal Fold \u2014 Ada Example, 2026. Mixed media; artist-approved draft."
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "installation_packet": {
    "artwork": "ART-01",
    "venue": "VENUE-1",
    "design_revision": 4,
    "crew_hours": 12,
    "label_draft": "Tidal Fold \u2014 Ada Example, 2026. Mixed media; artist-approved draft.",
    "required_signoffs": [
      "qualified mounting inspection r4",
      "venue access/egress inspection",
      "registrar as-installed condition"
    ]
  },
  "opening_gate": "hold-inspections",
  "installed": false
}
```

The accountable human performs the actual artistic/physical service; qualified independent qualified installer, venue safety lead and registrar reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:installation, project:tidal, reviewer-rin and owner-sam; review must bind operation installation, Domain Care, artifact digest and evidence:synthetic:installation.

## Limits
A revised wall/anchor design voids old mounting signoff. Move the opening date or close affected area while a qualified installer repairs and independent reviewer reinspects exact r5; never accept an unrelated building certificate.

## Quality checks
Acceptance: Exact venue/design and qualified inspections; Opening separate from installation plan. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/installation/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_installation`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.
