---
name: rights
version: 1.0.1
description: Resolve artwork identity, title, custody and use permission
---

# Resolve artwork identity, title, custody and use permission

## Purpose
Resolve artwork identity, title, custody and use permission with accountable human service and a complete typed artifact.

## When to use
Trigger: Resolve artwork identity, title, custody and use permission. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: registrar and qualified arts counsel.

## Inputs
Input contract: work/case-schemas/rights.input.json. Output contract: work/case-schemas/rights.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Assign an object ID and separately record maker attribution, edition, medium, dimensions, image revision and evidence chain. Describe provenance gaps; do not transform a supplied attribution into authentication.

2. Read distinct title claimant, current custodian and copyright claimant records. A bill of sale, possession or photograph does not by itself license reproduction. Check conflicts, stolen/contested status, cultural protocols and restricted materials in trusted current records.

3. Match the exact requested operation, artwork/image revision, project, recipient/licensee, media, territory and term to current documented artist/rightsholder consent and contract. Human counsel resolves exceptions, moral rights and jurisdiction-specific resale rights; no blanket waiver is inferred.

4. Return an eligible or held use assessment with missing evidence. Registrar and independent counsel review actual instruments; signing, custody movement and title transfer are separate actions.

## Complete synthetic worked case
Input values:

```json
{
  "artwork": "ART-01",
  "image_revision": 2,
  "use": "exhibition-publicity",
  "media": "web",
  "territory": "US",
  "licensee": "VENUE-1",
  "term_end": "2027-02-08T00:00:00Z",
  "title_claimant": "artist-ada",
  "custodian": "studio-ada",
  "copyright_claimant": "artist-ada",
  "grant_id": "GRANT-IMAGE-1",
  "grant_revision": 1,
  "edition": "original",
  "event": "SHOW-01",
  "copies": 1,
  "credit": "Ada Example, Tidal Fold, 2026",
  "term_start": "2026-11-08T00:00:00Z"
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "rights_assessment": {
    "artwork": "ART-01",
    "title": "claimed by artist-ada; documentary review required",
    "custody": "studio-ada; no movement recorded",
    "copyright": "artist-ada; separate from title",
    "permitted_use": "exhibition-publicity",
    "media": "web",
    "territory": "US",
    "licensee": "VENUE-1",
    "image_revision": 2,
    "grant_id": "GRANT-IMAGE-1",
    "grant_revision": 1,
    "edition": "original",
    "event": "SHOW-01",
    "copies": 1,
    "credit": "Ada Example, Tidal Fold, 2026",
    "term_start": "2026-11-08T00:00:00Z",
    "term_end": "2027-02-08T00:00:00Z"
  },
  "gate": "review-ready",
  "authentication": "not-performed",
  "license_executed": false,
  "gaps": []
}
```

The accountable human performs the actual artistic/physical service; qualified independent registrar and qualified arts counsel reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:rights, project:tidal, reviewer-rin and owner-sam; review must bind operation rights, Domain Governance, artifact digest and evidence:synthetic:rights.

## Limits
A collector claims title while the artist denies sale: place current title hold and stop sale/loan preparation. Revised web permission never permits merchandise or AI training. Correct only using resolved claim and a new exact consent revision.

## Quality checks
Acceptance: All four rights/custody concepts separate; Exact current asset, recipient, media, territory and consent. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/rights/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_rights`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.
