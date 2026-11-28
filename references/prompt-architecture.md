# Prompt Architecture for Video and Motion Design

This reference defines a reliable structure for turning a creative brief into a generative-video prompt. It is model-neutral. The order can be adapted to a model's documented conventions, but the underlying creative information should remain intact.

## 1. The prompt is a production brief in compressed form

A video prompt must communicate more than a visual style. It must describe a scene that evolves. A strong prompt makes the relationship between subject, action, environment, camera, light, and time understandable.

Use this mental model:

```text
Intent
  -> Subject + Environment
  -> Composition + Visual Language
  -> Action + Temporal Beats
  -> Camera + Focus
  -> Lighting + Materials
  -> Continuity + Constraints
  -> Ending + Optional Audio
```

Not every prompt needs a separate sentence for every element. The structure is a checklist, not a rigid syntax.

## 2. Priority hierarchy

When prompt space is limited, prioritize in this order:

1. Main subject and its identity.
2. Main action or transformation.
3. Composition and spatial relationship.
4. Temporal progression and ending.
5. Camera movement and framing.
6. Lighting and material behavior.
7. Style, mood, palette, and atmosphere.
8. Secondary details and optional embellishments.

A prompt that perfectly describes the color grade but fails to explain the main action is not a good video prompt.

## 3. Subject definition

Describe the subject in a way that helps preserve identity:
- Type and count: one bottle, three dancers, a single vehicle.
- Distinctive shape, silhouette, color, texture, and identifying details.
- Position and orientation in the frame.
- Relationship to other objects.
- Details that must not change.

Avoid unnecessary identity details. For a product, prioritize silhouette, label, cap, proportions, and material. For a character, prioritize face, hair, clothing, body proportions, and defining accessories when continuity matters.

## 4. Environment and spatial logic

Define:
- Location and background.
- Foreground, middle ground, and background elements.
- Surface and floor relationships.
- Scale and distance.
- Atmospheric depth, haze, reflections, and shadows.
- Direction of travel and screen direction.

Use spatial language that is observable. "The object moves from the left foreground toward the center background" is more actionable than "the object moves dynamically."

## 5. Action and causality

Write actions as verbs with visible consequences. For each major action, identify:
- Actor: what moves or changes?
- Trigger: what causes the action?
- Path: where does it move?
- Dynamics: how fast, with what acceleration or easing?
- Interaction: what does it affect?
- Resolution: where or how does it stop?

Weak: "Beautiful particles and cinematic energy."

Stronger: "A narrow ring of silver particles ignites behind the bottle, spirals once around its centerline, then disperses outward and fades before the final hero frame."

## 6. Temporal structure

For a short single-shot clip, a three- or four-beat sequence is often enough:
- Establish.
- Develop.
- Accent.
- Resolve.

For multi-shot work, separate shots explicitly and give each one a purpose. Do not ask a generator to perform several unrelated camera setups in a single continuous shot.

### Example beat sheet

| Beat | Visual event | Camera | Purpose |
|---|---|---|---|
| Opening | Product emerges from shadow | Slow push-in | Establish silhouette |
| Development | Light sweeps across surface | Camera holds | Reveal material |
| Accent | Particles orbit once | Subtle arc | Add energy |
| Resolution | Particles fade, product settles | Locked hero frame | Preserve readability |

## 7. Prompt sentence order

A robust default order:

1. Shot type and subject.
2. Environment and composition.
3. Main action and temporal progression.
4. Camera movement and lens/framing feel.
5. Lighting and materials.
6. Style and atmosphere.
7. Continuity and constraints.
8. Final state.

Put critical information early. Some systems may give more weight to earlier prompt content or have practical context limits.

## 8. One shot versus multiple shots

Use one shot when:
- The subject remains in one environment.
- The action is a continuous transformation.
- The camera move is continuous and physically plausible.
- Identity and spatial continuity are critical.

Use multiple shots when:
- The scene changes location or time.
- The camera setup must change significantly.
- The story needs a distinct insert, close-up, or reaction.
- A complex action is easier to describe as separate visual units.

When writing multiple prompts, include a continuity block shared across shots:
- Subject identity.
- Wardrobe and props.
- Environment.
- Palette and lighting logic.
- Screen direction.
- What changed from the prior shot.

## 9. Negative constraints

Negative prompts are not a substitute for clear positive instructions. Use them to protect specific requirements or address likely failures.

Useful categories:
- Identity drift.
- Unwanted extra objects or people.
- Geometry deformation.
- Text corruption.
- Camera instability.
- Unwanted cuts.
- Flicker or inconsistent lighting.
- Unrequested style shifts.

Keep the list short and relevant. Some generators do not expose a separate negative prompt field. In those cases, express constraints in natural language only if the model's documented prompt behavior supports it.

## 10. Audio direction

Only include audio when relevant:
- Dialogue or narration.
- Music mood and energy.
- Ambient sound.
- Synchronized sound effects.
- Silence or no added audio.

Do not write lyrics or imitate a specific living artist. For sound effects, describe the event and acoustic character: "a short, dry metallic click as the title locks into place."

## 11. Example: transform a vague brief

**Input:** "Make a futuristic tech intro."

**Creative interpretation:** A minimal, high-contrast technology ident in which a thin luminous line traces a geometric emblem, the emblem assembles from precise metallic segments, and the camera resolves into a centered title lockup.

**Master prompt:**

"Create a short, premium technology ident on a deep charcoal background. Begin with a single fine cyan-white line suspended in darkness, centered in the frame. The line travels with controlled acceleration, tracing a precise geometric emblem. As the outline closes, brushed titanium segments slide into place along the traced paths, locking together with crisp mechanical timing. A restrained cool light sweep travels across the finished metal surfaces, revealing subtle machining marks and realistic reflections. The camera makes a slow, steady push-in and remains centered; no orbit or handheld movement. The emblem holds cleanly, then a small, understated title fades in beneath it with exact, undistorted lettering. Maintain consistent geometry, alignment, material response, and lighting throughout. End on a stable, uncluttered hero composition with generous negative space."

**Why it is stronger:** it defines the subject, sequence, materials, camera, typography, continuity, and ending. "Futuristic" is supported by concrete visual decisions instead of carrying the entire prompt.
