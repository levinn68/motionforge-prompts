# Character Performance and Motion Prompt Library

A production-oriented library for directing human, humanoid, creature, and stylized character performance in generated video. It treats a character as an acting subject with intention, body mechanics, gaze, timing, and continuity rather than as a decorative object that happens to move.

## 1. What a character prompt must control

A strong character prompt separates five concerns:

1. **Identity:** face, body proportions, age presentation, hair, costume, accessories, distinctive marks, and silhouette.
2. **Performance intention:** what the character wants, knows, notices, avoids, or decides during the shot.
3. **Physical action:** posture, weight transfer, joint sequence, contact, balance, and recovery.
4. **Camera relationship:** whether the camera observes, follows, leads, reveals, or remains detached.
5. **Continuity:** what must remain stable between frames, shots, and reference images.

Do not describe only an emotion such as “confident” or “sad.” Translate it into observable performance: shoulder carriage, gaze duration, movement amplitude, breath rhythm, hand tension, head angle, and response latency. Emotional labels can guide interpretation, but visible behavior is what a prompt can actually describe.

## 2. Character identity lock

Before writing movement, define an identity block. Reuse it across every shot where the same character appears.

### Identity block template

- Character role and broad visual type:
- Approximate adult/child presentation only when relevant and supplied:
- Face shape and stable facial landmarks:
- Hair shape, length, texture, and color:
- Body silhouette and proportion:
- Costume layers, colors, and materials:
- Footwear and accessories:
- Distinctive non-sensitive visual identifiers:
- Elements that must not change:
- Elements allowed to change:

Avoid inventing highly specific facial details when a reference image is the source of truth. In image-to-video work, use the reference as the identity authority and describe permitted motion around it. Do not ask the generator to “improve” or redesign a face when preservation is the goal.

### Identity-lock prompt language

“Keep the same character identity as the supplied reference throughout the entire shot. Preserve facial structure, hairline, hairstyle, body proportions, costume construction, color placement, accessories, and distinctive silhouette. Do not beautify, age-shift, reinterpret, or replace the character. Animate posture and expression only within the described performance.”

This language is a constraint, not a guarantee. When identity fidelity is critical, use a controlled character asset, face-aware workflow, or deterministic compositing rather than relying on prompt wording alone.

## 3. Performance intention before movement

Write a one-sentence performance objective before the action prompt:

- “The character recognizes a familiar sound but is unsure where it came from.”
- “The character presents a finished object with quiet pride, without exaggerated celebration.”
- “The character tries to appear calm while carefully hiding nervous hand movement.”

Then translate the intention into visible cues. Use a maximum of two dominant emotional signals per short shot. Too many simultaneous instructions produce muddy acting.

| Intention | Observable cues | Common overstatement to avoid |
|---|---|---|
| Quiet confidence | Stable stance, relaxed shoulders, direct but unforced gaze | Constant smirk, chest thrust |
| Uncertainty | Brief gaze shifts, delayed response, restrained head movement | Random twitching |
| Relief | Exhale, shoulder release, softened jaw | Sudden collapse |
| Curiosity | Small head tilt, focused gaze, slight forward lean | Repeated exaggerated nodding |
| Resolve | Feet settle, gaze stabilizes, movement becomes economical | Aggressive pointing |
| Surprise | Attention snaps to source, brief stillness, then reaction | Continuous open-mouth expression |

## 4. Body mechanics and action grammar

A readable action has a preparation, execution, contact or peak, and recovery. State the order. A character who “turns and picks up a cup” needs a causal sequence:

1. Attention shifts toward the cup.
2. Head and eyes orient before the torso.
3. Weight transfers toward the reaching side.
4. Shoulder and elbow extend.
5. Fingers close around the handle.
6. The cup lifts with believable weight.
7. The arm stabilizes and the character returns to balance.

Not every prompt needs every joint. Include the mechanics that determine whether the action reads correctly. For a broad silhouette, describe weight transfer and limb path. For a close-up, specify hand contact, finger placement, and object response.

### Action prompt skeleton

