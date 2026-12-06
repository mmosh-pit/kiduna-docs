# Community and microtransit runs

## Steps

Trigger: a scoped request for community and microtransit runs. Nontrigger: unrelated service, missing consent, or request to override authority.

Inputs: zone polygon and safe stops; manifest of requests and windows; vehicle capacities and dwell assumptions; service hours and subsidy agreement; fallback operator availability. Resolve exact accepted revisions; stop for missing data that changes safety or obligation.

1. Separate optional community microtransit from legally mandated complementary paratransit; record the contracting authority and service classification.
2. Cluster only requests whose windows, maximum ride times and assistance needs remain feasible. Compute occupancy on every leg, not daily average.
3. Add boarding dwell, securement time, breaks and recovery margin before accepting a pooled run; preserve a no-pooling option where required.
4. Obtain dispatcher and driver confirmation for the exact ordered stop manifest; lock the run capacity and issue individual private confirmations.
5. Human dispatcher monitors missed pickups and asks the operator for recovery evidence; never silently drop the least profitable rider.
6. Compare requested, offered, denied, cancelled and completed trips separately, with denied-access reasons and passenger-hours; trigger redesign when reliability or access deteriorates.

Output: one typed service disposition, receipt references, evidence limitations and named next owner.

Acceptance: Every stop sequence remains feasible after dwell; Per-leg seat and wheelchair capacity holds; Denied trips remain in denominator; Fallback is offered without claiming guaranteed service.

Worked execution: Four riders have stops A/B/C with three riders on A–B and four on B–C in a six-seat van. A 12-minute securement dwell pushes arrival from 09:55 to 10:07 past a 10:00 appointment: reject pooling and procure a separate accessible trip, rather than label the run efficient.

Failure/recovery: Demand exceeds capacity: retain the unmet request, advise dispatch, explore extra licensed capacity and report a denial. A pilot efficiency target cannot authorize paratransit capacity restrictions.

Permissions: this Skill teaches a method and grants none. Use only its prepared effect catalog under current grants and exact confirmation. Physical decisions remain with qualified people. Imported code stays quarantined until independent approval. Teach → Refine → Test → Save; preserve immutable published versions and accepted commitments.

## Purpose

- Community and microtransit runs

## When to use

- Community and microtransit runs
- Not for: unrelated mode
- Not for: authority bypass

## Quality checks

- tests/test_reference.py
- tests/validate_schemas.py
- Reviewed by: Transport reviewer

## Tools needed

- mp.tool.run.manifest.commit
- mp.tool.run.exception.record

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: mp.tool.run.manifest.commit, mp.tool.run.exception.record
- Not for: unrelated mode
- Not for: authority bypass
