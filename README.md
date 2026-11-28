# MOTIONFORGE PROMPTS

**A vendor-neutral creative direction and prompt-engineering Agent Skill for AI video and motion graphics.**

MOTIONFORGE helps an AI agent turn a rough idea, visual reference, or production brief into a structured, detailed, temporally coherent prompt for AI video generation.

It focuses on the creative and prompt layer. The repository is designed as a deep reference library: individual handbooks explain their domains in detail, with workflows, decision rules, failure diagnosis, and complete examples. It is not intended to maximize file count through short summaries.

It covers:
- Visual direction and art direction
- Motion graphics and animated design
- Cinematic shot planning and camera language
- Kinetic typography and title sequences
- Logo reveals, transitions, and visual effects
- Text-to-video, image-to-video, and reference-guided prompting
- Prompt adaptation and quality control across video generators
- Character, environment, architectural, and procedural motion
- Mechanical systems, industrial automation, and vehicle cinematography
- Nature, wildlife, water, and weather behavior
- Interface animation, holographic HUDs, and state transitions
- Handcrafted animation, miniatures, clay, paper, and stop-motion

It does **not** replace a code-based motion engine. For executable animation code, use a separate code-oriented companion skill, **MotionForge Engine**, when that project is available.

## Universal agent compatibility

The canonical skill is written in plain Markdown with YAML frontmatter and a conventional skill directory structure. It does not call Claude APIs, require a specific model provider, or assume a particular agent runtime.

It is designed for agents and tools that can load the Agent Skills convention or import a skill folder through an equivalent mechanism, including compatible workflows in:
- OpenAI Codex and other OpenAI agent environments that support skill loading
- Claude Code and compatible Claude environments
- Gemini CLI and compatible Gemini agent workflows
- Cursor
- OpenCode
- Other Agent Skills-compatible runtimes

Compatibility is capability-based, not a promise that every product automatically discovers the skill. Some hosts require installation, configuration, or manual attachment. See [installation](#installation).

## Repository structure

```text
motionforge-prompts/
├── SKILL.md
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── package.json
├── .github/
│   └── workflows/validate.yml
├── scripts/
│   ├── validate-skill.mjs
│   ├── evaluate-trigger-results.mjs
│   └── validate-runtime-result.mjs
├── tests/
│   └── runtime-harness.test.mjs
├── references/ and library/ and templates/ and examples/
├── golden/
│   ├── README.md
│   ├── golden-cases.json
│   ├── product-reveal-premium.md
│   ├── image-to-video-preservation.md
│   └── kinetic-type-exact-copy.md
└── evals/
    ├── evals.json
    ├── trigger-evals.json
    ├── trigger-observation.schema.json
    ├── trigger-report.schema.json
    ├── trigger-observations.example.jsonl
    ├── runtime-result.schema.json
    ├── runtime-result.example.json
    ├── runtime-compatibility-matrix.md
    ├── runtime-harness.md
    ├── blind-benchmark-protocol.md
    ├── evaluation-protocol.md
    └── validation.md
```

## Installation

### Generic Agent Skills-compatible installer

If your agent supports the community `skills` installer, try:

```bash
npx skills add levinn68/motionforge-prompts
```

The installer and host determine the exact destination and discovery behavior. Check the installed skill path and ensure `SKILL.md` is discoverable by your agent.

### Manual installation

1. Clone or download this repository.
2. Copy the entire repository folder into the skill directory recognized by your agent.
3. Ensure the folder name is `motionforge-prompts` and `SKILL.md` is at its root.
4. Restart or refresh the agent session if required.
5. Ask the agent to create or refine an AI video prompt and verify that it loads MOTIONFORGE.

### Runtime-specific notes

Do not rename or rewrite the canonical `SKILL.md` to satisfy one vendor. If a host needs a wrapper, create a small host-specific adapter that points to the canonical skill. Keep the creative workflow and references shared.

## Quick example

User brief:

> Create a 10-second premium product reveal. A black glass perfume bottle floats in a dark studio, a narrow beam of light travels across the bottle, metallic particles spiral around it, and the camera ends on a clean hero shot.

MOTIONFORGE should:
1. Identify the product as the single hero subject.
2. Define the dark studio, black glass, metallic accents, and controlled light.
3. Sequence the reveal into opening, light sweep, particle orbit, and final hero hold.
4. Specify a deliberate camera push-in and avoid conflicting camera instructions.
5. Protect bottle geometry, label legibility, and object continuity.
6. Produce a complete master prompt and only then adapt it to a selected generator.

## Design philosophy

- **Model-neutral first:** the creative brief remains portable.
- **Temporal clarity:** describe what happens, not just what the frame looks like.
- **Continuity by design:** protect subjects, props, text, and spatial logic.
- **Useful constraints:** avoid bloated negative prompts.
- **Honest adaptation:** distinguish verified model controls from suggestions.
- **Progressive disclosure:** keep the main skill focused and load detailed references only when needed.

## License

The original written material in this repository is provided under **Creative Commons Attribution 4.0 International (CC BY 4.0)**. See [LICENSE](LICENSE). Any third-party references or assets retain their own licenses and are not relicensed by this repository.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md). Contributions should add practical creative knowledge, reusable prompt patterns, clear examples, or meaningful evaluations. Avoid shallow prompt dumps and unverified claims about model features.


