# Model Adaptation and Provider-Neutral Prompting

MOTIONFORGE keeps the creative plan independent from any one generator. This prevents the knowledge base from becoming obsolete whenever a provider changes its interface or model lineup.

## 1. Two-layer prompt system

Maintain two layers:

**Layer A: Master creative prompt**
- Human-readable and provider-neutral.
- Contains subject, action, timing, composition, camera, visual direction, continuity, ending, and audio intent.
- Does not assume a specific API schema.

**Layer B: Model adapter**
- Uses the exact task mode and documented input fields for a selected generator.
- May split prompt text into shot prompts or structured fields.
- May map duration, aspect ratio, seed, references, or audio into separate parameters.
- Must record assumptions and source information.

Never contaminate the master prompt with syntax that only one provider understands.

## 2. Identify the task mode

Before adapting, identify:
- Text-to-video.
- Image-to-video.
- First-frame / last-frame guided generation.
- Reference-guided generation.
- Video-to-video editing.
- Character or subject consistency workflow.
- Video extension or continuation.
- Audio-driven or lip-sync generation.

Different modes may interpret the same prompt differently. For image-to-video, describe how the supplied image should move or evolve rather than re-describing every visible detail as if the model were starting from text alone.

## 3. Verify capabilities

When current documentation is available, verify:
- Maximum and minimum duration.
- Supported aspect ratios and resolutions.
- Whether audio can be generated.
- Number and type of reference images or videos.
- Whether first/last frames are supported.
- Whether camera controls are structured parameters or prompt-only guidance.
- Whether negative prompts are supported.
- Content and safety restrictions.
- Input file formats and size limits.

If these facts are not verified, do not state exact limits. Use a neutral note such as "check the selected model's current duration and aspect-ratio limits."

## 4. Adapt without changing intent

Preserve:
- Subject identity.
- Main action.
- Shot structure.
- Temporal order.
- Camera intent.
- Visual hierarchy.
- Continuity constraints.
- Required exact text.

You may simplify wording, reorder information, or split a sequence into separate clips when the target model benefits from it. Explain any meaningful change.

## 5. Image-to-video guidance

When a user supplies a still image:
- Treat it as the starting visual state.
- Identify the intended moving elements.
- Describe motion amplitude and direction.
- Preserve static elements that should not move.
- Define camera movement separately from subject movement.
- Avoid requesting a complete scene redesign unless asked.
- State what must remain unchanged: face, clothing, logo, product shape, framing, or background.

Example: "Preserve the original subject, face, clothing, composition, and background. Animate only the loose fabric and surrounding leaves with a gentle breeze. Add a very subtle forward camera drift; do not change the subject's identity or introduce new objects."

## 6. Multi-shot adaptation

If a model cannot reliably produce a multi-shot sequence in one generation:
1. Split the master plan into individual shot prompts.
2. Reuse a continuity block across prompts.
3. Define the start state and end state of each clip.
4. Match camera direction, palette, light, and subject scale.
5. Plan transitions in editing or in a code-based engine if the generator cannot guarantee them.

## 7. Model comparison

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
- Commercial usage terms.

Always include the evaluation context and date when giving current model comparisons.

## 8. Adapter record template

```yaml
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
```

Do not populate this template with guesses. Use "unknown" where evidence is missing.
