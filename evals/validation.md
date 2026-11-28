# Repository validation

MOTIONFORGE PROMPTS includes a dependency-free validator for structural checks that should be repeatable on every change.

## Requirements

- Node.js 18 or newer
- npm (bundled with Node.js)
- No third-party packages

## Run locally

From the repository root:

```bash
npm run validate
```

The command runs `scripts/validate-skill.mjs` and exits with status code 1 when a required check fails.

## What it checks

1. Required root and evaluation files exist.
2. `SKILL.md` has a readable frontmatter block, the canonical skill name, a non-empty description within the 1,024-character limit, and a body below the 500-line progressive-disclosure guideline.
3. The behavioral evaluation JSON parses, targets the correct skill, contains at least 27 cases, and gives every case an ID, prompt, expected output, files array, and assertions.
4. The trigger matrix parses and preserves the 8 direct-positive, 6 implicit-positive, and 10 adjacent-negative case split.
5. Relative Markdown links resolve inside the repository.
6. Markdown documents are not empty and do not contain obvious placeholder-only lines.
7. Paths shown in the README repository tree exist.
8. The character, environment, architecture, particle, mechanical, vehicle, nature, interface, and stop-motion handbooks exist and are indexed.
9. The structured prompt catalog contains at least 26 complete patterns with filled examples and failure diagnosis.

## Runtime evaluation harness

The repository also includes a dependency-free offline trigger evaluator and runtime-result validator. Run `npm test` for unit tests, `npm run evaluate:triggers -- --input <observations.jsonl>` to calculate trigger metrics from real recorded observations, and `npm run validate:runtime -- <result.json>` to validate one host compatibility record. See [runtime harness documentation](runtime-harness.md).

## Continuous integration

The GitHub Actions workflow at `.github/workflows/validate.yml` runs the same command on pushes to `main`, pull requests targeting `main`, and manual workflow dispatches.

## Scope and limits

This is a deterministic repository-integrity check, not a creative-quality judge. It cannot prove that an agent will follow the skill well, that a video model supports a particular control, or that the skill triggers correctly in every host. Those require runtime-specific tests and human review. A green CI result means the checked files and declared structures passed these rules, nothing more magical.
