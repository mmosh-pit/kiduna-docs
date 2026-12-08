---
name: rte-analyze
description: Evaluate environmental hypotheses
version: 1.0.0
---

# Evaluate environmental hypotheses

Trigger: qualified dataset ready.

Do not use for ungranted external effects or to replace required qualified review.

Inputs: data, background, sampling design and competing explanations.

Output: reproducible analysis with uncertainty.

## Steps
1. Check comparability and spatial/temporal coverage.
2. Register transformations and excluded records.
3. Test competing sources and confounding.
4. Report uncertainty and limited generalizability.
5. Send code/data/method versions to independent reviewer.

## Worked case
An upstream comparison changes the attribution hypothesis.

## Limits
Correlation, map overlap and single samples are insufficient for causal or legal conclusions. Return a reasoned blocker and a useful permitted next step. Retain source/version and return Activity context.

## Authority and lifecycle
Use only declared capability references with actual grants. This Skill conveys no permission. Teach → Refine → Test → Save uses one Markdown source, immutable published versions and exact-base reviewed edits. Imported scripts remain quarantined. Qualified/domain review and live execution are separate from authoring review.

## Purpose

- Evaluate environmental hypotheses

## When to use

- qualified dataset ready

## Inputs

- data, background, sampling design and competing explanations

## Output

- reproducible analysis with uncertainty

## Quality checks

- tests.json
- Reviewed by: Codex authoring review; domain review needed before operation

## Tools needed

- rte.discover
- rte.retrieve
- rte.artifact.prepare
