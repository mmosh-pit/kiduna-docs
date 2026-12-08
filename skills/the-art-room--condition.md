---
name: condition
version: 1.0.1
description: Document condition before an artwork moves
---

# Document condition before an artwork moves

## Purpose
Document condition before an artwork moves with accountable human service and a complete typed artifact.

## When to use
Trigger: Document condition before an artwork moves. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: trained registrar and conservator when needed.

## Inputs
Input contract: work/case-schemas/condition.input.json. Output contract: work/case-schemas/condition.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Qualified human identifies the exact artwork and orientation, medium, dimensions, handling restrictions and inspection location/time. Inspect under appropriate conditions without invasive treatment.

2. Record existing marks, cracks, unstable parts and hazards with mapped views and permissioned photographs. Distinguish observed change, reported history and uncertainty; an image hash only identifies evidence.

3. Compare previous signed report revision and note additions without overwriting it. A fragile or hazardous object is held for conservator assessment and a handling plan; no automated safe-to-handle certification.

4. Independent qualified reviewer signs the exact report and evidence references. Custody handoff requires both sending and receiving records and exact loan terms; condition review is not closure.

## Complete synthetic worked case
Input values:

```json
{
  "artwork": "ART-01",
  "report_revision": 2,
  "baseline_report": "COND-1",
  "observations": [
    {
      "location": "lower-left frame",
      "finding": "2 mm abrasion",
      "status": "existing"
    },
    {
      "location": "upper-right paint",
      "finding": "lifting edge",
      "status": "new"
    }
  ],
  "images": [
    "IMG-2-front",
    "IMG-2-detail"
  ],
  "observer": "registrar-lin"
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "condition_report": {
    "artwork": "ART-01",
    "revision": 2,
    "baseline": "COND-1",
    "existing": [
      "lower-left frame: 2 mm abrasion"
    ],
    "new": [
      "upper-right paint: lifting edge"
    ],
    "image_refs": [
      "IMG-2-front",
      "IMG-2-detail"
    ],
    "observer": "registrar-lin"
  },
  "gate": "hold-conservator",
  "move_authorized": false,
  "prerequisite_gaps": []
}
```

The accountable human performs the actual artistic/physical service; qualified independent trained registrar and conservator when needed reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:condition, project:tidal, reviewer-rin and owner-sam; review must bind operation condition, Domain Care, artifact digest and evidence:synthetic:condition.

## Limits
Incompatible artwork ID or missing detail image invalidates comparison. Correct identity/evidence and obtain conservator disposition; do not relabel an unseen crack as stable to meet a shipping deadline.

## Quality checks
Acceptance: Attributable observation and exact condition evidence; New damage holds movement. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/condition/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_condition`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.
