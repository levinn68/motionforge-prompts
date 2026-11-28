# Prompt Quality Control, Diagnosis, and Iteration Handbook

This handbook defines a repeatable method for evaluating AI video prompts before generation, diagnosing failures after generation, and revising prompts without making them longer for no reason. It is designed for subjective creative work, so combine structured scoring with visual judgment. A score helps identify weak dimensions; it does not guarantee a good result.

## Table of contents

1. Why prompt QA is necessary
2. Separate prompt quality from model capability
3. The 10-dimension review
4. Contradiction and ambiguity audit
5. Temporal continuity audit
6. Reference fidelity audit
7. Text and data accuracy audit
8. Common failure signatures
9. A disciplined revision loop
10. Prompt variants and controlled experiments
11. Evaluation notes and reporting
12. Worked diagnosis examples

## 1. Why prompt QA is necessary

A prompt can be grammatically polished and still be unusable. It may describe a beautiful still image but no temporal event, request incompatible camera movements, omit the final state, or bury the important subject beneath decoration. QA should test whether the prompt communicates an executable visual plan.

Review the prompt before generation and the resulting clip after generation. These are different tasks. Before generation, inspect clarity, coherence, timing, constraints, and suitability for the selected model. After generation, inspect what the model actually produced, including identity drift, motion artifacts, composition, and technical output.

## 2. Separate prompt quality from model capability

A weak output does not automatically prove the prompt was bad. The model may have limitations with exact typography, reference fidelity, long-duration continuity, complex object interactions, or physical simulation. Record whether a failure is:
- Prompt-caused: missing or contradictory instructions.
- Model-caused: a known weakness or unsupported feature.
- Asset-caused: poor reference quality, missing source data, or unsuitable input.
- Workflow-caused: wrong aspect ratio, frame rate, duration, or post-processing.
- Evaluation-caused: unclear success criteria or subjective mismatch.

This distinction prevents endless prompt expansion when the real solution is a different model, a better reference, a shorter shot, or deterministic compositing.

## 3. The 10-dimension review

Score each dimension from 0 to 2.

1. **Subject clarity:** 0 = unclear; 1 = identifiable but incomplete; 2 = unmistakable.
2. **Action clarity:** 0 = no observable action; 1 = vague action; 2 = concrete action with direction or result.
3. **Temporal structure:** 0 = no progression; 1 = partial sequence; 2 = clear opening, development, and ending.
4. **Composition:** 0 = undefined; 1 = partially defined; 2 = hierarchy, placement, and negative space are clear.
5. **Camera coherence:** 0 = contradictory; 1 = incomplete; 2 = one purposeful camera plan.
6. **Visual direction:** 0 = generic; 1 = some choices; 2 = concrete palette, light, material, and style.
7. **Continuity:** 0 = ignored; 1 = implied; 2 = important invariants are explicit.
8. **Constraint quality:** 0 = absent or bloated; 1 = partly relevant; 2 = concise and targeted.
9. **Model suitability:** 0 = asks for unsupported or unreliable behavior; 1 = partly adapted; 2 = task is scoped to realistic model capabilities.
10. **Final-state quality:** 0 = no endpoint; 1 = endpoint implied; 2 = stable, readable final composition.

Maximum score: 20. A score below 14 should normally trigger revision. A score of 14 or higher is not a guarantee; use the weakest dimensions to guide the next edit.

## 4. Contradiction and ambiguity audit

Read the prompt specifically looking for instructions that cannot all be true at once. Common examples:
- "Static camera" and "camera circles the subject".
- "One continuous take" and "rapid montage of five scenes".
- "Exact logo preservation" and "morph the logo into a new symbol".
- "Flat 2D vector style" and "photorealistic volumetric 3D rendering".
- "Keep the product stationary" and "rotate the product 360 degrees".
- "Text remains readable" and "letters tumble continuously in deep perspective".

Resolve contradictions by identifying the primary intention and removing the secondary instruction. If both are necessary, sequence them explicitly. For example: "The camera remains locked during the assembly. After all components lock into place, it performs a short push-in."

Ambiguity is not always bad. A creative prompt should leave room for aesthetic interpretation. But ambiguity around subject identity, movement direction, exact text, data, or final state is usually harmful.

## 5. Temporal continuity audit

Check whether the action can be followed from one state to the next. Ask:
- What is visible at the first moment?
- What causes the movement to begin?
- What changes in the scene?
- What remains constant?
- What is the main accent or event?
- How does the action resolve?
- What does the final frame contain?

For multiple objects, check whether component count, position, and relationships remain consistent. For characters, check identity, clothing, body proportions, and screen direction. For products, check logo placement, buttons, connectors, material, and geometry. For text, check spelling, reading order, and line breaks.

If the prompt contains multiple transformations, ensure each has a clear source and destination. Avoid chaining several vague morphs into one short clip.

## 6. Reference fidelity audit

When a user provides an image or video reference, list the features that must remain unchanged. These may include:
- Subject identity and silhouette.
- Proportions and component count.
- Logo, typography, and exact copy.
- Color blocking and material.
- Camera angle or layout.
- Background objects and spatial relationships.

Separate invariants from allowed changes. For example, the camera angle and lighting may change while the product's design remains fixed. Do not tell the model to preserve every aspect of a reference if the user explicitly asks to change the environment or camera.

