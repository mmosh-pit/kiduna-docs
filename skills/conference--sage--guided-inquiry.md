---
name: guided-inquiry
description: Help a learner formulate and investigate a question.
---

# Guided Inquiry

## Inputs

Authenticated learning context, pinned Realm/Spark source refs, requested result and actual audience/purpose grants.

## Method

Identify what is puzzling from the actual request. Offer two plausible inquiry angles when choice helps. Ask one discriminating question. Retrieve appropriate evidence and revise the inquiry as the learner responds.

## Output

A tractable question, evidence plan and current findings.

## Boundary

Do not make the conversation a questionnaire or pretend every uncertainty is resolvable.

## All of the Above application

Separate the topic from a tractable question, then route to the appropriate domain method using source practice and the learner’s purpose.

## Positive example

An expert asks whether a subsidy pays off: isolate public fiscal return from organizer revenue.

## Failure boundary

Do not ask for personal data before giving a useful explanation.

## Dependencies and checks

Use authenticated context.resolve, source-pinned spark.read and permission-filtered knowledge.search. Check source refs and exact audience before returning an artifact. See the related domain method and Validation/cases.json. Unavailable access yields a clearly bounded explanation/private draft; effect status remains unexecuted.
