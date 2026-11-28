# Worked Example: Character Notices and Approaches an Object

## User brief

Create a short image-to-video shot from a supplied still image. The character stands beside a workbench, hears a small sound from frame left, notices a metal object on the table, and reaches toward it. Preserve the person's appearance, clothing, body proportions, room, and table layout. The result should feel natural and restrained, not like exaggerated acting.

## 1. Creative interpretation

The story beat is attention moving from an off-screen sound to an object within reach. The shot should communicate a small decision, not a large emotional reaction. The camera should remain observational so the viewer can read the eyes, head, torso, and hand in sequence.

The main risk is not a lack of visual excitement. It is identity drift, unclear attention, or a hand that reaches without a believable weight shift. The prompt therefore protects the supplied image and gives the action a limited motion budget.

## 2. Protected source invariants

Treat the supplied image as the authority for:
- Face, facial proportions, hairstyle, hairline, and skin appearance.
- Body proportions, posture baseline, and clothing design.
- Clothing colors, folds, accessories, and visible seams.
- Workbench dimensions, object positions, wall layout, and background furniture.
- Camera viewpoint, lens perspective, exposure, and overall color character.

Allowed changes:
- Eye direction.
- Small head turn toward frame left.
- Restrained upper torso response.
- Right arm and hand reaching toward the object.
- Minor natural fabric response caused by the movement.

Do not redesign the character or reconstruct the room from descriptive text. Do not add new objects, change the object's shape, or move the workbench.

## 3. Performance plan

| Beat | Relative timing | Character action | Continuity requirement |
|---|---:|---|---|
| Establish | 0-1.0s | Hold the original posture; breathing remains subtle | Match source pose and framing |
| Sound response | 1.0-2.0s | Eyes shift toward frame left; head follows slightly after | One attention change only |
| Recognition | 2.0-3.2s | Gaze returns to the object on the table; brief pause | Object remains fixed |
| Reach preparation | 3.2-4.2s | Weight shifts subtly; right shoulder and elbow begin moving | Torso remains balanced |
| Reach | 4.2-6.5s | Right hand travels toward the object and stops just above it | Fingers remain anatomically coherent |
| Resolve | 6.5-8.0s | Hand holds above the object; gaze remains on target | No accidental grab or object displacement |

The timing is a creative allocation for an eight-second target, not a claim about a model's frame-accurate controls. If the selected generator uses a different duration, preserve the beat order and scale the holds.

## 4. Camera and composition

Use a locked medium shot matching the source image. Do not add a push-in, orbit, handheld shake, rack focus, or reframing. The hand movement must remain visible without cropping the wrist or object. Preserve the original depth of field and background perspective.

A locked camera is a deliberate choice: it reduces the number of moving systems and makes identity and contact failures easier to identify.

## 5. Copy-ready master prompt

“Animate the supplied reference image as a restrained, natural eight-second character performance. Preserve the same person and exact visual identity throughout: keep the face, facial proportions, hairstyle, hairline, body proportions, clothing design and colors, accessories, and overall silhouette unchanged. Preserve the original workbench, metal object, room layout, background furniture, camera viewpoint, perspective, framing, exposure, and color character.

Begin by holding the original pose almost still. The character hears a small sound from frame left. Let the eyes shift toward the sound first, then allow the head to follow with a small, controlled turn. Keep the shoulders and torso mostly still during this first reaction. After a short pause, the character redirects their gaze down toward the metal object on the workbench.

The character then makes a subtle weight adjustment while remaining balanced. The right shoulder and elbow initiate one deliberate reach. The forearm travels toward the object in a smooth, anatomically plausible path. The wrist stays aligned with the forearm and the fingers remain naturally separated. Stop the hand just above the object without touching or moving it. Let the character's gaze remain fixed on the object.

Keep the performance quiet and observant. Use only the described eye, head, torso, and right-arm movement. Maintain natural body weight, stable feet, and subtle fabric follow-through caused by the movement. Keep the camera locked in the original composition. End with the hand suspended above the object and hold the final pose clearly.

Do not alter the person's identity, face, hair, clothing, accessories, body proportions, or age presentation. Do not add people or props. Do not move the workbench or metal object. Do not create extra fingers, fused hands, foot sliding, exaggerated facial expressions, random gaze changes, camera movement, scene cuts, or background redesign.”

## 6. Model-neutral adaptation notes

- Keep the identity and environment lock near the beginning of the prompt.
- If the generator supports a reference-strength or motion-strength control, verify the actual parameter and documentation before using it. Prefer conservative motion when identity preservation is more important than action amplitude.
- If the tool supports region masks or motion brushes, limit motion to eyes, head, and the reaching arm. Do not assume that every product exposes these controls.
- If only one reference image is accepted, avoid adding a second conflicting visual description.
- If the result changes the face, reduce motion scope or use a controlled character asset. Repeating “do not change the face” does not guarantee identity preservation.

## 7. Failure diagnosis and targeted revision

| Observed failure | Likely cause | Targeted revision |
|---|---|---|
| Face changes during head turn | Too much head rotation or insufficient identity anchoring | Reduce turn angle, keep source image authoritative, and use a face-preserving workflow |
| Character looks at the wrong place | Sound and object targets are not distinguished | State frame-left sound first, then tabletop object as a separate gaze target |
| Hand teleports to the object | Reach path and preparation are omitted | Add shoulder, elbow, forearm, wrist, and stopping point in order |
| Body leans too far | Weight shift is not bounded | State that feet stay planted and torso remains balanced |
| Object moves before contact | Interaction is inferred too early | Explicitly stop the hand above the object and prohibit contact |
| Camera starts moving | Camera role is ambiguous | State locked camera and preserve source framing |
| Acting looks exaggerated | Emotional language dominates the physical action | Remove broad emotion labels and reduce movement amplitude |

Revise one cause at a time. If the hand is wrong, do not rewrite the entire lighting and art direction section. A targeted revision makes it easier to identify whether the correction helped.

## 8. Acceptance checklist

- [ ] The character remains recognizably identical to the source.
- [ ] The room, table, and metal object retain their positions.
- [ ] Eyes shift before the head.
- [ ] The sound target and object target are distinct.
- [ ] The reach has a visible path and a stable stopping point.
- [ ] The body remains balanced and feet do not slide.
- [ ] The hand does not touch or move the object.
- [ ] Camera framing remains fixed.
- [ ] The final pose has a readable hold.
- [ ] Any remaining identity or hand-contact risk is reported honestly.

## 9. Why this is the preferred solution

The prompt is intentionally conservative. It prioritizes the story's actual information: the character notices, decides, and reaches. Adding a dramatic camera orbit, glowing object, strong wind, or elaborate lighting would not improve that communication. It would introduce more opportunities for identity and continuity drift.

When exact face fidelity and hand-object interaction are mandatory, use a controlled rig or compositing workflow. The prompt is a direction layer, not a substitute for deterministic animation.
