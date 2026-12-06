---
name: studio
version: 1.0.1
description: Allocate shared studio and equipment time
---

# Allocate shared studio and equipment time

## Purpose
Allocate shared studio and equipment time with accountable human service and a complete typed artifact.

## When to use
Trigger: Allocate shared studio and equipment time. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: studio manager and qualified equipment instructor.

## Inputs
Input contract: work/case-schemas/studio.input.json. Output contract: work/case-schemas/studio.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Inventory available workstations/equipment, maintenance status, required induction, ventilation/fire/material restrictions and insurance. A booking is not proof of competence.

2. Check exact member/project permission, current induction, compatible materials and canonical slot availability. Price subsidy transparently and reserve only after approved terms.

3. Human manager hands over equipment, confirms safe use and records condition. User follows approved operating procedure; agents do not give hazardous improvisational operating instructions.

4. On return inspect condition, close reservation and isolate failed equipment. Incident/repair and reinstatement require competent review; account exit preserves damage and payment obligations.

## Complete synthetic worked case
Input values:

```json
{
  "resource": "PRESS-1",
  "start": "2026-12-01T10:00:00Z",
  "end": "2026-12-01T12:00:00Z",
  "hours": 2,
  "hourly_usd": 15,
  "subsidy_usd": 10,
  "induction_revision": 2,
  "material": "water-based-ink"
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "reservation_proposal": {
    "resource": "PRESS-1",
    "start": "2026-12-01T10:00:00Z",
    "end": "2026-12-01T12:00:00Z",
    "induction_revision": 2,
    "material": "water-based-ink"
  },
  "gross_fee_usd": 30,
  "subsidy_usd": 10,
  "member_fee_usd": 20,
  "reserved": false
}
```

The accountable human performs the actual artistic/physical service; qualified independent studio manager and qualified equipment instructor reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:studio, project:tidal, reviewer-rin and owner-sam; review must bind operation studio, Domain Technology, artifact digest and evidence:synthetic:studio.

## Limits
Current maintenance hold, expired induction or overlapping canonical slot denies preparation. Correct resource/time and obtain new approval; never reuse a revoked induction on cached return.

## Quality checks
Acceptance: Current equipment/induction and finite slots; Separate booking and human safe-use authority. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/studio/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_studio`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.
