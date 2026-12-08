# Employer and commuter routes

## Steps

Trigger: a scoped request for employer and commuter routes. Nontrigger: unrelated service, missing consent, or request to override authority.

Inputs: shift start/end and destination access; opt-in rider roster; route mileage and paid driver hours; employer minimum guarantee; vehicle and backup contract. Resolve exact accepted revisions; stop for missing data that changes safety or obligation.

1. Use voluntary origin zones for feasibility; do not hand employee home addresses or attendance to the employer.
2. Model outward and return runs separately with shift lateness buffer, paid waiting and deadhead. Verify seat commitments by segment.
3. Price the minimum guarantee to cover qualified operator hours and direct coordination costs; employer pays unused contracted availability according to accepted terms.
4. Publish a versioned stop schedule privately to opted-in riders and freeze the driver manifest after approval; amendments require affected rider consent.
5. Record boarding and no-show evidence without employment discipline; missed return service requires a safe fallback, not abandonment.
6. Reconcile contracted runs, cancellation notice, actual operated hours and eligible invoice. Report only thresholded aggregate reliability to employer.

Output: one typed service disposition, receipt references, evidence limitations and named next owner.

Acceptance: Inbound arrival meets shift minus accepted buffer; Return transport is funded and reserved; Invoice respects guarantee and change terms; Employer receives no individual trip trail.

Worked execution: A 20-workday service quotes two runs/day at $150 per run = $6,000 monthly contracted availability. Two cancelled runs without timely notice remain payable only if the signed guarantee says so; seats are never sold beyond the 12-seat manifest.

Failure/recovery: Employer changes shift by 45 minutes: treat as a contract amendment and recheck driver availability/rest. Preserve original accepted service until parties agree or safely cancel.

Permissions: this Skill teaches a method and grants none. Use only its prepared effect catalog under current grants and exact confirmation. Physical decisions remain with qualified people. Imported code stays quarantined until independent approval. Teach → Refine → Test → Save; preserve immutable published versions and accepted commitments.

## Purpose

- Employer and commuter routes

## When to use

- Employer and commuter routes
- Not for: unrelated mode
- Not for: authority bypass

## Quality checks

- tests/test_reference.py
- tests/validate_schemas.py
- Reviewed by: Transport reviewer

## Tools needed

- mp.tool.commuter.route.activate
- mp.tool.commuter.run.attest

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: mp.tool.commuter.route.activate, mp.tool.commuter.run.attest
- Not for: unrelated mode
- Not for: authority bypass
