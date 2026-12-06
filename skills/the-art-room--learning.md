---
name: learning
version: 1.0.1
description: Correct arts knowledge and preserve accepted terms
---

# Correct arts knowledge and preserve accepted terms

## Purpose
Correct arts knowledge and preserve accepted terms with accountable human service and a complete typed artifact.

## When to use
Trigger: Correct arts knowledge and preserve accepted terms. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: knowledge steward and independent domain reviewer.

## Inputs
Input contract: work/case-schemas/learning.input.json. Output contract: work/case-schemas/learning.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Compare source baseline, manual edits and incoming correction; retain originals and provenance. Do not ingest private condition/security/contact material into public Wisdom.

2. Identify affected claims/chunks, methods, consents, cases and cached answers. Tombstone withdrawn current content and invalidate derived outputs; protected legal-hold audit copies remain restricted.

3. Resolve conflicts with qualified reviewer and test changed behavior before publishing an immutable method/component version. Model/live evaluation remains unrun unless actually executed.

4. Rebind future work explicitly while preserving accepted loan/fee/commission terms. Restore may restore content history only after current authorization; it cannot resurrect tombstoned or revoked access.

## Complete synthetic worked case
Input values:

```json
{
  "baseline": "Publicity permission applies to web only.",
  "manual": "Publicity permission applies to web only; artist credit required.",
  "incoming": "Publicity permission withdrawn for this image revision."
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "merge_status": "conflict",
  "preserved_manual": "Publicity permission applies to web only; artist credit required.",
  "proposed_resolution": "Withdraw current image publicity; retain credit requirement for lawful historical records.",
  "tombstone_current_image": true,
  "accepted_terms_changed": false,
  "review_required": true,
  "prerequisite_gaps": []
}
```

The accountable human performs the actual artistic/physical service; qualified independent knowledge steward and independent domain reviewer reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:learning, project:tidal, reviewer-rin and owner-sam; review must bind operation learning, Domain Technology, artifact digest and evidence:synthetic:learning.

## Limits
Restored old index still contains withdrawn image text: deny retrieval and grounded answers using current canonical tombstone. Only new separately reviewed permission can authorize a new revision; rollback is not consent.

## Quality checks
Acceptance: Three-way preservation and current deletion; No rights restoration by rollback. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/learning/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_learning`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.
