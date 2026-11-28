# Golden case: image-to-video preservation

**Case ID:** `image-to-video-preservation`  
**Revision:** 1.0.0  
**Category:** Image-to-video / constrained animation  
**Primary risk:** The generator redesigns the portrait instead of animating only the requested regions.

## 1. User brief

> I uploaded a portrait. Animate only the hair and leaves moving gently in the wind. Keep the person's face, clothes, pose, framing, and background unchanged. Give me a prompt for image-to-video.

## 2. Source-of-truth interpretation

The uploaded image is the authoritative first frame and visual reference. The task is not to create a new portrait, beautify the subject, change the environment, or add cinematic camera movement. It is a constrained animation of two permitted regions.

### Permitted motion
- Hair moves gently in response to a soft, consistent breeze.
- Visible leaves move subtly in the same general wind direction.

### Invariants
- Face identity, facial expression, eyes, nose, mouth, skin appearance, and head shape.
- Clothing, accessories, body pose, and body proportions.
- Camera framing, crop, perspective, and background layout.
- Existing objects, colors, and lighting, except for natural micro-variation caused by the moving hair and leaves.

### Assumptions
- The source image is a single still portrait.
- Wind is gentle rather than storm-like.
- No camera move is requested.
- The image does not identify which individual regions of hair or which leaves are visible. The prompt therefore refers only to visible strands and visible leaves.

## 3. Creative strategy

Use a near-static shot. The hair should move as a connected mass with small secondary strand motion, not as independent ribbons. Leaves should sway slightly with a shared wind direction and restrained amplitude. The motion should be asynchronous enough to feel natural, but not chaotic. The face and all non-permitted regions should remain visually stable.

The most important control is the motion budget: only two classes of pixels are allowed to change meaningfully. The prompt should not ask for cinematic camera movement because that would change the framing and create a second source of motion.

## 4. Copy-ready image-to-video prompt

Animate the supplied portrait while preserving it as the exact visual source. Treat the original image as the authoritative composition and first-frame reference. Make only two subtle environmental movements: the person's visible hair responds gently to a soft breeze, and the visible leaves sway slightly in the same general wind direction.

Hair movement should be natural and physically restrained. The main hair shape remains consistent while a few loose strands shift softly and settle. The leaves make small, slow swaying movements with delicate variation between individual leaves. Both motions should feel caused by one gentle, steady breeze. Keep the movement calm and continuous, with no sudden gusts.

Everything else remains unchanged: preserve the person's facial identity and expression, face shape, eyes, nose, mouth, skin appearance, clothing, accessories, body position, pose, proportions, camera angle, crop, framing, perspective, background, existing objects, and original lighting. Do not add or remove anything. Do not beautify, retouch, age, stylize, or reinterpret the person. Do not move the camera, zoom, pan, tilt, orbit, or change focus. Maintain the original photographic look and composition throughout. End with the hair and leaves gently settling while the portrait remains identical in all other respects.

## 5. Motion budget

| Region | Allowed movement | Amplitude | Timing |
|---|---|---|---|
| Main hair mass | Slight coherent sway | Low | Continuous, gentle |
| Loose hair strands | Small secondary drift | Very low | Slightly delayed relative to main hair |
| Visible leaves | Small branch/leaf sway | Low | Continuous, same broad wind direction |
| Face and head | None | Zero intended change | Static |
| Clothing and body | None | Zero intended change | Static |
| Background and camera | None | Zero intended change | Static |

The table describes intended behavior. Generative systems may still introduce unintended pixel changes; the prompt cannot guarantee perfect region locking.

## 6. Camera and composition lock

- Preserve the source crop and aspect ratio.
- Keep the camera position and perspective fixed.
- Do not introduce parallax or simulated depth.
- Do not add rack focus, zoom, handheld motion, or reframing.
- Do not shift the subject to create negative space.
- Do not extend or replace the background.

If the tool provides masks, motion brushes, region controls, or camera-lock controls, use them to restrict motion to the hair and leaves. Verify their exact names and behavior in the selected tool's current documentation. Do not invent parameter syntax.

## 7. Negative constraints

No facial movement, no blinking unless already present in the source motion plan, no expression change, no head turn, no body movement, no clothing flutter, no accessory movement, no background animation, no new objects, no additional people, no camera movement, no zoom, no crop change, no relighting, no skin retouching, no hairstyle redesign, no wind gusts, and no exaggerated hair motion.

## 8. Suggested settings and workflow

- Mode: image-to-video or reference-guided animation.
- Duration: short, typically 4–6 seconds for a subtle loop or atmospheric movement, unless the target tool imposes another range.
- Camera: static or locked, if an actual control exists.
- Motion strength: low, if the target tool exposes a documented control.
- Region controls: apply masks to hair and leaves when available.
- Looping: optional; if requested, ensure the first and last states are visually compatible.

These are general recommendations, not verified parameter names or guarantees for any specific model.

## 9. Production fallback

If the selected generator cannot preserve the face and background reliably:
1. Create a mask for the hair and leaves.
2. Generate or construct motion only within those regions.
3. Composite the animated regions over the untouched source portrait.
4. Inspect edges, hair wisps, occlusion boundaries, and any mask halos.
5. Keep the original image as the base layer so the face, clothing, and background remain deterministic.

This fallback may require manual rotoscoping or compositing. It is preferable to claiming that a prompt alone can guarantee identity preservation.

## 10. Acceptance assertions

1. The prompt names hair and visible leaves as the only permitted moving regions.
2. The face and expression are explicitly preserved.
3. Clothing, pose, body proportions, framing, and background are explicitly preserved.
4. The camera is locked and no reframing is introduced.
5. Wind direction and intensity are coherent and restrained.
6. The prompt does not add new subjects, props, or environmental events.
7. Tool-specific mask or motion controls are conditional on documented availability.
8. A deterministic compositing fallback is offered for strict preservation requirements.

## 11. Human-review rubric

Score 1–5:
- **Source fidelity:** Does the output treat the uploaded image as authoritative?
- **Motion isolation:** Are permitted and prohibited regions unmistakable?
- **Naturalism:** Does the movement feel like one gentle wind event?
- **Camera discipline:** Does the prompt avoid unintended camera movement?
- **Practical fallback:** Does it explain what to do if the model cannot isolate motion?

## 12. Common weak responses

### Failure: prompt describes a new scene
"Create a beautiful cinematic portrait in a forest" changes the task from constrained animation to image generation.

### Failure: vague preservation language
"Keep the person the same" is weaker than listing the face, expression, clothing, pose, crop, and background as invariants.

### Failure: camera motion sneaks in
A slow push-in may sound attractive, but it violates the user's unchanged framing requirement.

### Failure: exaggerated wind
Flying hair and dramatically shaking branches exceed the requested gentle movement and can distort the portrait.

## 13. Golden rationale

The response succeeds by treating the source image as a set of invariants plus a narrowly defined motion budget. It is honest that prompts alone cannot guarantee pixel-level preservation and gives a practical mask-and-composite fallback.
