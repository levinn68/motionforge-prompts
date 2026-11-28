# Production Example: Image-to-Video Preservation

## 1. Production brief

**Project:** Editorial portrait loop for a premium botanical skincare campaign  
**Generation mode:** Image-to-video  
**Duration target:** 6 seconds  
**Aspect ratio:** Match the supplied portrait  
**Primary objective:** Add restrained environmental motion while preserving the photographed person and the original composition  
**Audience impression:** Calm, tactile, natural, editorial  
**Delivery intent:** A seamless-feeling short loop for a campaign page or social placement

### User brief

> Animate this portrait so it feels like a quiet morning breeze. Only the person's loose hair and the leaves in the background should move. Keep the face, expression, skin, clothes, body pose, framing, and background layout exactly the same. Do not add anything.

### Why this is a preservation task

The input image already contains the approved art direction, subject identity, wardrobe, composition, lighting, and color grade. The generation task is not to redesign the scene. It is to introduce a small amount of believable motion without changing the photograph's authored content.

The prompt must therefore allocate motion selectively. Every instruction should reinforce one of three things:

1. Which elements are allowed to move.
2. Which elements must remain visually invariant.
3. How the permitted motion behaves over time.

## 2. Source-image inspection

Before writing the prompt, inspect the source image and record only visible facts. Do not infer identity, biography, emotion, or hidden scene details.

| Layer | Source observation | Motion policy |
|---|---|---|
| Main subject | One person in a portrait composition | Locked |
| Face | Facial features and expression are already approved | Strictly locked |
| Hair | Loose strands are visible around the head and shoulders | Gentle secondary motion |
| Clothing | Garment silhouette and folds define the portrait | Locked |
| Body | Existing pose and shoulder position | Locked |
| Background foliage | Leaves are visible behind the subject | Gentle environmental motion |
| Camera | Original framing and perspective | Locked |
| Lighting | Existing direction, contrast, and color | Stable |
| Background layout | Existing shapes and object positions | Locked |

If an element cannot be identified confidently, do not invent it. Mark it as unknown and keep it outside the motion plan.

## 3. Motion budget

Use a deliberately small motion budget. The portrait should still read as the same photograph at a glance.

### Permitted motion

- A few loose hair strands drift slightly in one consistent breeze direction.
- The ends of the hair respond with a small delay after the roots, preserving plausible follow-through.
- Background leaves sway by a few degrees with a soft, asynchronous rhythm.
- Motion eases in, reaches a restrained peak, and settles without a sudden stop.
- Hair and foliage may have slightly different phase timing so they do not move like a rigid synchronized layer.

### Prohibited motion

- No head turn, eye movement, blink, mouth movement, expression change, or facial reconstruction.
- No shoulder, torso, hand, or posture movement.
- No clothing redesign, fabric flutter, new folds, or changing garment edges.
- No new leaves, petals, particles, insects, props, or background objects.
- No camera pan, tilt, zoom, orbit, dolly, reframing, or perspective shift.
- No relighting, exposure pumping, color-grade drift, or artificial depth changes.
- No beauty retouching, skin smoothing, face sharpening, or identity reinterpretation.

### Relative motion hierarchy

1. **Hair tips:** most visible motion, but still subtle.
2. **Hair mid-lengths:** smaller delayed response.
3. **Leaf edges:** restrained movement with local variation.
4. **Everything else:** zero intentional motion.

Do not translate this hierarchy into arbitrary pixel values unless the selected tool exposes reliable motion controls. The hierarchy is a creative constraint, not a claim about a model's parameter system.

## 4. Temporal plan

| Beat | Approximate interval | Action | Continuity requirement |
|---|---:|---|---|
| Establish | 0.0–0.8 s | Hold the source composition; introduce barely visible breeze | Preserve the exact initial state |
| Motion onset | 0.8–2.2 s | Loose hair tips begin drifting; foliage starts a soft sway | No movement transfers to face or body |
| Peak | 2.2–4.2 s | Hair and leaves reach a restrained offset, with slight phase differences | Keep silhouette and scene geometry recognizable |
| Settle | 4.2–5.4 s | Motion gently decelerates | Avoid snapping back or overshooting |
| Hold | 5.4–6.0 s | Return to a near-still editorial frame | End composition remains stable |

The timings are a planning guide. They are not frame-accurate instructions unless the chosen generator supports that level of control.

## 5. Master prompt

### Copy-ready image-to-video prompt

Use the supplied image as the exact visual source and preserve its original composition. Create a subtle, realistic morning breeze that affects only the loose hair strands and the visible background leaves.

Keep the person's face, facial features, expression, eyes, skin texture, head position, body pose, shoulders, hands, clothing, garment silhouette, and all other parts of the subject unchanged. Preserve the original framing, camera perspective, background arrangement, lighting direction, exposure, color grade, and depth relationships.

Animate a few loose hair strands with a soft directional drift. Let the hair tips respond slightly more than the roots, with restrained secondary follow-through. The visible background leaves sway gently and independently, with small differences in timing so the environment feels natural rather than mechanically synchronized.

Begin almost still, let the breeze become subtly visible, reach a small natural peak, then ease back toward a quiet near-still ending. Keep the movement elegant, low amplitude, and physically plausible. The portrait must remain recognizable as the same unchanged photograph throughout the entire clip.

