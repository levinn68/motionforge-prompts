# Model Adaptation and Provider-Neutral Prompting: Technical Handbook

MOTIONFORGE keeps creative planning independent from any one generator. This prevents the knowledge base from becoming obsolete whenever a provider changes its interface, model lineup, or parameter names. The purpose of adaptation is to preserve creative intent while translating it into the real capabilities and constraints of a selected system.

## Table of contents

1. Why provider-neutral planning matters
2. The two-layer prompt architecture
3. Identify the task mode
4. Build a capability evidence record
5. Verify technical parameters
6. Translate prompt structure
7. Adapt text-to-video prompts
8. Adapt image-to-video prompts
9. First-frame and last-frame workflows
10. Reference-guided generation
11. Video editing and continuation
12. Multi-shot adaptation
13. Structured parameters versus prose
14. Negative prompts and constraints
15. Audio and synchronization
16. Model comparison
17. Capability uncertainty and source quality
18. Adapter record template
19. Worked adaptation example
20. Quality assurance and maintenance

## 1. Why provider-neutral planning matters

A creative brief should survive a change of video generator. If the creative plan is written directly in one provider's syntax, it becomes difficult to reuse and may become invalid when the provider changes its interface.

MOTIONFORGE therefore creates a master creative prompt first. The master prompt contains the scene, action, timing, camera, visual direction, continuity, ending, and audio intent. A model adapter then maps that intent to the selected generator's documented inputs.

This separation also prevents hallucinated parameters. The agent must not invent a duration field, camera control, reference slot, negative prompt field, or audio option because another model happens to support it.

## 2. The two-layer prompt architecture

**Layer A: Master creative prompt**
- Human-readable and provider-neutral.
- Contains subject, action, timing, composition, camera, visual direction, continuity, ending, and audio intent.
- Does not assume a specific API schema.
- Preserves the creative decisions even if the generator changes.

**Layer B: Model adapter**
- Uses the exact task mode and documented input fields for a selected generator.
- May split prompt text into shot prompts or structured fields.
- May map duration, aspect ratio, seed, references, or audio into separate parameters.
- Records assumptions, source information, and checked date.
- Does not silently change the creative objective.

Never contaminate the master prompt with syntax that only one provider understands.

## 3. Identify the task mode

Before adapting, identify the actual generation mode:
- Text-to-video.
- Image-to-video.
- First-frame and last-frame guided generation.
- Reference-guided generation.
- Video-to-video editing.
- Character or subject consistency workflow.
- Video extension or continuation.
- Audio-driven generation.
- Lip-sync or avatar animation.
- Video restoration or upscaling.

Different modes interpret the same prompt differently. For image-to-video, describe how the supplied image should move or evolve rather than re-describing every visible detail as if the model were starting from text alone.

## 4. Build a capability evidence record

For a selected model, gather the official documentation or interface information that applies to the exact task mode. Record the exact model identifier, provider, documentation URL, date checked, task mode, and the relevant controls.

Separate facts into:
- Verified: directly stated in official documentation or confirmed in the current interface.
- Observed: behavior tested in a real generation, but not guaranteed by documentation.
- Inferred: a reasonable interpretation that still needs validation.
- Unknown: no reliable evidence is available.

Do not promote an observed result from one prompt into a guaranteed capability. A single successful generation does not prove a feature works consistently.

## 5. Verify technical parameters

When current documentation is available, verify:
- Minimum and maximum duration.
- Supported aspect ratios.
- Output resolutions and frame rates.
- Audio generation and audio input.
- Number and type of reference images or videos.
- First-frame and last-frame support.
- Camera controls and their exact behavior.
- Negative prompt support.
- Seed and reproducibility behavior.
- Input file formats and size limits.
- Output format and download behavior.
- Content and safety restrictions.
- Commercial usage terms when relevant.

If these facts are not verified, do not state exact limits. Use a neutral note such as "check the selected model's current duration and aspect-ratio limits."

## 6. Translate prompt structure

Adaptation may require reordering, shortening, or splitting the prompt. Preserve the creative invariants:
- Subject identity.
- Main action.
- Shot structure.
- Temporal order.
- Camera intent.
- Visual hierarchy.
- Continuity constraints.
- Required exact text.
- Final state.

Some models may benefit from concise action-first prompts. Others may support structured shot descriptions or separate reference controls. Use only documented conventions. If adaptation requires changing the scene or removing a key event, explain the tradeoff.

## 7. Adapt text-to-video prompts

For text-to-video, the prompt must establish the scene from scratch. Include the subject, environment, composition, action, temporal progression, camera, lighting, materials, and final state.

Prioritize the main subject and action early. Avoid lengthy background exposition before identifying what should appear. If the sequence has several distinct camera setups, split it into separate shots unless the model is documented to support multi-shot control.

## 8. Adapt image-to-video prompts

When a user supplies a still image:
- Treat it as the starting visual state.
- Identify the intended moving elements.
- Describe motion amplitude and direction.
- Preserve static elements that should not move.
- Define camera movement separately from subject movement.
- Avoid requesting a complete scene redesign unless asked.
- State what must remain unchanged: face, clothing, logo, product shape, framing, or background.

Example: "Preserve the original subject, face, clothing, composition, and background. Animate only the loose fabric and surrounding leaves with a gentle breeze. Add a very subtle forward camera drift; do not change the subject's identity or introduce new objects."

If the user wants the face or product to remain exactly unchanged, do not promise perfect identity preservation. Explain that model behavior varies and suggest compositing or deterministic animation when fidelity is mandatory.

## 9. First-frame and last-frame workflows