Generative video models may not preserve tiny text, logos, or complex product details exactly. If fidelity is mandatory, use the model for motion or atmosphere and composite the exact asset in post-production.

## 7. Text and data accuracy audit

Treat exact text and numeric data as high-risk content. Verify every string against the source. Do not silently correct, paraphrase, reorder, or invent values. Specify capitalization, punctuation, line breaks, and reading order.

For charts and infographics, use source data and a deterministic rendering path when numerical accuracy matters. A generative model may produce plausible-looking but incorrect labels, axis ticks, or relationships. If the final output must be accurate, separate the creative plate from the data layer.

## 8. Common failure signatures

| Output symptom | Likely cause | First revision to try |
|---|---|---|
| Subject identity drifts | Invariants are not explicit or clip is too long | Add identity anchors and simplify action |
| Object count changes | Number and relationships are unspecified | State exact count and component roles |
| Camera jitters | Too many movement instructions | Reduce to one camera path |
| Subject barely moves | Prompt describes appearance, not action | Add a visible action with start and endpoint |
| Motion feels weightless | No acceleration, contact, or settling | Add physical timing and a stable end |
| Text is corrupted | Model cannot reliably render exact typography | Composite exact text in post |
| Background changes randomly | Environment is underspecified | Define stable background anchors |
| Particles cover the subject | Density and exclusion zones are missing | Limit particle volume and keep silhouette clear |
| Lighting flickers | Light source continuity is not defined | State fixed source direction and intensity |
| Final frame is unusable | No final composition or hold | Specify exact endpoint and hold |
| Visual style changes mid-clip | Style rules are too broad | Keep palette, material, and rendering style consistent |
| Output looks like a slideshow | No continuous motion between states | Define paths and transitions rather than only start/end images |

## 9. A disciplined revision loop

Change one major variable at a time. If a clip has weak camera movement and poor identity preservation, do not rewrite every sentence at once. First simplify the camera. Generate again. Then strengthen identity constraints if needed. This makes cause and effect easier to understand.

Recommended loop:
1. Record the output symptom in observable terms.
2. Identify the most likely cause.
3. Decide whether the cause is prompt, model, asset, or workflow related.
4. Make one targeted revision.
5. Keep all other prompt variables stable.
6. Compare the new output with the previous output.
7. Record whether the change improved the intended dimension.
8. Keep the revision only if it improves the result without damaging another important dimension.

Avoid adding a long negative prompt as a reflex. Negative constraints should address likely failure modes. Too many prohibitions can distract from the intended scene and create conflicting instructions.

## 10. Prompt variants and controlled experiments

When exploring creative directions, create distinct variants rather than superficial rewrites. Useful variant dimensions include:
- Camera: locked, push-in, orbit, tracking.
- Motion: mechanical, organic, elastic, restrained.
- Lighting: high-key, low-key, backlit, soft studio.
- Composition: centered, asymmetric, macro, environmental.
- Material: matte, polished, translucent, textured.
- Rhythm: slow reveal, sharp impact, staggered build, continuous flow.

Keep the core subject and action constant when comparing a single variable. If several dimensions change at once, the comparison cannot reveal which decision caused the difference.

Label variants by their actual difference. "A: locked camera, light sweep" is more useful than "Option 1".

## 11. Evaluation notes and reporting

A concise evaluation report should include:
- Intended result.
- Actual result.
- What worked.
- What failed.
- Likely cause.
- Revision made.
- Expected improvement.
- Remaining limitation.

Do not claim a prompt is "perfect" or guarantees a particular output. Report the evidence and the remaining uncertainty. If a model cannot reliably render a logo or exact text, state that plainly and propose a deterministic post-production step.

## 12. Worked diagnosis examples

### Example A: Product reveal looks like a random spin

**Observed result:** The product rotates continuously and never settles on the important feature.

**Likely cause:** The prompt describes rotation but does not define a reveal objective or endpoint.

**Revision:** "Keep the product stationary. Move the camera through a restrained three-quarter orbit of approximately one quarter turn, revealing the side connector. Stop with the connector visible and hold the hero frame."

**Why this helps:** It defines which thing moves, what the movement reveals, and where it ends.

### Example B: Typography is attractive but unreadable

**Observed result:** The title rotates in perspective while letters overlap and change shape.

**Likely cause:** The prompt prioritizes dimensional movement over reading.

**Revision:** "Reveal the exact title through a horizontal mask. Keep the title front-facing and stable during the reading interval. Add dimensional extrusion only as a subtle edge treatment."

**Why this helps:** It preserves legibility and reduces competing transformations.

### Example C: A reference object changes design

**Observed result:** A product's buttons and logo placement change during the clip.

**Likely cause:** The prompt asks for a broad transformation without naming the product's invariant details.

**Revision:** "Preserve the exact button count, logo location, casing proportions, connector layout, and color blocking. Change only the camera angle and lighting."

**Why this helps:** It separates allowed presentation changes from forbidden design changes.

### Example D: A process explainer invents labels

**Observed result:** The generated video contains incorrect words and inconsistent numbers.

**Likely cause:** Exact information was delegated to a generative video model.

**Revision:** Generate the background animation without text. Render labels and numbers in a deterministic graphics layer using the verified source data.

**Why this helps:** It assigns creative motion to the generative model and exact information to a reliable renderer.