## Expanded creative prompt library

Four new domain handbooks extend the prompt bank with complete decision systems and copy-ready recipes:

- **Character performance:** identity locks, acting intention, gaze choreography, weight transfer, hand-object contact, camera relationship, and five ready-to-adapt performance prompts.
- **Environment and worldbuilding:** functional location design, spatial anchors, material aging, lighting architecture, weather continuity, and five complete environment prompts.
- **Architecture and spatial motion:** massing invariants, facade grids, perspective discipline, architectural camera grammar, material studies, and five copy-ready architectural prompts.
- **Particles and dynamics:** population hierarchy, sources and sinks, motion fields, swarms, trails, fluid-like behavior, loop continuity, and eight complete procedural prompts.

The reusable pattern catalog has also grown from 10 to 18 structured patterns, adding character discovery, grounded walking, weather arrival, facade parallax, particle convergence, layered orbital fields, liquid ribbon flow, and spatial threshold reveals. Every new pattern includes required inputs, invariants, temporal phases, a prompt skeleton, a filled example, adaptation guidance, failure diagnosis, review checks, and a fallback.

## Expanded domain handbooks

Five additional deep handbooks broaden the library into mechanical and industrial motion, automotive cinematography, nature and wildlife, UI and holographic interface animation, and handcrafted stop-motion. Each handbook includes domain-specific decision rules, copy-ready prompt recipes, continuity requirements, failure diagnosis, review criteria, and deterministic production fallbacks. The new material adds 28 structured prompt patterns in total, including linear actuation, robotic pick-and-place, vehicle tracking and pass-by, layered wind, wildlife action, UI state transitions, tracked HUD overlays, stop-motion poses, and miniature camera reveals.

Three worked examples show how to turn those principles into complete production briefs: a robotic automation cell, a three-shot automotive commercial, and a holographic interface activation sequence.

## Deep reference handbooks

The repository is built around substantial domain references. The core handbooks now cover:

- **Motion disciplines:** 2D, 3D, cinematic, infographic, kinetic typography, logo animation, product cinematography, transitions and VFX.
- **Production foundations:** prompt architecture, camera movement, visual design, motion physics and timing, sound design.
- **Reliability:** image-to-video continuity, abstract motion systems, prompt debugging, quality control, and a behavioral evaluation protocol.
- **Portability and maintenance:** model adaptation, agent runtime portability, prompt-library schema and editorial standards.

The detailed references explain not only what to prompt, but why a technique works, how to choose it, when not to use it, what can fail, how to revise it, and how to assess the result.

File count is not a quality metric. A new file is justified only when it owns a distinct subject and can be loaded independently without duplicating existing material.

## Evaluation coverage

