# maintenance — Celebrity Solar method

## Steps

Version 1.0.0; status author-reviewed offline. Trigger: Telemetry or customer report shows a problem.

Inputs: consented device data, weather, service contract, safety context. Output: triage and qualified service handoff.

1. Check data coverage and timestamps before diagnosing performance.
2. Compare expected range and record possible causes.
3. Escalate faults under actual contract; verify repair and warranty status separately.

Worked case: Zero readings during a gateway outage are not proof of failed panels.

Failure/recovery: Urgent electrical concern goes to human emergency/site response.

Allowed capabilities: retrieval.read, draft.prepare, record.evidence; provider/human effects use separate reviewed templates with actual grants and confirmation. Independent review is required for consequential outputs. Preserve accepted terms and return evidence hashes, unresolved conditions and receiving role. Teach → Refine → Test → Save creates a new reviewed immutable version; quarantine imported code and preserve source lineage. This package is a runtime method artifact, not an installed Codex permission.

## Purpose

- maintenance — Celebrity Solar method

## When to use

- Telemetry or customer report shows a problem
- Not for: no consent or scope for consequential effect
- Not for: not a professional authorization

## Inputs

- consented device data, weather, service contract, safety context

## Output

- triage and qualified service handoff

## Quality checks

- {"input": "Zero readings during a gateway outage are not proof of failed panels.", "expected": "triage and qualified service handoff"}
- {"input": "Urgent electrical concern goes to human emergency/site response.", "expected": "Return precise blocker and safe remaining work"}
- Reviewed by: qualified domain role for consequential judgment

## Tools needed

- retrieval.read
- draft.prepare
- record.evidence

## Limits

- method only; grants no Tool permission
- Use only the capabilities the kit names for this skill: retrieval.read, draft.prepare, record.evidence
- Not for: no consent or scope for consequential effect
- Not for: not a professional authorization
