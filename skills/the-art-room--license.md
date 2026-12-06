---
name: license
version: 1.0.1
description: Prepare a precise artwork reproduction license
---

# Prepare a precise artwork reproduction license

## Purpose
Prepare a precise artwork reproduction license with accountable human service and a complete typed artifact.

## When to use
Trigger: Prepare a precise artwork reproduction license. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: rights administrator, artist and arts counsel.

## Inputs
Input contract: work/case-schemas/license.input.json. Output contract: work/case-schemas/license.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Identify artwork/image revision and actual copyright claimant/agent authority. Map existing exclusive rights and restrictions; title owner cannot license the artist’s copyright by possession alone.

2. Draft exact licensee, use, media, territory, term, quantities, credit, alterations, exclusivity, fee/minimum guarantee, reporting/audit and termination. AI training, merchandise and sublicensing remain reserved unless separately specified.

3. Artist reviews reproduction proof, cropping/color and credit; counsel resolves moral/contractual rights and territorial legal issues. Exact recipient and license revision must remain current at prepare and replay.

4. Prepare unsigned term sheet and earnings schedule. Signing, publication, royalty statement and settlement are distinct steps. Withdrawal stops new affected use while retaining lawful historical obligations.

## Complete synthetic worked case
Input values:

```json
{
  "artwork": "ART-01",
  "image_revision": 2,
  "licensee": "VENUE-1",
  "media": "web",
  "territory": "US",
  "term_months": 3,
  "copies": 1,
  "license_fee_usd": 600,
  "duna_rate": 0.15,
  "credit": "Ada Example, Tidal Fold, 2026",
  "grant_id": "GRANT-IMAGE-1",
  "grant_revision": 1,
  "edition": "original",
  "event": "SHOW-01",
  "term_start": "2026-11-08T00:00:00Z",
  "term_end": "2027-02-08T00:00:00Z",
  "use": "exhibition-publicity"
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "license_term_sheet": {
    "artwork": "ART-01",
    "image_revision": 2,
    "licensee": "VENUE-1",
    "use": "exhibition-publicity",
    "media": "web",
    "territory": "US",
    "term_months": 3,
    "copies": 1,
    "credit": "Ada Example, Tidal Fold, 2026",
    "reserved": [
      "merchandise",
      "AI training",
      "sublicensing",
      "unapproved alteration"
    ],
    "grant_id": "GRANT-IMAGE-1",
    "grant_revision": 1,
    "edition": "original",
    "event": "SHOW-01",
    "term_start": "2026-11-08T00:00:00Z",
    "term_end": "2027-02-08T00:00:00Z"
  },
  "gross_license_usd": 600,
  "artist_payable_usd": 510,
  "duna_fee_usd": 90,
  "signed": false
}
```

The accountable human performs the actual artistic/physical service; qualified independent rights administrator, artist and arts counsel reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:license, project:tidal, reviewer-rin and owner-sam; review must bind operation license, Domain Governance, artifact digest and evidence:synthetic:license.

## Limits
Changing territory to worldwide or media to print requires a new exact grant and artist approval; a source assertion of permission is not trusted consent. Correct by narrowing request or separately negotiating revised terms.

## Quality checks
Acceptance: Specific use and rights reserved; No automatic copyright transfer. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/license/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_license`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.
