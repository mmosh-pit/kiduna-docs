# Prepare review-queue

## Steps

Trigger: authenticated service.submitted with exact source revision and authorized scope. Resolve canonical event; verify current owner/read permission, finite activation window and unchanged subject. Map typed event fields from input.schema.json to result.schema.json exactly as worked-execution.json. Return one internal draft for Quality coordinator. Do not call a production service, reserve assets, approve quality, release holds or send messages. Deduplicate event ID/revision; repeated event returns same draft. Cancel on revocation/expiry, keep unchanged monitors quiet. Human owner reviews scope and separately confirms any eligible effect. Missing event returns unavailable without existence disclosure. Teach→Refine→Test→Save uses independent review and immutable pins.

The host resolves the actual submitted result by result_id, then verifies its active state, exact service, commitment_id, scope and audience against the authenticated event before invoking resolve.py. Missing, inaccessible and mismatched subjects all return UNAVAILABLE. Caller event labels are not subject evidence. reviewer-map.json contains all16 current catalog reviewer roles; machining selects Independent dimensional inspector, welding selects its qualified welding inspector. The packaged pure resolver and map are the same implementation invoked by the reference host. A returned role is a proposed routing requirement, never an appointment or approval. The eventual reviewer must independently hold that service qualification and scope. Replayed changed subjects are not silently accepted.

## Purpose

- Prepare review-queue

## Tools needed

- mop.prepare.review-queue

## Limits

- Use only the capabilities the kit names for this skill: mop.prepare.review-queue
- The kit grants this skill no permissions.