“Begin with [STARTING POSTURE] and [GAZE TARGET]. The character notices [TRIGGER]. First [PREPARATORY RESPONSE], then transfers weight onto [SUPPORTING FOOT/AREA]. The [BODY PART] moves along [PATH] to [CONTACT/GOAL]. Show [CONTACT RESPONSE OR OBJECT REACTION]. The character completes the action by [RECOVERY], returning to [FINAL POSTURE]. Keep [IDENTITY AND CONTINUITY LOCKS] stable.”

## 5. Weight, balance, and contact

Movement feels grounded when the prompt explains what supports the body.

- **Standing:** identify the planted foot or balanced stance; avoid accidental sliding.
- **Walking:** describe alternating weight transfer, foot lift, placement, and forward momentum.
- **Running:** establish stride direction, torso lean, arm counter-swing, and landing rhythm.
- **Turning:** distinguish head lead, shoulder rotation, hip follow-through, and foot pivot.
- **Lifting:** identify object weight impression, grip location, effort, and recovery.
- **Sitting:** show the center of mass lowering, knees and hips bending, and contact with the seat.
- **Falling:** establish the cause, direction, impact surface, and safe recovery only if intended.
- **Interaction:** specify which hand touches which object surface and what moves as a result.

Do not use “realistic physics” as a substitute for mechanics. State the cause and the response. If the action is intentionally stylized, define the stylization: exaggerated anticipation, compressed squash, floating suspension, or snappy pose changes.

## 6. Gaze and attention choreography

Gaze is a powerful continuity anchor. Define:
- Initial gaze target.
- Trigger that redirects attention.
- Whether eyes move before the head.
- Duration of the look.
- Whether the character returns to the camera or another target.

For a short shot, one primary gaze change is usually enough. Avoid simultaneously asking the character to look at the camera, inspect an object, watch another person, and look into the distance.

### Gaze prompt example

“Keep the head mostly still at first. The eyes shift toward the small light entering from frame left. After a short beat, the head follows by a restrained turn. Hold the gaze on the light while the shoulders remain relaxed. Do not glance toward the camera.”

## 7. Facial performance and expression

Describe expression as coordinated features, not as a list of emotion labels:
- Eyebrow position and tension.
- Eye openness and focus.
- Mouth shape and jaw tension.
- Cheek movement.
- Head angle.
- Breath or pause where visible.

Keep expression changes proportional to the story beat. For subtle acting, prefer small changes and a longer hold. For stylized animation, specify pose extremes and transition speed.

For exact likeness, the reference image or approved character model must remain authoritative. Text descriptions should not be used to reconstruct a real person's identity from scratch.

## 8. Costume, hair, and secondary motion

Secondary motion should support the primary action:
- Hair follows head acceleration with a slight delay.
- Loose fabric trails the torso turn and settles afterward.
- Straps and accessories respond to movement without changing design.
- A coat hem reacts to a turn or step, not to unrelated invisible wind.
- Jewelry or small props move only when the body action gives them a reason.

State the environmental force if wind or gravity is part of the shot. Avoid “everything flows dramatically” unless the whole scene is intentionally surreal.

## 9. Character-camera choreography

Choose one camera role:
- **Observer:** locked or minimally moving; best for precise acting.
- **Follower:** tracks the character's travel while maintaining framing.
- **Lead camera:** moves ahead of the character, preserving a view of their face or destination.
- **Reveal camera:** changes position to disclose a reaction or spatial fact.
- **Portrait camera:** prioritizes face and upper-body performance.

Do not combine contradictory camera roles within one continuous shot. If the camera changes role, define the transition as a separate beat or shot.

## 10. Timing and performance scale

Use relative timing when the generator does not expose exact frames:
- Opening stillness: establish identity and intention.
- Anticipation: prepare the action.
- Main action: execute the movement.
- Follow-through: allow hair, cloth, and body momentum to settle.
- Hold: let the viewer read the final pose or expression.

Scale movement to framing. A close-up requires smaller movements than a full-body shot. A tiny head turn can dominate a close-up; the same movement may disappear in a wide shot.