The 27-case behavioral evaluation set covers product reveals, image-to-video preservation, exact typography, camera choreography, factual explainers, transitions, model capability uncertainty, sound direction, multi-shot continuity, implementation boundaries, missing data, prompt compression, logo fidelity, procedural motion, advanced typography, style selection, reusable patterns, character mechanics, environment coherence, architectural camera discipline, particle causality, mechanical actuation, robotic pick-and-place, vehicle tracking, nature and wildlife motion, UI state integrity, and stop-motion material cadence. A 8-6-10 trigger matrix covers direct positive, implicit positive, and adjacent negative prompts. The runtime compatibility protocol and blind benchmark procedure define how to gather host-specific and comparative evidence. These are test procedures and datasets, not proof of runtime compatibility or guaranteed generation quality.

## Golden output library

The `golden/` directory contains complete reference deliverables for premium product reveals, constrained image-to-video animation, and exact-copy kinetic typography. Each case includes the original brief, interpretation, full copy-ready output, temporal or motion specification, continuity constraints, production caveats, acceptance assertions, a human-review rubric, common failure patterns, and a rationale. The machine-readable `golden-cases.json` index is checked by the repository validator. These exemplars calibrate review; they are not claims of model reproducibility.

## Automated repository validation

A dependency-free Node.js toolchain checks skill metadata, evaluation JSON, trigger-matrix coverage, golden-library integrity, local Markdown links, runtime observation formats, and runtime-result consistency. Unit tests exercise the evaluation engine and its edge cases.

Run it locally with:

```bash
npm test
npm run evaluate:triggers -- --input evals/my-observations.jsonl --output reports/trigger-report --format both
npm run validate
```

GitHub Actions runs the unit suite and structural validation on pushes, pull requests, and manual dispatches. See [runtime harness](evals/runtime-harness.md) for recording real host observations and generating reports. See [validation documentation](evals/validation.md), [runtime compatibility protocol](evals/runtime-compatibility-matrix.md), and [blind benchmark protocol](evals/blind-benchmark-protocol.md) for test scope and evidence rules. A passing structural check is not a substitute for agent-runtime testing or human evaluation.


## Golden output benchmarking

The golden benchmark protocol defines a six-dimension human scorecard: brief fidelity, temporal clarity, visual specificity, continuity control, feasibility and honesty, and copy readiness. Critical defects override the numeric average and fail the review gate. The offline evaluator validates and aggregates review records; it does not use an LLM to grade creative output.

Run it with:

```bash
npm run evaluate:golden -- --input evals/my-reviews.jsonl --output reports/golden-review --format both
```

The checked-in example is synthetic and exists only to exercise the tool. See [golden benchmark protocol](evals/golden-benchmark-protocol.md).

## Release integrity

The release manifest defines the canonical entrypoint, required files, version, and compatibility claim. Generate and verify a SHA-256 manifest with:

```bash
npm run release:manifest -- --write
npm run release:manifest -- --check
```

The checksum manifest is generated from the exact candidate tree and is not committed by CI. See [release checklist](release/checklist.md). Release integrity does not certify host compatibility; that still requires real host-specific evidence.


## Expanded creative production handbooks

The creative reference layer now includes dedicated handbooks for story structure and visual narrative, shot grammar and screen direction, lighting and material response, compositing and VFX language, and the full prompt production workflow from brief intake to handoff. The domain library also includes motion brand systems and scientific/data explainers. These documents deepen the actual decision process used to build a visual plan, not simply add more prompt snippets.


## Reusable production resources

The repository includes a storyboard and shot-plan template, a motion design system brief, a pattern library for common narrative structures, and a creative decision matrix for selecting mechanisms based on audience intent. They help turn the creative handbooks into repeatable working documents and structured deliverables.


## Advanced motion and prompt patterns

The advanced reference layer now covers procedural fields, morphing, fluid-like motion, layered systems, kinetic typography, and a practical motion-style taxonomy. The structured prompt catalog adds ten reusable patterns with selection criteria, required inputs, protected invariants, temporal sequences, copy-ready skeletons, filled examples, adaptation notes, failure diagnosis, review checks, and deterministic fallbacks.

Catalog: [patterns/README.md](patterns/README.md) · [Machine-readable catalog](patterns/catalog.json) · [Catalog schema](patterns/catalog.schema.json)
