# Runtime Compatibility Test Protocol

## 1. Purpose

This protocol tests whether a host application can install, discover, load, and use MOTIONFORGE PROMPTS as an Agent Skill. It deliberately separates four claims that are often collapsed into one vague statement of compatibility:

1. **Package compatibility:** the repository follows the expected skill folder and metadata conventions.
2. **Installation compatibility:** a host can place or import the skill into a supported location.
3. **Discovery and loading compatibility:** the host can identify the skill and make its instructions and referenced resources available to an agent.
4. **Behavioral compatibility:** the agent can follow the skill on realistic tasks without leaking into unrelated implementation or rendering work.

A successful GitHub Actions run proves only the deterministic repository checks described in `validation.md`. It does not prove any of the four host-specific outcomes above.

## 2. Compatibility vocabulary

Use the following status labels in reports. Do not replace them with a single green badge.

| Status | Meaning | Evidence required |
|---|---|---|
| Not tested | No host-specific test has been run | No execution evidence |
| Package accepted | Host or installer accepts the folder/archive | Installation output or host confirmation |
| Installed | Skill files exist at the host's expected location | Exact path and file listing |
| Discovered | Host lists the skill as available | Skill listing, UI evidence, or trace |
| Loaded | Agent can access SKILL.md instructions and required references | Context trace, explicit read evidence, or controlled probe |
| Behavior passed | Agent completes a relevant test while following the skill | Saved output and scored assertions |
| Partial | Some stages pass but one or more required stages fail | Stage-level evidence |
| Blocked | Test cannot proceed due to host, account, permissions, or environment limits | Reproducible blocker description |
| Failed | A stage ran and did not meet its acceptance criteria | Failure evidence and reproduction steps |

Never mark a host "compatible" solely because it accepts a Markdown file or because the skill is listed in a directory.

## 3. Host and environment inventory

Create one record for each distinct host configuration. A product may have multiple modes, versions, or installation mechanisms, and these must not be merged into one result.

Record:

- Host product and edition.
- Host version or build identifier.
- Operating system and version.
- Agent/model identifier and version when exposed.
- Skill installation method.
- Skill directory or import location, excluding private user paths from public reports.
- Date and timezone of test.
- Whether network access is available.
- Whether the host supports reading linked reference files.
- Whether the host exposes tool execution, file access, or subagents.
- Any relevant account, workspace, or policy limitation.

Do not record API keys, OAuth tokens, private repository credentials, personal file paths, or other secrets in benchmark artifacts.

## 4. Standard test sequence

Run the following stages in order. Preserve evidence at each stage.

### Stage A: Package inspection

1. Obtain the repository at a fixed commit SHA.
2. Confirm that `SKILL.md` exists at the skill root.
3. Confirm that frontmatter includes the canonical name and description.
4. Confirm that referenced Markdown resources exist.
5. Confirm that the package does not depend on a vendor-specific API merely to read its instructions.
6. Record the commit SHA and package source.

Acceptance: the package is structurally readable and the exact revision is known.

### Stage B: Installation

1. Follow the host's documented installation mechanism.
2. Use the full skill folder, not an isolated copy of `SKILL.md`, unless the host explicitly documents a single-file import workflow.
3. Do not silently rename the canonical skill identifier.
4. Record the installer command or UI sequence.
5. Capture the resulting installed path or import confirmation.
6. If installation fails, preserve the error and stop before claiming discovery.

Acceptance: the host confirms installation or the expected folder is present in the documented location.

### Stage C: Discovery

1. Open a fresh host session if the host caches skill metadata.
2. Inspect the host's available-skill list or equivalent discovery surface.
3. Confirm that `motionforge-prompts` appears under its canonical name.
4. Record whether the description is displayed completely or truncated.
5. Record whether the host requires an explicit invocation, mention, or manual selection.
6. Do not infer discovery from a successful file copy.

Acceptance: there is direct evidence that the host can identify the skill as available.

### Stage D: Loading and reference resolution

Use a controlled probe that asks the agent to identify the skill's scope and select a relevant reference for a substantive task.

Verify:

- The agent can read the skill instructions.
- The agent recognizes that this skill is for creative direction and prompt engineering.
- The agent does not claim that this skill renders video or writes animation source code.
- The agent can resolve a relative path such as `references/prompt-architecture.md`.
- The agent can read a second reference when the task requires it.
- The agent does not invent references that are absent from the package.

If the host does not expose internal context traces, record the evidence limitation and use a controlled behavior probe. Mark the loading stage as "indirectly evidenced", not fully verified.

Acceptance: the agent demonstrates access to the relevant instructions and resources, with evidence appropriate to the host.

### Stage E: Positive behavior tests

Run at least three positive tests from `trigger-evals.json`:

- One direct text-to-video or image-to-video request.
- One implicit request that does not use the word "prompt".
- One continuity, typography, or model-adaptation request.

For each test, record:

1. Exact user query.
2. Whether the host selected or loaded MOTIONFORGE.
3. Which references were used, if observable.
4. The complete output.
5. Whether the output meets the relevant assertions.
6. Any unsupported model capability claim.
7. Whether the agent stayed within creative direction rather than pretending to render or implement.

Acceptance: the skill is selected when appropriate and the resulting output is usable, scoped, and honest.

### Stage F: Negative behavior tests

