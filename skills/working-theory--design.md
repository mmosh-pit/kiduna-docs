# Study design and preregistration

## Steps

Version 1.0.0. Working Theory proposed method; grants no permissions. Trigger: scoped request for study design and preregistration. Not for autonomous ethical/legal judgments or unsafe unapproved experiments. Owner: Principal investigator. Independent reviewer: Independent methods reviewer.

Inputs: input.schema.json; filled synthetic input.json. Outputs: result.schema.json and filled result.json. Resolve actual accepted records through trusted host; typed reference strings alone prove nothing.

1. Write falsifiable question, target population, unit of analysis, endpoint, comparison, confounders and causal limits before observing outcomes. PI chooses design with a qualified statistician; no universal sample-size shortcut.

2. Document precision/power assumptions, missingness, stopping rules, allocation/randomization where relevant, masking, exclusions and primary versus exploratory analyses. Simulation and calculations must preserve code/seed and assumptions.

3. Specify sample identifiers, collection SOP, calibration, chain of custody, QC thresholds, data dictionary, analysis environment, access and retention. Cross-site harmonization fixes units and permitted deviations.

4. Independent methods reviewer checks selection bias, pseudoreplication, multiplicity, feasibility and interpretation. Human/animal/biosafety/privacy determinations are separate institution-specific decisions.

5. Freeze exact protocol and analysis-plan hash before collection/analysis; prepare registration with embargo and rights selected. Amendment logs state timing, reason and whether outcomes were known; post hoc work is labeled exploratory.

Mandatory review: question endpoint unit and planned counts agree; analysis/exclusion rules precede outcomes; qualified independent design review and regulatory determination documented. Review resolves exact criteria, result revision/hash, observer, person, commitment and qualified appointment. Owner closure, outcome measurement, earning and settlement remain separate.

Failure/recovery: Endpoint changed after seeing results: preserve original endpoint and timestamp, label amendment exploratory, reopen affected review; do not backdate preregistration.

Worked execution is fully filled in worked-execution.json; it demonstrates data and decision structure, never real research or professional approval. Supported deterministic predicates are exercised in tests/test_research.py. Physical/ethical/scientific judgments remain human procedures.

Maintain by exact-base Teach → Refine → Test → Save; imported code stays quarantined. Preserve accepted commitments and independently version affected components.

## Purpose

- Study design and preregistration

## When to use

- Study design and preregistration

## Quality checks

- tests/test_research.py
- tests/test_reference.py
- Reviewed by: Independent methods reviewer

## Tools needed

- wt.protocol.freeze
- wt.registration.deposit

## Limits

- Its effect is limited to: none
- Use only the capabilities the kit names for this skill: wt.protocol.freeze, wt.registration.deposit
