# impact-report — Celebrity Solar method

## Steps

Version 1.0.0; status author-reviewed offline. Trigger: A project or program reports results.

Inputs: metered kWh, capacity, bills, costs, consent, methodology. Output: auditable aggregate benefit report.

1. Deduplicate projects and time periods.
2. Separate modeled output, measured energy, net savings and emissions estimates.
3. Publish limits/missingness with disclosure review and safe aggregation.

Worked case: 100 homes at 5 kW plus ten businesses at 50 kW equals 1 MW.

Failure/recovery: Do not use completion counts as proof of emissions avoided.

Allowed capabilities: retrieval.read, draft.prepare, record.evidence; provider/human effects use separate reviewed templates with actual grants and confirmation. Independent review is required for consequential outputs. Preserve accepted terms and return evidence hashes, unresolved conditions and receiving role. Teach → Refine → Test → Save creates a new reviewed immutable version; quarantine imported code and preserve source lineage. This package is a runtime method artifact, not an installed Codex permission.

## Purpose

- impact-report — Celebrity Solar method

## When to use

- A project or program reports results
- Not for: no consent or scope for consequential effect
- Not for: not a professional authorization

## Inputs

- metered kWh, capacity, bills, costs, consent, methodology

## Output

- auditable aggregate benefit report

## Quality checks

- {"input": "100 homes at 5 kW plus ten businesses at 50 kW equals 1 MW.", "expected": "auditable aggregate benefit report"}
- {"input": "Do not use completion counts as proof of emissions avoided.", "expected": "Return precise blocker and safe remaining work"}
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
