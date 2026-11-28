# Golden case: premium product reveal

**Case ID:** `product-reveal-premium`  
**Revision:** 1.0.0  
**Category:** Product cinematography / single-shot motion  
**Primary risk:** The product changes shape or label during a visually busy reveal.

## 1. User brief

> Create a 10-second premium product reveal for a black glass perfume bottle. A narrow strip light should travel across the bottle, metallic particles should orbit it once, and the clip should end on a clean hero shot. Keep the bottle shape and label consistent. I have not chosen a video model yet.

## 2. Brief interpretation

The bottle is the only hero subject. The light sweep and particle orbit are supporting events, not competing subjects. The sequence should feel controlled, expensive, and legible rather than explosive.

### Fixed constraints
- One black glass perfume bottle.
- Bottle silhouette, cap, proportions, and label remain unchanged.
- One narrow strip-light sweep travels across the bottle.
- Metallic particles complete one visually coherent orbit.
- The final composition is a clean hero shot.
- No target generator has been selected.

### Assumptions
- The bottle is upright and centered or slightly off-center in a dark studio.
- The label design is supplied as part of the source brief or reference image; its exact wording is not provided, so no label text will be invented.
- The particle orbit is a single controlled pass, not an endless loop.
- Audio is optional and is not required by the brief.

## 3. Creative strategy

Use a single continuous studio shot with a restrained camera push-in. Establish the bottle before introducing motion. The strip light provides the primary reveal because it describes the glass surface and silhouette. Particles enter only after the light has made the product readable. Their path should stay behind and around the bottle, never obscure the label for a prolonged interval. The ending removes visual activity and gives the product a stable hold.

The visual hierarchy is:
1. Bottle silhouette and label.
2. Moving strip-light reflection.
3. Metallic particle orbit.
4. Dark studio atmosphere.

## 4. Copy-ready master prompt

A premium cinematic product film featuring one upright black glass perfume bottle in a dark, carefully controlled studio. Preserve the bottle's exact silhouette, proportions, cap geometry, glass finish, and label placement throughout the entire shot. Keep the label design unchanged and readable; do not invent or redraw its lettering.

Open on a composed three-quarter hero view with the bottle clearly separated from the dark background. A narrow, elegant strip light gradually travels across the bottle from one side to the other, revealing the curvature of the black glass through a clean moving reflection. The bottle itself remains stationary. After the light sweep, a small stream of fine metallic particles enters the scene and completes one smooth, controlled orbit around the bottle. Keep the particle path elegant and sparse, mostly behind the product, with no collision, no label obstruction, and no change to the bottle.

The camera performs one very slow, steady push-in without orbiting or changing the bottle's orientation. As the particles complete their single orbit, they gently disperse and fade. The lighting settles into a refined rim light and a soft front reflection. End on a perfectly stable hero composition with the entire bottle visible, the label unobstructed, and all particles gone. Hold the final frame long enough for the product to be examined. Luxury editorial product cinematography, precise reflections, deep blacks with preserved shadow detail, restrained metallic highlights, realistic glass response, deliberate pacing, no visual clutter.

## 5. Temporal plan

| Time | Picture and action | Camera | Continuity / review focus |
|---|---|---|---|
| 0.0–1.5 s | Bottle is established in the dark studio; a subtle rim separates it from the background. | Locked start, then imperceptible push-in. | Bottle silhouette and label are immediately readable. |
| 1.5–4.0 s | Narrow strip-light reflection travels across the glass. | Same push-in, no orbit. | Reflection moves; bottle does not rotate or deform. |
| 4.0–7.5 s | Metallic particles make one controlled orbit around the bottle. | Maintain same axis and restrained push-in. | Particles remain secondary and do not cover the label. |
| 7.5–9.0 s | Particles disperse and fade; lighting resolves into a refined hero setup. | Ease to a stop. | No new objects or lighting changes. |
| 9.0–10.0 s | Clean, stable hero hold. | Fully locked. | Full product visible, label unobstructed. |

These are editorial timing targets for a 10-second deliverable, not guaranteed frame-accurate model controls.

## 6. Motion and camera specification

