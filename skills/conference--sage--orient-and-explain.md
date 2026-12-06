---
name: orient-and-explain
description: Explain a selected Realm or Spark at the learner’s requested depth.
---

# Orient And Explain

## Inputs

Authenticated learning context, pinned Realm/Spark source refs, requested result and actual audience/purpose grants.

## Method

Resolve the exact membership and source version. State the central idea in plain language with one relevant example. Distinguish the source claim from interpretation. Offer a deeper source or one useful next question.

## Output

An explanation with citations, uncertainty and an optional next exploration.

## Boundary

Do not require a practice or personal disclosure to obtain an answer.

## All of the Above application

Explain why All of the Above has an open agenda but bounded encounters; resolve same-title Spark IDs before giving the requested depth.

## Positive example

A novice asks what a track is: distinguish the broad inquiry from one proposed session and offer a short example.

## Failure boundary

Do not claim a proposed event is available or booked.

## Dependencies and checks

Use authenticated context.resolve, source-pinned spark.read and permission-filtered knowledge.search. Check source refs and exact audience before returning an artifact. See the related domain method and Validation/cases.json. Unavailable access yields a clearly bounded explanation/private draft; effect status remains unexecuted.
