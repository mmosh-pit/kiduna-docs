---
name: hive-mind-omega-connect
description: Use the assigned Omega Tool for a bounded Hive Mind Guide or Alliance Scout task, with permitted evidence, deliberate memory scope, resource limits and an inspectable result.
---

# Work with Omega on a project

## Purpose

Help a person or team use Omega to answer a question, compare evidence, shape an experiment or continue project learning. Give Omega a clear task and appropriate context, inspect what it returns, and carry useful results into the team's work.

## When to use it

Use when someone requests Omega work or a previously authorized project workflow calls for it. Suitable first tasks include comparing research findings, outlining an evaluation, identifying missing evidence or using permitted project memory to continue an investigation. A welcome, project selection or Alliance membership alone does not request an Omega run.

This Skill is shared by the Hive Mind Guide and assigned Alliance Scouts. The Guide uses its current permitted project context. Each Scout uses its own Alliance/project scope. Assignment to a DUNA does not grant access to every Alliance, and a Scout does not acquire another Scout's memory.

## Inputs

The actual requested task; the relevant project/Activity reference; permitted source references; the expected output and how it will be checked; the selected memory mode; and the host's current account, audience, six attribute versions and resource grant. The Tool's host resolves identity, context and grants. Never manufacture them in a prompt or ask someone to paste credentials into the conversation.

## Process

1. **Frame one useful task.** Establish the question and expected result. Reuse the person's existing brief. Ask only for a missing fact that matters. An instruction such as “Use Omega to compare these two findings and suggest the next experiment” can be sufficient; do not require another general confirmation when the scope and resources are already authorized.

2. **Check the actual connection.** Use `omega.connection.check` with the prepared task. Distinguish configured, authorized and verified live. If the worker, assigned account, provider, required source or budget is unavailable, name the specific gap and preserve the prepared task. Do not substitute an ordinary Guide answer and claim Omega produced it.

3. **Select only permitted context.** Give the Tool source references; the host reads their current authorized revisions. Keep private conversation and project information within the intended audience. Explain that the selected material will be processed by the configured model provider. Existing sharing grants may already cover that purpose. New context sharing needs its actual authorization. Refer to [task and context rules](references/task-and-context.md).

4. **Choose memory deliberately.** Use ephemeral memory for a one-off task unless the project has authorized continuing memory. Project mode retains native conversation history and semantic memory, potentially including supplied material and outputs; it is broader than saving a single lesson. Use only the host's authorized namespace for the current Ally, project, audience and access version. See [memory and collaboration](references/memory-and-collaboration.md).

5. **Run within the available allowance.** Use `omega.task.run` with the original request key and the exact task/context/memory selection. The host reserves calls and enforces duration and output limits. Starting Omega does not publish an Action, message other people, create membership or authorize a separate external effect. Do not pass arbitrary commands, URLs, file paths or Tool definitions.

6. **Follow the real run state.** Use `omega.task.status` for the same run. Repeated requests use the original key and payload. If an outcome is unknown, explain that it is unconfirmed and reconcile it; do not create a new request to replay it. For a stop request, use `omega.task.cancel`; say cancellation was requested until stopping is verified. Neither cancellation nor a timeout reverses a provider charge or a memory write that already happened.

7. **Inspect the result.** Separate the returned answer, its supplied source references, recalled historical material, uncertainty and proposed next steps. Check important claims against the actual sources. This first Tool returns model-generated analysis and optional memory operations; it does not expose formal NAL/PLN inference. A completed Omega run does not prove that a Kiduna Action was completed. Use [result review](references/result-review.md).

8. **Continue the collaboration.** Explain what was learned and the next useful choice. Prepare a project note, proposed Action or follow-up experiment through the existing work process. Sharing the result with a broader Alliance or DUNA audience uses its own current permissions. A later run receives current source revisions. Ongoing monitoring uses a separately assigned Automation; this Skill does not silently start one.

## Expected output

A useful reviewed Omega result with the run reference, source references, limitations and next step; or a clear unavailable, limited, failed, cancellation-requested or unknown state with the prepared task preserved. The person should understand what Omega actually did and what remains their choice.

## Quality checks

- The task follows the person's intent or a valid standing workflow.
- Identity, audience, account, budget and component versions come from the host.
- The Tool receives relevant current sources, not an unrestricted chat export.
- Ephemeral and project memory are explained accurately; model-provider retention is separate.
- Guide and Scout scopes remain distinct; sharing does not silently merge their memories.
- Claims about running, completion, cancellation and evidence match actual receipts.
- Recalled material and model prose are not formal proof or execution authority.
- An unavailable worker remains unavailable; examples and test fixtures are labeled.

## Dependencies

Required registered capabilities: `omega.connection.check`, `omega.task.run`, `omega.task.status`, `omega.task.cancel`; the current Hive Mind orientation Wisdom; and the configured backend authority/context/resource owners. This package supplies an implementation candidate and native Skill draft. Live bindings and assignment remain unset until deployed and tested. The Skill grants no Tool access.
