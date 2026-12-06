# Field study and sample chain of custody

## Steps

Version 1.0.0. Working Theory proposed method; grants no permissions. Trigger: scoped request for field study and sample chain of custody. Not for autonomous ethical/legal judgments or unsafe unapproved experiments. Owner: Field study lead. Independent reviewer: Independent quality reviewer.

Inputs: input.schema.json; filled synthetic input.json. Outputs: result.schema.json and filled result.json. Resolve actual accepted records through trusted host; typed reference strings alone prove nothing.

1. Confirm land/access permissions, protocol/site boundaries, field safety assessment, weather/stop conditions, community arrangements and trained personnel before dispatch. A map pin is not access permission.

2. Prepare unique sample labels, blank/duplicate controls and collection metadata specified by the qualified SOP; protect sensitive ecological or participant locations. Human collector records actual time and method without filling missing values.

3. At each custody transfer compare sealed inventory, condition, time and authorized recipient; preserve original labels and exceptions. Quarantine unidentified or compromised samples, do not relabel them into compliance.

4. Laboratory receiver reconciles expected, received, rejected and consumed/remaining counts. Missing or duplicate IDs trigger deviation review and may invalidate planned comparisons.

5. Release only quality-reviewed dataset with location precision and access permitted by consent/permits. Return plain-language limits to community and record questions without claiming causal or health conclusions.

Mandatory review: unique expected and received sample identities reconcile; each custody transfer attributed and timely; permission and location privacy match approved scope. Review resolves exact criteria, result revision/hash, observer, person, commitment and qualified appointment. Owner closure, outcome measurement, earning and settlement remain separate.

Failure/recovery: S03 label unreadable: quarantine S03, record missingness, consult predefined exclusion rule and reviewer; never substitute a new sample under the same ID.

Worked execution is fully filled in worked-execution.json; it demonstrates data and decision structure, never real research or professional approval. Supported deterministic predicates are exercised in tests/test_research.py. Physical/ethical/scientific judgments remain human procedures.

Maintain by exact-base Teach → Refine → Test → Save; imported code stays quarantined. Preserve accepted commitments and independently version affected components.

## Purpose

- Field study and sample chain of custody

## When to use

- Field study and sample chain of custody

## Quality checks

- tests/test_research.py
- tests/test_reference.py
- Reviewed by: Independent quality reviewer

## Tools needed

- wt.custody.transfer
- wt.sample.receive

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: wt.custody.transfer, wt.sample.receive