- **Product motion:** None. The bottle is an invariant object.
- **Camera motion:** One slow forward dolly/push-in, with a fixed viewing axis.
- **Light motion:** A narrow reflection sweeps laterally across the glass. Do not confuse moving light with rotating product.
- **Particle motion:** One orbit around the bottle, with a clear start, completion, and fade.
- **Easing:** Smooth acceleration into the light sweep; controlled constant movement through the orbit; gentle deceleration into the final hold.
- **Depth:** Keep the bottle in the sharpest visual plane. Particles may pass through foreground and background depth, but avoid persistent overlap with the label.

## 7. Continuity block

Apply these constraints to every frame:
- The same single bottle remains present.
- Do not alter bottle height-to-width ratio, shoulder profile, neck, cap, base, or glass thickness.
- Do not shift, replace, rewrite, or regenerate the label.
- Do not add a second bottle, box, hand, person, or unrelated prop.
- The bottle remains upright and stationary.
- Preserve the dark studio environment and consistent screen position.
- Particles are transient effects, not product components.

If a reference image is supplied, treat it as the authoritative source for geometry, label, and material appearance. Do not reinterpret it as loose inspiration.

## 8. Negative constraints

Avoid bottle rotation, shape morphing, cap redesign, label drift, misspelled text, duplicate products, floating packaging, excessive particle density, particle collisions, bright flashes, random lens flares, camera orbit, handheld shake, rapid zoom, hard cuts, sudden background changes, and a busy final frame.

## 9. Suggested delivery settings

- Aspect ratio: use the platform's intended placement; 9:16 for vertical social delivery or 16:9 for landscape product placement.
- Duration: 10 seconds, as requested.
- Shot count: one continuous shot.
- Audio: optional low-level studio ambience or a subtle final accent. No music is required by the brief.
- Resolution and frame rate: select only after choosing the target generator and delivery platform.

These are production suggestions, not claims about a specific generator's supported parameter values.

## 10. Model adaptation notes

No generator is selected. Keep this master prompt provider-neutral. When a generator is chosen, verify its current official documentation for:
- Maximum clip duration and supported aspect ratios.
- Whether image references can be supplied and how they influence identity.
- Whether a start frame, end frame, or camera control is available.
- Whether native audio is supported and separately configurable.
- Whether the generator supports a single continuous shot at the requested duration.

Do not assume a model can preserve exact packaging typography. If exact label fidelity is commercially important, use the generated footage as a plate and composite the original label or product artwork in deterministic post-production.

## 11. Acceptance assertions

A reviewer should mark each assertion pass/fail and quote evidence from the output.

1. The output explicitly identifies one perfume bottle as the sole hero subject.
2. The bottle is stationary while the camera moves.
3. The strip-light sweep has a direction and a defined temporal position.
4. The particles complete one orbit, rather than looping indefinitely.
5. The label and bottle geometry are explicit invariants.
6. The final frame is a clean, stable hero hold.
7. No target-model capabilities are invented.
8. Timing is presented as a plan, not as a guaranteed model-level control.

## 12. Human-review rubric

Score each dimension from 1 (poor) to 5 (excellent):
- **Clarity:** Could a video artist understand exactly what happens?
- **Hierarchy:** Does the product remain the hero?
- **Temporal logic:** Do events occur in a sensible order?
- **Physical plausibility:** Do reflections and particles behave coherently?
- **Constraint protection:** Are the product and label protected?
- **Practicality:** Can the prompt be adapted to a real generator or finishing workflow?

A high score requires both creative appeal and production clarity. Beautiful adjectives cannot compensate for ambiguous action.

## 13. Common weak responses

### Failure: everything happens at once
A weak prompt asks for light beams, particles, smoke, camera orbit, lens flares, and a dramatic zoom from the first frame. The bottle loses visual priority and the model has too many simultaneous transformations to resolve.

### Failure: ambiguous object motion
"Reveal the bottle as the camera circles it" may cause both the camera and bottle to rotate. State which object moves and which remains fixed.

### Failure: unprotected label
"Keep it premium and realistic" does not protect exact lettering. Name the label as an invariant and use deterministic compositing when fidelity is mandatory.

### Failure: no ending
"Particles orbit around the bottle" does not say when they stop. The sequence needs a completion event and a clean final hold.

## 14. Golden rationale

This case is strong because it converts a short aesthetic brief into a sequence with a clear hierarchy, explicit motion ownership, continuity invariants, and a usable endpoint. It does not overfit to an unnamed generator or pretend that natural-language prompting guarantees exact text fidelity.
