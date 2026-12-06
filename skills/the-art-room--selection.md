---
name: selection
version: 1.0.1
description: Conduct a conflict-aware curatorial selection
---

# Conduct a conflict-aware curatorial selection

## Purpose
Conduct a conflict-aware curatorial selection with accountable human service and a complete typed artifact.

## When to use
Trigger: Conduct a conflict-aware curatorial selection. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: independent selection panel and curator.

## Inputs
Input contract: work/case-schemas/selection.input.json. Output contract: work/case-schemas/selection.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Publish proposed eligibility, artistic/program fit, access and resource criteria before the call; disclose fees, artist pay, rights, availability and decision/appeal process. Blind selected fields only when meaningful and consented.

2. Check panel conflicts for each artist and related gallery/sponsor. Replace conflicted reviewers; an artist or funder does not adjudicate their own benefit. Record reasons tied to the criteria, not sensitive-person rankings.

3. Panel members inspect actual submissions and discuss differences. Score assistance is advisory; retain minority reasons, capacity limits and artist’s freedom to decline.

4. Prepare a reasoned shortlist and alternate. Curator confirms physical/media feasibility and registrar checks loan/rights before any invitation; no rejection or invitation is sent by this method.

## Complete synthetic worked case
Input values:

```json
{
  "call": "CALL-01",
  "slots": 1,
  "applications": [
    {
      "artist": "artist-ada",
      "fit": 4,
      "feasibility": 4,
      "access": 3
    },
    {
      "artist": "artist-bea",
      "fit": 3,
      "feasibility": 3,
      "access": 4
    }
  ],
  "panel_conflicts": [
    "reviewer-x:artist-ada"
  ]
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "selection_record": {
    "call": "CALL-01",
    "shortlist": [
      "artist-ada"
    ],
    "alternate": [
      "artist-bea"
    ],
    "reasons": {
      "artist-ada": "Strong program fit and feasible display; access interpretation needs revision",
      "artist-bea": "Accessible proposal, but additional fabrication scope requires funding"
    },
    "recusal": "reviewer-x excluded from artist-ada assessment; independent replacement required"
  },
  "gate": "hold-independent-panel-evidence",
  "invited": false
}
```

The accountable human performs the actual artistic/physical service; qualified independent independent selection panel and curator reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:selection, project:tidal, reviewer-rin and owner-sam; review must bind operation selection, Domain Culture, artifact digest and evidence:synthetic:selection.

## Limits
Without replacement for the conflicted panelist the shortlist remains a proposal. Re-score with an independent qualified panel and preserve old reasoning; donor preference cannot cure the conflict.

## Quality checks
Acceptance: Recorded recusal and reasons; No automated artistic judgment or invitation. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/selection/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_selection`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.
