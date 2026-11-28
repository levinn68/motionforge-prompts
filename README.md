# MOTIONFORGE PROMPTS

**A vendor-neutral creative direction and prompt-engineering Agent Skill for AI video and motion graphics.**

MOTIONFORGE helps an AI agent turn a rough idea, visual reference, or production brief into a structured, detailed, temporally coherent prompt for AI video generation.

It focuses on the creative and prompt layer:
- Visual direction and art direction
- Motion graphics and animated design
- Cinematic shot planning and camera language
- Kinetic typography and title sequences
- Logo reveals, transitions, and visual effects
- Text-to-video, image-to-video, and reference-guided prompting
- Prompt adaptation and quality control across video generators

It does **not** replace a code-based motion engine. For executable animation code, use the companion project **FRAMECRAFT**.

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
├── references/
│   ├── prompt-architecture.md
│   ├── camera-motion.md
│   ├── visual-design.md
│   ├── model-adaptation.md
│   └── quality-control.md
├── library/
│   ├── 2d-motion.md
│   ├── 3d-motion.md
│   ├── kinetic-typography.md
│   └── transitions-vfx.md
├── templates/
│   ├── creative-brief.md
│   └── prompt-delivery.md
└── evals/
    └── evals.json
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
