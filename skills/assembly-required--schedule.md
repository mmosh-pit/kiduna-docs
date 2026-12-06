# Qualified machine and workforce slot reservation

## Steps

Version1.0.0. Candidate method; no permission grant. Trigger: an authorized request for this finite service. Nontrigger: arbitrary execution, credential claim, or incompatible regulated scope. Human owner: Production planner. Independent reviewer: Independent capacity reviewer.

Inputs: input.schema.json and input.json. Output: result.schema.json and result.json. Preconditions: exact released design/specification, accepted role/scope/resources, current appointment and Tool grant; required human qualifications, safety state and predecessor records.

1. Resolve canonical machine, operator appointment/training, maintenance release, accepted route and paid shift. IoT idle signal only suggests capacity.

2. Check setup, travel between shops, inspection queue, holiday calendar and maintenance downtime. Operator availability and equipment availability must overlap.

3. Atomically reserve exact interval on machine and operator across all job aliases; unknown reservation keeps both locked.

4. Return proposed slot/commitment to producer and buyer. A schedule cannot start a machine or override stop-work authority.

Acceptance: No shared machine or operator overlap; Valid qualifications and maintenance before start; Reserved interval covers accepted process duration. Review resolves stored attributed observation, exact commitment/person/submission revision and immutable result. Commercial acceptance, owner closure and liability settlement are separate.

Failure/recovery: Breakdown blocks same canonical machine for every job; planner proposes alternate qualified slot, never silently reroutes.

Worked execution: worked-execution.json carries a complete synthetic input/result and decision path. The offline host models recorded evidence only, never the physical service. Tests verify service-specific predicates and denial of invented/stale evidence.

Teach → Refine → Test → Save: preserve source baseline/manual edits, propose change at exact hash, add realistic positive/failure execution, independent review, immutable version. Changed accepted terms require renewed acceptance; imported scripts remain quarantined.

Canonical execution boundary: Resolve the actual operator_id independently from the record-submitting caller. Require current qualified worker principal, correct scope, machine, process and entire scheduled shift coverage. Require the exact maintenance clearance to match the closed facility service, same machine, procedure revision and interval, including a separately appointed qualified return-to-service disposition. Synthetic shift hours and authorization clock are separate documented fixture scales.

## Purpose

- Qualified machine and workforce slot reservation

## Quality checks

- Reviewed by: Independent capacity reviewer

## Tools needed

- mop.record.schedule

## Limits

- Use only the capabilities the kit names for this skill: mop.record.schedule
- The kit grants this skill no permissions.
