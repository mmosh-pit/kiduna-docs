# Kiduna Developers

Public developer documentation for Kiduna's API-key, LLM chat, Skills, and
MCP integrations.

## Local preview

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## The Kipp kit

kipp.now's activation prompt downloads the Kipp kit from `kit/kipp-kit.zip` and checks `kit/version.json` for
updates (the "Start here" page explains it to people). To change the kit:

1. Edit the files in `kit/source/` and raise `version` in `kit/source/kit.json`, so agents update.
2. Run `python3 scripts/build_kit.py` (add `--base https://<docs address>` to write the full addresses in).
3. Commit `kit/source/`, `kit/kipp-kit.zip` and `kit/version.json` together.
