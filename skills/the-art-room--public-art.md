---
name: public-art
version: 1.0.1
description: Develop a community-shaped public art brief
---

# Develop a community-shaped public art brief

## Purpose
Develop a community-shaped public art brief with accountable human service and a complete typed artifact.

## When to use
Trigger: Develop a community-shaped public art brief. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: public-art producer, artist, community liaison and qualified site professionals.

## Inputs
Input contract: work/case-schemas/public-art.input.json. Output contract: work/case-schemas/public-art.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Clarify commissioner/procurement authority, community process, site owner and future maintenance custodian. Pay artists for scoped design development; document who can decide and who is consulted.

2. Community members describe use, history, accessibility and disagreements without a popularity poll replacing artistic or safety review. Record voluntary input and consent to quotations separately.

3. Artist develops proposal; qualified site professionals assess structure, materials, utilities, permits and installation/removal constraints. Counsel resolves artist moral/contractual rights and later relocation or deaccession; no blanket removal consent.

4. Prepare funded maintenance, inspections, damage reporting and deinstallation plan. Commissioner and artist approve exact brief/design; separate qualified human inspections and public opening.

## Complete synthetic worked case
Input values:

```json
{
  "site": "SITE-1",
  "brief_revision": 3,
  "community_sessions": 2,
  "artist_design_fee_usd": 1500,
  "maintenance_years": 5,
  "annual_maintenance_usd": 400,
  "public_summary": "Community participants requested shade, seating access and a work that acknowledges the river without obstructing the path."
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "public_art_brief": {
    "site": "SITE-1",
    "revision": 3,
    "consultation_plan": "Two accessible voluntary sessions; publish only approved aggregate themes",
    "design_fee_usd": 1500,
    "maintenance_reserve_usd": 2000,
    "theme_draft": "River memory with clear accessible circulation",
    "removal": "artist/owner/counsel-approved procedure required"
  },
  "procurement_award": false,
  "engineering_approval": false
}
```

The accountable human performs the actual artistic/physical service; qualified independent public-art producer, artist, community liaison and qualified site professionals reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:public-art, project:tidal, reviewer-rin and owner-sam; review must bind operation public-art, Domain Governance, artifact digest and evidence:synthetic:public-art.

## Limits
Community objection or cultural-authority dispute pauses affected interpretation and escalation; it is not resolved by agent majority scoring. Revised site or removal terms need artist and qualified legal review.

## Quality checks
Acceptance: Community input and artistic agency distinct; Funded maintenance and qualified site authority. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/public-art/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_public_art`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.
