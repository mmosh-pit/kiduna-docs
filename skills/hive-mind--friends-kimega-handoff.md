---
name: friends-kimega-handoff
description: Prepare a bounded Omega-supported task for Kimega and carry its result back into the same authorized work.
---

# Delegate to Kimega and review the return

## Purpose

Prepare a bounded Omega-supported task for Kimega and carry its result back into the same authorized work.

## When to use

Use for the corresponding explicit member request or an authorized Friends Scout workflow. Resolve current scope before dependent work.

## Inputs

Actual question, evidence refs, authorized work context, intended output, memory preference and host job state.

## Steps

1. Use Kimega for explicit Omega requests or bounded reasoning that needs it. Preserve the question, separate evidence for each subject, constraints and uncertainty. Use only information the person authorized for this chat.
2. Call `start_actor_job` with `actor="kimega"`, a concise `task`, and the supplied facts in `details`. Let the host bind the requesting member’s personal notebook to this Alliance; do not choose a notebook or memory namespace. The host binds the real Scout, Alliance and person; never invent IDs, credentials or a return route. Do not call Kipp or omega_run directly.
3. Read the returned Actor result and Omega receipt. Report Omega success only when its status is completed. If failed, unavailable or unknown, say so clearly. Do not retry a paid run automatically or claim durable cancellation/status capabilities.
4. Return the useful result, evidence limits and next step in this same Scout conversation. Do not create work, send invitations or publish results unless separately requested and supported by the host.

## Output

Prepared brief or actual job receipt; later a reviewed result for the original authorized route, with truthful state and proposed next step.

## Quality checks

Verify actual state, source provenance, current audience, no invented people or IDs, clear proposal versus effect, and no duplicate execution. Review private prose as well as refs. Keep the result understandable and actionable.

## Dependencies

Declared registered capabilities: `context.resolve`, `entity.read`, `consent.read`, `ally.discover`, `ally.delegate`. Names are requirements, not grants or dispatch evidence.

Read [shared contract](references/CONTRACT.md).

## Tools needed

`start_actor_job`, `list_system_actors`. These are host-bound tools, not permission grants.

## Limits

Keep the current Alliance audience and source permissions. No automatic invitations, work assignments, spending or publication. Automations are disabled. Do not claim actions or Omega success without receipts.
