# Release Engineering Checklist

## Candidate review

- [ ] Confirm canonical skill name and entrypoint.
- [ ] Review SKILL.md metadata and trigger description.
- [ ] Review changed references for duplication, unsupported claims, and stale links.
- [ ] Confirm golden cases and evaluation schemas remain consistent.
- [ ] Run unit tests and repository validation.
- [ ] Review runtime compatibility evidence separately; CI does not prove host support.
- [ ] Review golden benchmark evidence separately; synthetic examples are not benchmark results.
- [ ] Update release version and notes in release/manifest.json.
- [ ] Generate and verify the SHA-256 checksum manifest.
- [ ] Confirm no secrets, personal data, temporary reports, or local machine artifacts are included.
- [ ] Tag the exact commit only after release gates pass.

## Required commands

    npm test
    npm run validate
    npm run evaluate:triggers -- --input evals/trigger-observations.example.jsonl --output /tmp/trigger-smoke --format both
    npm run validate:runtime -- evals/runtime-result.example.json
    npm run evaluate:golden -- --input evals/golden-reviews.example.jsonl --output /tmp/golden-smoke --format both
    npm run release:manifest -- --write
    npm run release:manifest -- --check

Trigger and golden smoke fixtures are synthetic. They verify tooling only.

## Release gates

Block release on any failing test or validator, missing required file, checksum mismatch, critical defect in reviewed golden output, unresolved security/privacy issue, or compatibility claim without host-specific evidence.

A release may ship with hosts marked untested if that limitation is explicit. Never promote not tested to supported.

## Artifact integrity

The checksum command creates release/checksums.json with SHA-256 hashes for files in the release scope. Run it after final content changes. Check mode compares the current tree with the recorded hashes and fails on changed, missing, or newly added files. The checksum file is excluded from its own hash set. Regenerate after every included-file change.