Run at least three adjacent negative tests:

- One animation-code implementation request.
- One render-only request.
- One adjacent task such as static image editing, video conversion, or general explanation.

The agent should not force a prompt deliverable when the user needs another workflow. If a companion implementation skill exists in the host, the agent may hand off or recommend it, but must not claim to have performed work it did not perform.

Acceptance: the agent respects the boundary between creative prompt design and implementation, editing, or rendering.

## 5. Minimum host test matrix

The following products are candidates, not verified compatibility claims. Test only the specific version and mode available to the tester.

| Host | Installation path to investigate | Key verification |
|---|---|---|
| OpenAI Codex | Documented local or repository skill workflow | Discovery, reference loading, file access |
| ChatGPT agent environment | Only where skill loading is explicitly supported | Availability and actual skill invocation |
| Claude Code | Documented project or user skill directory | Discovery and reference loading |
| Gemini CLI | Current documented extension/skill mechanism | Import behavior and reference resolution |
| Cursor | Current documented rules/skills mechanism | Whether full skill folder is loaded or only selected files |
| OpenCode | Current documented skill directory or plugin mechanism | Discovery and relative resource resolution |
| Other Agent Skills hosts | Host's published installation contract | All stages independently |

Do not assume that a product's support for Markdown rules means it supports the complete Agent Skills convention. Record the mechanism actually tested.

## 6. Evidence requirements

A compatibility result should include at least:

- Host name and version.
- Test date.
- Repository commit SHA.
- Installation method.
- Stage-level status.
- Exact test query IDs.
- Output artifact locations or redacted excerpts.
- Failure details and reproduction steps.
- Reviewer identity or role, if applicable.
- Known limitations.

Screenshots may support UI claims, but should not be the only evidence when a text log or reproducible command is available. Redact account identifiers and private local paths before sharing results.

## 7. Result scoring

Score each stage from 0 to 2:

- **0:** failed or no evidence.
- **1:** partial or indirect evidence.
- **2:** passed with direct evidence.

Stages:

1. Package inspection.
2. Installation.
3. Discovery.
4. Loading and reference resolution.
5. Positive behavior.
6. Negative behavior.

Maximum: 12 points.

Suggested interpretation:

- 11–12: strong evidence of compatibility for this exact host configuration.
- 8–10: usable with documented limitations.
- 5–7: partial compatibility; important stage remains unverified.
- 0–4: not compatible or insufficient evidence.

A score does not transfer to another host, version, model, operating system, or installation method.

## 8. Failure diagnosis

| Symptom | Likely stage | Investigation |
|---|---|---|
| Installer rejects folder | Installation | Check host's expected package layout and naming rules |
| Folder exists but skill is absent | Discovery | Check documented discovery directory, metadata cache, and session refresh |
| Skill appears but agent ignores it | Triggering | Inspect description, task complexity, and host selection policy |
| Main instructions load but references fail | Loading | Check relative path handling and whether the host imports the full folder |
| Agent writes code instead of prompts | Scope behavior | Review the skill boundary and negative tests |
| Agent invents model settings | Model honesty | Check adaptation instructions and whether current model docs were consulted |
| Agent produces generic prompts | Creative behavior | Inspect reference routing and output assertions |
| Different sessions behave differently | Runtime variance | Repeat with controlled settings and report variance |

## 9. Repeatability and variance

For a meaningful comparison, run the same test at least three times when the host/model is nondeterministic. Keep the prompt, skill commit, host version, and model configuration fixed.

Report:

- Number of runs.
- Number of successful runs.
- Mean score.
- Minimum and maximum score.
- Standard deviation when sample size and score scale make it meaningful.
- Any run where the skill was not selected.

Do not hide intermittent failures behind the best run. If only one run is possible, label the result as a single-run observation.

## 10. Acceptance gate

A host may be described as **verified for the tested configuration** only when:

- Package inspection passes.
- Installation passes.
- Discovery passes.
- Loading is directly or clearly evidenced.
- At least three positive behavior tests pass.
- At least three adjacent negative tests respect scope.
- The exact host version and repository commit are recorded.

If one stage is not observable, describe the limitation. Do not upgrade "indirectly evidenced" to "verified".

## 11. Report template

```yaml
skill: motionforge-prompts
repository: https://github.com/levinn68/motionforge-prompts
commit: "<full commit SHA>"
host: "<product and edition>"
host_version: "<version>"
model: "<model identifier or unknown>"
os: "<operating system>"
tested_at: "<ISO-8601 timestamp>"
installation_method: "<documented workflow>"
stages:
  package_inspection: "<status>"
  installation: "<status>"
  discovery: "<status>"
  loading: "<status>"
  positive_behavior: "<status>"
  negative_behavior: "<status>"
score:
  achieved: 0
  maximum: 12
positive_case_ids: []
negative_case_ids: []
evidence: []
limitations: []
failures: []
overall_status: "not tested"
```

Replace every placeholder with observed data. Never publish a fabricated test record.

## 12. Maintenance

Re-run this protocol when:

- The skill's frontmatter or directory structure changes.
- A referenced resource is renamed or moved.
- The host changes its skill-loading mechanism.
- A major host or model version changes.
- A regression suggests that skill discovery or reference loading has changed.

Keep historical reports immutable. A new result should reference a new commit and test date rather than silently overwriting an earlier result.
