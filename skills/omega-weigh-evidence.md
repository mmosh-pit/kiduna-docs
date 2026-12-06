---
name: omega-weigh-evidence
description: Weigh a person's mixed evidence with Omega's logic engine and show the engine's own numbers and working.
---

# Weigh evidence with Omega's logic engine

## Purpose

When evidence points different ways, let Omega's logic engine combine it and show how sure the person can be, with the engine's own numbers and each step, instead of a model's impression.

## When to use it

The person asks whether something is ready, true or better, and has several pieces of evidence that do not agree: tests, reviews, counts. Not for a single fact, for a plan, or for evidence that cannot be written as statements about the same thing.

When comparing options, preserve each source's subject, property, count and denominator. Evidence about
different options is not automatically conflicting evidence about the same claim. Do not relabel evidence,
invert scores or invent truth values or confidence merely to make inputs mergeable.
Use `omega_run(mode="weigh")` only when the evidence supports a justified formal representation and the
requested inference preserves those meanings. Otherwise, use `omega_run(mode="think")` for a plain-language
comparison without claiming a formal probability. Numeric feedback alone does not justify confidence values.

## Inputs

The question; each piece of evidence with its source (who said it, how many, how it was measured); the decision the answer will inform.

## Process

1. **Name the one statement being weighed**: a subject and a property, such as an option and "meets the goal".
2. **Give each piece of evidence as its own evidence item** with its source, and say in the task what each one is about.
3. **Check the formal inputs before using mode "weigh".** Each statement and its strength and confidence must have a justified basis in the supplied evidence. If that basis is missing, use mode "think" instead. Do not invent weights to obtain an engine result.
4. **Report the engine's results exactly as the job lists them**: the merged strength and confidence, and how each piece moved them. Say plainly that the numbers are only as good as the statements and weights Omega chose, and name any weight that looks arbitrary.
5. **When the engine returned nothing**, say that no formal result exists and give only the plain-language comparison.

## Expected output

The statement weighed; each piece of evidence with the strength and confidence Omega gave it; the engine's merged result; what it means in plain words; the weakest assumption; the next step that would most change the result.

## Quality checks

- Every number shown came from the engine's recorded results, not from Omega's or Kimega's prose.
- Disagreement stays visible: a merged middle value is explained as disagreement, not as "moderate support".
- The person can see which weight to question.

## Dependencies

omega_run with mode "weigh" (KIMEGA_WEIGH=off switches it off).