When both a first frame and a last frame are available, identify the differences between them. Describe a plausible path that connects the states. Preserve subject identity, scale, screen direction, and scene continuity.

Do not assume the model interpolates every intermediate detail correctly. If the start and end frames conflict in geometry or camera position, identify the ambiguity. A clean edit or multiple shorter clips may be more reliable than a single transformation.

## 10. Reference-guided generation

When multiple references are provided, assign each reference a role:
- Subject identity.
- Environment.
- Style.
- Lighting.
- Composition.
- Target final state.

State precedence if references conflict. Do not merge conflicting logos, product versions, clothing, or facial details. Use a reference priority statement so the model knows which source controls each feature.

## 11. Video editing and continuation

For video-to-video editing, identify what should change and what should remain. Do not rewrite the entire scene if the user only wants one correction.

For continuation, inspect the final state of the source clip: subject position, movement direction, camera velocity, lighting, and environment. The continuation should begin from a compatible state. If the model cannot access the source clip's final frames or continuity controls, explain the limitation.

## 12. Multi-shot adaptation

If a model cannot reliably produce a multi-shot sequence in one generation:
1. Split the master plan into individual shot prompts.
2. Reuse a continuity block across prompts.
3. Define the start state and end state of each clip.
4. Match camera direction, palette, light, and subject scale.
5. Plan transitions in editing or a code-based engine if the generator cannot guarantee them.
6. Avoid duplicating the same action at the end of one clip and start of the next.
7. Add handles or overlap only when the editing workflow supports them.

Each shot prompt should have one dominant purpose. Use a shared continuity description rather than copying every detail into each prompt.

## 13. Structured parameters versus prose

Separate parameters from prompt text when the interface exposes them. Examples include duration, aspect ratio, resolution, frame rate, seed, reference assets, audio toggle, and output format.

Do not repeat the same parameter in conflicting ways. If the interface sets vertical output, the prose should not describe a horizontal frame. If a seed is not supported, do not invent one.

When the user asks for a copy-ready result, clearly label which text belongs in the prompt field and which values belong in the interface settings.

## 14. Negative prompts and constraints

Some systems support a dedicated negative prompt field; others do not. Verify before creating a separate field. If unsupported or unknown, express essential constraints naturally in the main prompt without pretending the interface has a negative prompt control.

Keep constraints targeted. A list of dozens of generic prohibitions can reduce attention to the intended action. Prioritize identity, text accuracy, object count, camera stability, and scene continuity when relevant.

## 15. Audio and synchronization

Verify whether the model generates audio, accepts audio input, supports dialogue, or offers lip-sync. Do not infer frame-accurate synchronization from a general audio feature.

If exact sound timing matters, generate the visual sequence and synchronize audio in post-production. Keep narration, ambience, music direction, and sound effects separate in the creative plan.

## 16. Model comparison

Do not claim one model is universally best. Compare by task:
- Motion fidelity.
- Subject consistency.
- Prompt adherence.
- Text rendering.
- Camera control.
- Reference adherence.
- Native audio.
- Duration and resolution.
- Cost and generation speed.
- Reproducibility.
- Commercial usage terms.

Always include the evaluation context and date when giving current model comparisons. Use a representative prompt and equivalent settings where possible. If the comparison uses different modes or settings, explain that the result is not a controlled test.

## 17. Capability uncertainty and source quality

Prefer official documentation for supported parameters and product behavior. Use release notes for recent changes. Treat tutorials, community posts, and user reports as secondary evidence.

When sources conflict, prefer the most recent official documentation for the exact model and task mode. Record the conflict rather than silently choosing the most convenient statement.

Do not state that a feature is unavailable merely because it is not mentioned in one page. Mark it unknown unless the documentation explicitly says it is unsupported.

## 18. Adapter record template

~~~yaml
provider: "<provider>"
model: "<exact model identifier>"
checked_at: "YYYY-MM-DD"
task_mode: "text-to-video | image-to-video | reference-to-video | edit"
documentation:
  - "<official documentation URL>"
verified_capabilities:
  duration: "<verified value or unknown>"
  aspect_ratios: []
  audio: "verified | unsupported | unknown"
  references: "<verified behavior or unknown>"
  negative_prompt: "verified | unsupported | unknown"
mapping_notes:
  prompt: "<how the master prompt maps>"
  parameters: {}
known_limitations: []
assumptions: []
~~~

Do not populate this template with guesses.

## 19. Worked adaptation example

### Creative brief
A short vertical clip of a glass perfume bottle on a dark studio surface. A strip light travels across the bottle and the camera ends on a stable hero frame. The user has not selected a model.

### Master creative prompt
"Present one black glass perfume bottle on a dark charcoal studio surface. Preserve its bottle silhouette, cap, label placement, and proportions. Begin in a centered three-quarter view. A narrow cool-white strip reflection travels from left to right across the glass, revealing its curved surface. Keep the bottle stationary. The camera performs a very slow push-in and stops before the final hero frame. End with the label facing the viewer and hold."

### Model adapter status
No model has been selected. Therefore no provider-specific syntax or technical limits are added.

### Suggested settings
Vertical composition and short duration are creative recommendations only. The user must set actual controls in the selected generator.

### Why this is correct
The creative intent is complete and portable. No model-specific feature is invented. The model adapter can be added later without rewriting the visual plan.

## 20. Quality assurance and maintenance

Before delivery, verify that the exact model and task mode are identified, official sources support any capability claims, the master prompt remains provider-neutral, the adapter preserves the creative objective, technical parameters are separated from prose, unknowns are labeled, and no undocumented syntax has been invented.

When a provider changes its interface, update the adapter record and affected model notes. Do not rewrite the entire creative handbook for a single provider change.