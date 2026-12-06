# Prepare qualification

## Steps

Trigger: authenticated credential.changed with exact source revision and authorized scope. Resolve canonical event; verify current owner/read permission, finite activation window and unchanged subject. Map typed event fields from input.schema.json to result.schema.json exactly as worked-execution.json. Return one internal draft for Facility custodian. Do not call a production service, reserve assets, approve quality, release holds or send messages. Deduplicate event ID/revision; repeated event returns same draft. Cancel on revocation/expiry, keep unchanged monitors quiet. Human owner reviews scope and separately confirms any eligible effect. Missing event returns unavailable without existence disclosure. Teach→Refine→Test→Save uses independent review and immutable pins.

## Purpose

- Prepare qualification

## Tools needed

- mop.prepare.qualification

## Limits

- Use only the capabilities the kit names for this skill: mop.prepare.qualification
- The kit grants this skill no permissions.
