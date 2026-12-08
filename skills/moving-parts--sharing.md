# Shared cars, bicycles and micromobility

## Steps

Trigger: a scoped request for shared cars, bicycles and micromobility. Nontrigger: unrelated service, missing consent, or request to override authority.

Inputs: unique asset and operating zone; renter qualification/consent; inspection and battery/fuel state; reservation interval and turnaround; deposit, damage and return terms. Resolve exact accepted revisions; stop for missing data that changes safety or obligation.

1. Identify the exact car/bike and permitted user class, age/license requirements and local operating restrictions; a membership card alone is insufficient.
2. Verify inspection, maintenance status, tires/brakes/lights and usable energy against route and reserve margin. Unsafe assets are quarantined.
3. Reserve exclusive asset time including charging/cleaning turnaround; do not allocate the same vehicle through another request key.
4. Prepare access-token issuance only for the accepted renter and narrow interval; physical key handoff requires identity verification and condition record.
5. At return, compare signed pre/post condition, odometer/energy, location and late-return terms. A lock signal alone is not damage clearance.
6. Release deposit only against the exact payment obligation and reviewed return condition; disputed damage enters an independent appeal process before charges.

Output: one typed service disposition, receipt references, evidence limitations and named next owner.

Acceptance: Asset is serviceable and uniquely reserved; Renter qualifications and interval are current; Usable energy covers route plus reserve; Return condition and deposit review remain separate.

Worked execution: Bike-1 has 40 km usable range; a 30 km reservation with 5 km reserve is eligible. A 38 km plan fails. A second reservation overlapping 10:00–11:00 plus 15-minute turnaround fails even with a different request ID.

Failure/recovery: Brake defect reported during checkout: revoke new access, quarantine asset, document safe return/collection and offer another inspected asset; never ask the rider to continue to preserve utilization.

Permissions: this Skill teaches a method and grants none. Use only its prepared effect catalog under current grants and exact confirmation. Physical decisions remain with qualified people. Imported code stays quarantined until independent approval. Teach → Refine → Test → Save; preserve immutable published versions and accepted commitments.

## Purpose

- Shared cars, bicycles and micromobility

## When to use

- Shared cars, bicycles and micromobility
- Not for: unrelated mode
- Not for: authority bypass

## Quality checks

- tests/test_reference.py
- tests/validate_schemas.py
- Reviewed by: Transport reviewer

## Tools needed

- mp.tool.fleet.asset.reserve
- mp.tool.fleet.access.issue
- mp.tool.fleet.return.record

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: mp.tool.fleet.asset.reserve, mp.tool.fleet.access.issue, mp.tool.fleet.return.record
- Not for: unrelated mode
- Not for: authority bypass
