---
name: object-permanence-catalog
description: Institutional inventory and digitization for an exactly scoped Object Permanence case.
version: 1.0.1
---

# Institutional inventory and digitization

## Purpose
Institutional inventory and digitization produces its specific scoped service result and an attributable report/handoff, with human professional judgment and current permission retained.


## When to use
Use when: a person requests this specific output: Reconciled object catalog and licensed access projection. Do not use as a blanket clearance for another service, purpose or object. Output is the domain result described here and its review/handoff; not an automatic payment, policy adoption or world outcome.

## Inputs
Inputs: current case/object identity, purpose, revision, permitted evidence/audience, accountable owner, relevant expertise and exact terms. The typed offline input is input.synthetic.json. Live work additionally needs actual grants/consent, qualified humans and funded resources; source assertions are never authority.

## Steps
Procedure:
1. Agree institution scope, identifier namespace, fields, controlled vocabulary, rights, retention and acceptance sample before scanning.
2. Reconcile physical inventory against accession/lending records; duplicate candidates are a review queue, never automatic merges.
3. Capture component count, dimensions/units, condition/custody and permitted images with color/scale metadata.
4. Preserve originals and checksums; OCR/transcriptions are machine drafts until reviewed.
5. Restrict sacred/sensitive/owner/location data.
6. Catalog exports include field provenance and uncertainty; public view is a separately approved projection under exact asset/revision license.
7. Test import/export roundtrip and count reconciliation.
8. Contract milestones depend on reviewed records, not raw scanned pages.

## Output
Output format: Reconciled object catalog and licensed access projection. Include case/object ID and revision; actual observations versus assertions; evidence locators/hash; decision/limits; outstanding blockers; accountable human and independent independent collections reviewer; next owner acknowledgement. Callable Tool catalog.validate returns its specific typed calculation/draft/decision support, while actual physical/expert work follows this procedure with attributable human evidence. Human.observe records the exact inspection/review result and cannot substitute for performing it.

Worked case — synthetic, no actual person/object/service:
Institutional collection IC11 expects 20 object records. The first export has 19 unique identifiers and two rows claiming accession A17. catalog.validate identifies duplicate A17 and missing A18; no 20-record milestone can be accepted. The registrar compares the physical box list and finds that the two A17 images are front and back of one object. A18 is on a documented loan with a restricted location. Export v 2 has 20 object rows, A18 marked on loan without an image, and 30 image files, only 18 of which have exact public licenses. Review corrects an OCR year from 1978 to 1918 and checks identifiers plus five transcriptions. The institutional owner accepts the specified milestone; sensitive location data remains private.

Machine example: input.synthetic.json and output.synthetic.json contain actual values. tests/test_reference.py names test_tool_catalog_validate; adapter output is checked against its own schema and domain assertions. At least one incorrect/rejected state is shown above with correction and human handoff, rather than treating happy-path Tool output as service completion.

## Quality checks
Failure/recovery: retain original evidence/accepted terms; block only affected step. Missing/uncertain evidence is not false certainty. Never manufacture a signature, credential, adopted rule, funded balance or contact permission. Domain-specific failure above must be corrected by the named competent owner/reviewer before any changed scope is accepted.

Teach–Refine–Test–Save: propose edits against exact manifest/source hashes; compare current manual edits with imported baseline/incoming source; run this package's semantic and adverse cases; independent method reviewer approves a new immutable revision; assign only explicitly reviewed pins. Rollback affects future use and cannot revive revoked consent/private content or reverse prior physical effects.


## Tools needed
Capability references: catalog.validate, human.observe, report.review, report.close. These are reviewed mock/host contracts, not grants. Actual Tool/account/resource access, qualified domain review and accepted terms remain independent. Package manifest and input/output/accepted-report.synthetic.json preserve exact versioned examples. Imported executable material stays quarantined.

## Limits

- Use only the capabilities the kit names for this skill: catalog.validate, human.observe, report.review, report.close