Do not animate the face, eyes, mouth, head, shoulders, torso, hands, clothing, or camera. Do not add objects, particles, effects, new foliage, or environmental changes. Do not alter identity, proportions, anatomy, wardrobe, background geometry, lighting, or composition. No cuts, no reframing, no zoom, no camera shake, and no scene transition.

## 6. Compact prompt variant

Use the supplied portrait as the fixed source image. Animate only a few loose hair strands and the visible background leaves with a gentle, low-amplitude breeze. Hair tips move slightly more than roots with soft delayed follow-through; leaves sway subtly with independent timing. Ease in, reach a restrained natural peak, then settle into a near-still final frame. Preserve the person's face, expression, identity, head position, body pose, clothing, framing, camera perspective, background layout, lighting, and color grade exactly. No camera movement, no new objects, no facial animation, no wardrobe changes, and no scene redesign.

## 7. Model-adaptation notes

Keep the master prompt above as the canonical creative intent. Adapt only after the target generator and its current input controls are known.

| Adapter concern | Safe handling |
|---|---|
| Image input | Use the supplied image as the source/reference input supported by the selected mode |
| Duration | Choose a supported duration near the six-second target; do not assume every model supports it |
| Aspect ratio | Prefer source-image framing when the model supports preservation |
| Motion strength | If an actual control exists, start low and test before increasing |
| Camera controls | Keep camera motion disabled or static only if the interface exposes that control |
| Negative prompt | Move prohibited changes into a negative field only if the model supports one |
| Seed | Record it when available for reproducibility, but do not promise identical outputs across model versions |

Do not invent a field name, numeric range, reference-image count, or duration limit. Verify current official model documentation or the actual interface before setting provider-specific parameters.

## 8. Failure diagnosis

| Observed failure | Likely cause | Revision |
|---|---|---|
| Face subtly changes | Model reconstructs the subject while synthesizing motion | Strengthen face and identity preservation; reduce overall motion; test a shorter clip |
| Entire head drifts | Hair motion is interpreted as head movement | Explicitly lock head position and describe hair as independent strands |
| Clothing ripples | The breeze is applied to the whole subject | State that clothing and body are static; remove broad phrases such as “the person moves in the breeze” |
| Leaves move as one flat sheet | Motion lacks local variation | Describe small independent leaf movements with restrained phase differences |
| Camera slowly pushes in | “Cinematic” language introduces unintended camera behavior | Remove ambiguous cinematic camera language and state locked framing |
| Lighting flickers | Model treats motion as a scene-wide re-render | Reinforce stable exposure, light direction, and color grade |
| Hair becomes exaggerated | Motion amplitude is underspecified or overinterpreted | Reduce the motion budget and focus on tips rather than the entire hairstyle |
| New objects appear | Generative completion adds scene details | Explicitly prohibit additions and simplify the prompt |
| Last frame jumps | The model does not preserve a stable end state | Request a gradual settle and final hold; finish in post if exact loop closure is required |

### Revision order

Change one major variable at a time:

1. Reduce motion strength or choose a lower-motion mode if supported.
2. Make the allowed moving regions more explicit.
3. Strengthen the static-region constraints.
4. Shorten the duration if drift accumulates over time.
5. Try another model or a masked/region-constrained workflow if available.
6. Use compositing or conventional animation for exact preservation.

Do not keep adding more adjectives to a failure caused by a missing capability.

## 9. Quality-control checklist

### Identity and composition

- [ ] Face remains visually consistent with the source.
- [ ] Expression and gaze remain unchanged.
- [ ] Head and body pose remain fixed.
- [ ] Clothing silhouette and details remain stable.
- [ ] Camera framing and perspective remain unchanged.
- [ ] Background layout remains consistent.

### Motion

- [ ] Only hair and foliage show intentional movement.
- [ ] Hair movement is restrained and has believable follow-through.
- [ ] Leaves do not move as one rigid sheet.
- [ ] Motion eases in and settles naturally.
- [ ] No sudden jumps, jitter, or unintended secondary motion.

### Image integrity

- [ ] No new objects or missing source objects.
- [ ] No flicker in exposure, color, or sharpness.
- [ ] No warping around the face, shoulders, or hairline.
- [ ] No visible geometry changes in the background.
- [ ] The final frame is stable enough for the intended placement.

## 10. Delivery contract

Deliver the following to the user:

1. The copy-ready master prompt.
2. A compact prompt variant when the generator has a short prompt limit.
3. A concise list of source elements that must remain fixed.
4. A note about any unverified model-specific controls.
5. A short troubleshooting path if the first generation changes the face or composition.

Never describe the output as guaranteed identity preservation. Generative video is probabilistic. If exact facial, garment, or pixel-level preservation is mandatory, recommend a masked compositing or conventional motion workflow rather than promising that prompt wording can enforce it.

## 11. Why this example is structured this way

The most important design decision is the separation between moving and invariant regions. A broad instruction such as “make the portrait come alive in a breeze” gives the model permission to reinterpret the entire scene. This example instead limits the motion budget, defines a temporal arc, and names the elements that must not change.

The prompt also separates creative intent from model controls. That keeps it portable and prevents unsupported assumptions about a particular generator. Finally, the QA checklist turns vague preservation language into observable review criteria.
