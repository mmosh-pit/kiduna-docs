---
name: tour
version: 1.0.1
description: Plan a traveling show or fair/biennial circuit
---

# Plan a traveling show or fair/biennial circuit

## Purpose
Plan a traveling show or fair/biennial circuit with accountable human service and a complete typed artifact.

## When to use
Trigger: Plan a traveling show or fair/biennial circuit. Do not use this method to grant rights, sign, publish, pay or claim actual service completion. Owner/reviewer: tour registrar and fair producer.

## Inputs
Input contract: work/case-schemas/tour.input.json. Output contract: work/case-schemas/tour.output.json. Method grants no Tool permission. Current host case/principal/session/recipient, rights and revisions must pass before preparation, cached return or downstream handoff.

## Steps
1. Compare host venues/fairs on audience fit, curatorial terms, booth/loan fees, sales exclusivity, staffing, freight, insurance, customs and return arrangements. A biennial invitation does not authorize a sale.

2. Build route and object availability calendar with buffers for packing, acclimatization and condition review. Verify each host venue/reviewer and lender approval; no double booking across shows.

3. For fairs budget booth, transport, staff, artist fees and break-even fee revenue separately from gross artwork sales. Human producer handles physical booth/installation and collector interactions under actual authority.

4. Review each leg before dispatch; carry forward condition reports and return obligation. Cancel/replace a host only through accepted revised terms and scoped rights.

## Complete synthetic worked case
Input values:

```json
{
  "circuit": "TOUR-01",
  "artwork": "ART-01",
  "legs": [
    {
      "venue": "VENUE-1",
      "start_day": 1,
      "end_day": 10
    },
    {
      "venue": "VENUE-2",
      "start_day": 15,
      "end_day": 25
    }
  ],
  "buffer_days": 3,
  "booth_usd": 2000,
  "freight_usd": 800,
  "staff_usd": 1200,
  "artist_fee_usd": 500,
  "fee_rate": 0.1
}
```

Apply the ordered decisions above.

## Output
The resulting complete body is:

```json
{
  "tour_plan": {
    "circuit": "TOUR-01",
    "artwork": "ART-01",
    "venues": [
      "VENUE-1",
      "VENUE-2"
    ],
    "buffer_days": 3,
    "earliest_second_start": 13
  },
  "cost_usd": 4500,
  "break_even_artwork_gtv_usd": 45000,
  "commitment": "proposed only; lender/host acceptance and funding required"
}
```

The accountable human performs the actual artistic/physical service; qualified independent tour registrar and fair producer reviews the exact artifact revision and evidence. The owner closes only that reviewed artifact. Neither closure nor receipt settles compensation or proves measured Vision change. Executable example uses case:tour, project:tidal, reviewer-rin and owner-sam; review must bind operation tour, Domain Economics, artifact digest and evidence:synthetic:tour.

## Limits
If leg two starts day 11 the three-day buffer fails. Move to day 13 or later and renew exact host/loan/insurance approvals. Failure to reach plausible sales volume means decline fair or fund access explicitly, not hide the loss in artist proceeds.

## Quality checks
Acceptance: No schedule overlap or unpaid circulation assumption; GTV break-even clearly distinct from fee revenue. Preserve rejected versions and unaffected creator decisions. Return only data permitted to the exact case recipient; internal source references cannot expose private artist/condition bodies.

## Tests and maintenance
Run python3 -m unittest discover -s tests -v. test_all_domain_outputs executes this input and exact expected result; operation-specific tests exercise changed inputs, holds, revoked rights, scope mismatch and independent review. Model/artistic quality is not established by these deterministic assertions. Teach → Refine → Test → Save against exact base; publish immutable reviewed revision and retain accepted terms.

## Tools needed
Abilities1.0.0 method package, current Ki1.2.0 coordination, exact case grants and the declared art.tool capability. These dependencies confer no permissions.


## Executed correction in revision 1.0.1
The complete failure input, actual denial or held body, corrected input, corrected artifact and its digest, operation-qualified independent synthetic review and separate owner handoff are in `examples/domain/tour/failure.json`. Execute `tests/test_repairs.py::Repairs::test_corrected_tour`. Exact qualified replacement bodies are supplied through the trusted host replacement record; runtime never invents revised artwork, labels, curatorial decisions or site approval. See `work/SUPPORTED-FIELDS.md` for the field-by-field boundary. Draft handoff preserves every physical/use hold and authorizes no performance.