## 11. Ready-to-adapt prompt recipes

### A. Quiet character reveal

“Begin with the character in a three-quarter back view, standing still in a softly lit interior. The camera makes a slow, level move around the character's shoulder as the character turns their head toward the light. Let the eyes find the light before the chin follows. Reveal the face in a calm three-quarter profile. Keep the same facial identity, hairstyle, costume, body proportions, and background layout. The character's expression remains restrained and thoughtful. Finish with a stable portrait composition and a short clean hold.”

### B. Object discovery

“Start with the character looking down at an empty work surface. A small object enters the frame and comes to rest near the character's hand. The character notices it, pauses, then moves the eyes toward the object before leaning forward slightly. The right hand approaches slowly, fingers open, and stops just above the object without touching it. Keep the torso balanced and the left hand resting on the table. Hold the moment of curiosity. Preserve the character's appearance and the object's shape and position.”

### C. Deliberate walk toward camera

“Show a full-body character walking toward the camera along a straight path. Use a measured, even pace with visible alternating foot placement and natural arm counter-swing. Keep the torso upright and the head level. The camera tracks backward at matching speed, maintaining a consistent full-body distance and centered composition. Preserve stride direction, costume details, facial identity, and floor contact. End with the character stopping naturally, both feet planted, then holding eye contact.”

### D. Presentation gesture

“Frame the character from waist up beside the featured object. The character turns one open palm toward the object in a single controlled presentation gesture. The elbow leads, wrist follows, and fingers settle naturally. Keep the other hand relaxed and avoid pointing. The character looks briefly toward the object, then returns gaze to camera. Keep the object unobstructed and preserve the exact product design. Finish with a confident neutral expression and a readable hold.”

### E. Stylized anticipation and impact

“Use a clearly stylized animation language. The character compresses into a low anticipation pose, pauses for a readable beat, then springs upward in one clean arc. The torso leads, arms follow with a slight delay, and the legs extend at the apex. Add a small controlled overshoot before settling into the final pose. Preserve the character silhouette and costume. Keep the camera locked so the body mechanics remain easy to read.”

## 12. Common failure diagnosis

| Symptom | Likely cause | Prompt repair |
|---|---|---|
| Character identity drifts | Identity block is absent or changes per shot | Repeat a stable identity lock and use the same reference |
| Feet slide | No planted-foot or contact instruction | Specify support foot, path, and foot placement |
| Hands deform around props | Contact geometry is underspecified | Describe grip point, finger closure, and object response |
| Acting feels robotic | Only the main action is described | Add anticipation, gaze, follow-through, and a recovery hold |
| Too much facial emotion | Several emotion labels compete | Choose one dominant intention and two visible cues |
| Hair and cloth move randomly | No causal force or body acceleration | Tie secondary motion to a turn, step, or wind source |
| Camera fights the acting | Camera role is unclear | Choose observer, follower, lead, reveal, or portrait camera |

## 13. Negative constraints that earn their place

Use only constraints tied to likely failures:
- No identity redesign or face replacement.
- No costume color changes or missing accessories.
- No foot sliding during planted poses.
- No extra fingers or hand-object intersection.
- No unexplained prop movement.
- No gaze snapping between unrelated targets.
- No camera orbit during a shot intended to be locked.
- No exaggerated expression unless explicitly requested.

## 14. Review checklist

Before delivery, verify:
- Character identity is described or anchored to a reference.
- Performance intention is visible, not merely named.
- Action has a causal order.
- Weight, balance, and contact make sense.
- Gaze target and changes are unambiguous.
- Camera role supports the performance.
- Secondary motion has a cause.
- Start and end states are specified.
- Constraints protect only important invariants.
- Exact likeness or contact requirements have a deterministic fallback.

## 15. Production fallback

For high-fidelity character performance, use a controlled character rig or approved asset, animate the body and face on a timeline, and composite generated environments or effects around it. Use generative video for ideation, atmosphere, or motion exploration when identity and contact precision are not strict. A detailed prompt improves direction; it does not turn a probabilistic generator into a motion-capture stage.
