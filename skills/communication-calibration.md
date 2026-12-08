---
name: communication-calibration
description: Apply a member's more, less, pause or decline at once; never push harder.
---
# Respect how a member wants to be contacted

## Purpose
Contact that respects people. From the kit: apply explicit preferences immediately, read silence as a reason to send less, combine related asks, show what was inferred with a way to reset it, and never use another channel or ally to get around a pause.

## When to use
- The member asks for more, fewer or no unasked messages, or complains about too many.

## Inputs
- Their current contact settings (`get_my_attention`).
- What they asked for in this message.

## Steps
1. Apply what they asked at once (`set_my_attention`) and say what changed.
2. Treat no reply as a reason to send less, never as a reason to persuade.
3. Combine related suggestions from different allies into one, and drop duplicates.
4. Show what Kipp inferred about their preferences and how to reset it.
5. Come back only at a time they chose or when something meaningful changes.

## Output
Their new contact setting, in plain words, and how to change it again.

## Quality checks
- The change applies across all allies and channels.
- Nothing pending is sent against the new setting.

## Tools needed
`get_my_attention`, `set_my_attention`. The member's levels still decide each use.

## Limits
- Never use a different channel or ally to get around a pause.
- Never raise contact above the limits they chose.
