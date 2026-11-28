# Prompt Architecture for Video and Motion Design

## Table of contents

1. The prompt is a production brief in compressed form
2. Priority hierarchy
3. Subject definition
4. Environment and spatial logic
5. Action and causality
6. Temporal structure
7. Prompt sentence order
8. One shot versus multiple shots
9. Negative constraints
10. Audio direction
11. Example: transform a vague brief
12. Resolve ambiguity without interrogating the user
13. Prompt length and information priority
14. Single-shot prompt architecture
15. Multi-shot prompt architecture
16. Continuity block design
17. Exact text, numbers, and brand assets
18. Prompt handoff and production notes
19. Final prompt architecture review
20. Advanced worked example: multi-shot product sequence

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


## 12. Resolve ambiguity without interrogating the user

Not every missing detail deserves a question. Ask only when the answer changes the creative direction, factual correctness, identity preservation, or technical feasibility.

Use safe defaults for reversible choices such as a restrained camera move, a neutral background, or a conventional shot structure. State those assumptions briefly. Ask for clarification when the subject, exact text, source data, target model, or reference priority is materially unclear.

A useful decision test:
- Would two reasonable interpretations produce meaningfully different videos?
- Could the wrong assumption damage a required identity, fact, or brand asset?
- Can the missing value be safely represented as a placeholder?
- Is the choice easy to revise later?

If the choice is low-impact, proceed. If it is high-impact, ask one direct question.

## 13. Prompt length and information priority

A longer prompt is not automatically more precise. Length should follow complexity. A simple image animation may need only a few sentences. A multi-shot brand film may need separate shot prompts, a continuity block, audio notes, and model adaptation.

When reducing a prompt, preserve:
1. Subject identity.
2. Main action.
3. Temporal order.
4. Camera intent.
5. Required visual style.
6. Critical continuity constraints.
7. Final state.

Remove repeated adjectives, unrelated visual effects, and constraints that do not address a real risk. Do not remove a rationale if it explains a non-obvious decision that prevents a predictable failure.

## 14. Single-shot prompt architecture

A single-shot prompt should identify one continuous scene and one dominant camera plan. Describe the initial composition, main action, any secondary movement, and final state.

Do not hide a sequence of separate camera setups inside phrases such as "cinematic montage" or "dynamic camera". If the camera changes position in a way that would require an edit, split the work into multiple shots.

## 15. Multi-shot prompt architecture

For a multi-shot sequence, create:
- A project-level visual direction.
- A continuity block.
- A numbered shot list.
- A prompt for each shot.
- Transition or cut logic.
- Audio continuity notes where relevant.
- A final sequence-level quality check.

Each shot should have one primary purpose. The continuity block should preserve identity, environment, palette, lighting, screen direction, and important props. Shot-specific instructions should describe only what changes.

## 16. Continuity block design

A continuity block is a compact set of invariants reused across shots. It should contain only details that must remain stable.

Example:
"Continuity: one red motorcycle with the same fuel tank shape, black seat, silver exhaust, and white side decals. Preserve the same rider helmet and jacket. The motorcycle travels left to right. Maintain overcast daylight and a cool neutral grade. Do not change the motorcycle model or add accessories."

Do not repeat a huge description if the model already receives the same reference image or asset in every shot. Keep the block useful and concise.

## 17. Exact text, numbers, and brand assets

Treat exact text, data, and logos as high-risk information. Preserve source spelling, punctuation, capitalization, units, and order. Do not silently repair or invent values.

If the generator cannot reliably render the required content, write the prompt for the visual plate and state that exact text or data should be composited afterward. The user should know which parts are expected to be generated and which parts require deterministic rendering.

## 18. Prompt handoff and production notes

A prompt handoff should include enough context for another agent or production tool to continue without reinterpreting the creative intent.

Include:
- Project objective.
- Target aspect ratio and approximate duration.
- Shot count and shot purpose.
- Master creative prompt.
- Continuity constraints.
- Required reference assets.
- Suggested settings and unverified controls.
- Audio direction.
- Known risks and post-production tasks.

Separate required instructions from optional creative suggestions. Do not mix technical settings into the prompt body when the generator exposes them as independent controls.

## 19. Final prompt architecture review

Before delivery, ask:
- Does the first sentence identify the shot and subject?
- Is the main action visible and causally described?
- Does the sequence have an opening, development, and resolution?
- Is the camera move physically and compositionally coherent?
- Are visual style and materials specific enough?
- Are invariants separated from allowed changes?
- Is exact text or data protected?
- Is the final state defined?
- Are model-specific claims supported?
- Can another creator understand the intended result without guessing?

## 20. Advanced worked example: multi-shot product sequence

### Brief
Create a short film for a precision mechanical watch. The sequence should show the whole watch, reveal the crown and side finishing, then finish on a frontal hero composition. Preserve the dial markings and logo.

### Project direction
Use a restrained dark studio with a charcoal background, controlled cool-white strip reflections, and a premium technical mood. Keep the watch design exact. The camera should reveal the watch rather than making the watch spin randomly.

### Continuity block
"Use the same steel watch in every shot. Preserve case diameter, bezel markings, dial layout, hands, crown, bracelet links, logo, and all visible proportions. Maintain a dark charcoal studio, cool-white controlled highlights, and a consistent neutral color grade."

### Shot 1: establish
"Begin with a stable front three-quarter hero view of the watch. Keep the dial large enough to read and the logo facing camera. The camera makes a subtle slow push-in and stops. No object rotation."

### Shot 2: detail
"Cut to a close-up of the right side of the watch. Keep the watch stationary. A narrow reflection travels across the brushed steel case and crown, revealing the machining finish. Preserve the crown teeth and case geometry. Keep the background dark and uncluttered."

### Shot 3: final hero
"Return to a clean frontal composition. The watch remains stationary while the camera makes a very small final push-in. Keep dial markings and logo undistorted. Hold the final frame without additional effects."

### Why this architecture works
Each shot has one job. The continuity block protects the object. Camera movement is separated from object movement. The final shot prioritizes exact information rather than adding another transformation.
