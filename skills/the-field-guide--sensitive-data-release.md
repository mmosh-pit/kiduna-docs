---
name: sensitive-data-release
description: Release licensed ecological records without location leakage; use for The Field Guide field-learning and evidence workflows.
---

## Purpose
Release licensed ecological records without location leakage. This method teaches preparation and review; host grants and professional judgment remain separate.

## When to use
Invoke when release licensed ecological records without location leakage is the requested finite result. Select this package rather than loading every method.

## Inputs
exact record revision, rights ledger, audience/purpose, sensitivity classification. Also require authenticated principal, Activity/case revision, permission references, exact selected method version and stop conditions. Unknowns remain explicit.

## Steps
1. Locate record owner and separately license holder for photo, sound and data; bind approval to exact revision/resource and intended use, not an unrelated title.

2. Check active permission scope, commercial restrictions, attribution, territory and expiry at preparation and again at effect time.

3. Review ecological sensitivity and person privacy independently. For sensitive taxa suppress exact coordinates, route/landmark hints, EXIF and person names even if an open-data license exists.

4. Generate a separate minimized shared view and hash it; retain original in restricted store. Do not put raw coordinates into vector text or graph labels.

5. Have authorized data steward inspect the actual output and confirm exact target/audience; publish only through reviewed adapter with receipt.

6. On revocation tombstone canonical permission and projected view, deny stale retrieval immediately and queue downstream removal requests; preserve nonprivate audit and acknowledge irretrievable prior copies.

## Output
### Complete worked example

Observation O-9 rev2 at synthetic coordinates has CC-BY data and separately licensed photo. Approval A-4 names O-9 rev2, school-report audience, research purpose. Output shared O-9-v2: taxon=genus, date=month, region=catchment only, attribution=observer pseudonym; coordinates/EXIF/route omitted. Approval naming O-8 rev2 fails exact-resource check; revoked A-4 denies future export.

Output envelope contains proposed/held/reviewed status, exact case/resource revision, artifact paths, evidence limits, accountable human and next permitted step. No mock result is field evidence.

## Quality checks
Check the actual output against each step, preserve provenance and accepted terms, and confirm independent domain review before delivery/publication. The paired offline test `test_exact_resource_rights` probes the named failure; model use quality is not established by it.

## Limits
No rights holder, unrelated approval, CC-BY-NC commercial use, changed revision, contradictory location policy or absent data steward: do not publish; propose anonymous aggregate or seek exact license.

## Capabilities and dependencies
Typed Tool `data.release` is mocked/offline; import is a method, not permission. Only assigned reviewed version may run, and actual external use requires separate account/grant/current consent. See manifest for executable dependency declaration. Scripts imported with Skills remain quarantined; kit reference code is reviewed authoring code, not imported user execution.

## Full input-to-handoff artifact
See [worked-case.json](worked-case.json) for actual input values, step decisions, complete output, handoff and failure/correction. These are authored synthetic examples; executable counterpart is in the named test.

## Executed typed artifacts
Read `runtime-cases.json` for this method’s complete synthetic inputs, actual dispatched typed outputs, exact-artifact review handoff and current-revision denial/correction. The original worked case above remains the full human procedure; these records expose its bounded callable preparation/claim contracts.

## Tools needed

- data.release
- activity.close
- artifact.review
- data.withdraw
- work.prepare
