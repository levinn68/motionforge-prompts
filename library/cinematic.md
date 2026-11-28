# Cinematic Motion Direction: Shot Design and Prompt Handbook

This handbook treats cinematic prompting as shot construction. It explains how to establish geography, direct camera movement, stage action, use light and atmosphere, preserve continuity, and build sequences that have a clear beginning and end. It applies to AI-generated footage, cinematic motion graphics, hybrid product films, title sequences, and visual storytelling.

## Table of contents

1. Cinematic intent versus cinematic adjectives
2. Build the shot around a visual event
3. Shot scale and framing
4. Camera movement vocabulary
5. Lens, perspective, and focus
6. Screen direction and spatial continuity
7. Lighting and atmosphere
8. Movement, performance, and pacing
9. Editing logic and shot transitions
10. Environmental storytelling
11. Product cinematography
12. Prompt structure
13. Common cinematic failures
14. Production prompt patterns
15. Review checklist

## 1. Cinematic intent versus cinematic adjectives

"Cinematic" is not a single visual style. It can mean intimate handheld realism, precise studio product photography, expansive landscape photography, controlled symmetrical framing, documentary observation, or expressive camera movement. The prompt must identify which visual language is intended.

Begin with the dramatic purpose of the shot. Is it revealing a location, introducing a character, showing scale, emphasizing an object, creating suspense, or documenting an action? The camera should serve that purpose. A dramatic orbit is not automatically better than a static frame. Sometimes a locked camera makes a subject's movement more powerful.

Translate tone into visual choices. "Tense" might mean restricted framing, negative space, slow movement, and directional light. "Serene" might mean stable camera, soft light, and slow environmental movement. "Monumental" might mean low-angle framing, visible scale cues, and a deliberate reveal. Choose a few coherent decisions instead of piling on mood words.

## 2. Build the shot around a visual event

Every shot needs an event, even if the event is subtle. A light turns on, a person enters, a machine begins moving, a camera reveals a hidden structure, a product rotates to expose a feature, or a landscape changes as clouds pass.

Write the event in one sentence before adding camera language. If the event is unclear, the shot will often become a generic moving image. Then decide what the viewer should notice first, what changes, and what the final image should communicate.

A useful shot brief contains:
- Subject and setting.
- Initial composition.
- Visible action or environmental change.
- Camera position and movement.
- Lighting and atmosphere.
- Continuity requirements.
- Final composition and hold.

## 3. Shot scale and framing

Shot scale controls how much context and detail the viewer receives:
- Extreme wide shot: prioritizes environment and scale.
- Wide shot: shows the subject's full body or complete object with context.
- Medium wide: balances subject and surroundings.
- Medium shot: emphasizes action while retaining context.
- Medium close-up: emphasizes expression or a key object feature.
- Close-up: isolates a face, hand, mechanism, or product detail.
- Extreme close-up: reveals texture, micro-detail, or a precise action.

Do not switch shot scale accidentally during a continuous camera move. If the shot begins wide and ends close, explain the camera path and the intended endpoint. If the scene should feel observational, keep the framing stable.

Composition should establish where the subject sits in the frame. Center framing can communicate symmetry, importance, or product focus. Off-center framing can create tension or leave room for text. Leading lines and foreground framing can guide attention, but they should not hide the subject.

## 4. Camera movement vocabulary

Choose camera movement based on the information it reveals:
- Pan: rotates horizontally from a fixed position.
- Tilt: rotates vertically from a fixed position.
- Dolly or push: moves the camera closer to the subject.
- Pull-back: moves away to reveal context.
- Truck: moves laterally through space.
- Tracking: follows a moving subject while maintaining a chosen framing relationship.
- Orbit: moves around a subject to reveal different sides.
- Crane or jib: rises or falls through space.
- Handheld: introduces human-operated micro-movement.
- Locked-off: holds a fixed composition.
- Aerial drift: moves through a large environment from an elevated viewpoint.

Use one primary movement for most short clips. A second movement can be introduced if it has a clear sequence and does not compete with the first. For example, the camera may begin with a slow push-in, then transition into a short orbit as the subject reaches its key pose.

State whether the camera follows the subject or observes it. A tracking camera maintains the subject's position in frame; an observational camera may allow the subject to cross the composition. These choices produce different emotional effects.

## 5. Lens, perspective, and focus

Lens language should describe perspective and depth behavior. A wide perspective exaggerates foreground scale and makes movement feel expansive. A longer perspective compresses depth and can isolate the subject against the background. A macro view emphasizes surface detail and shallow focus.

If the generation model does not expose technical lens controls, describe the visual result: broad environmental perspective, compressed background, shallow depth of field, or deep focus across the scene.

Focus should have a purpose. A rack focus shifts attention from one plane to another. It should begin on a clear subject, travel to a second clear subject, and settle. Avoid vague instructions such as "cinematic focus pulls everywhere".

Depth of field can isolate the subject, but excessive blur can hide context or make a product appear artificial. Use deeper focus when the viewer needs to understand a mechanism or environment.

## 6. Screen direction and spatial continuity

Continuity keeps the viewer oriented. Define the direction of travel, the subject's position, and the relationship between camera and environment. If a vehicle moves from left to right, preserve that screen direction unless a deliberate reverse angle or transition is introduced.

For multiple shots, maintain consistent geography. A doorway should not change sides without a camera or scene transition. A character should not teleport between positions. A product's logo should not flip or relocate during rotation.

When the camera crosses around a subject, the background will change. If the shot is meant to be a single continuous take, explain that the movement is continuous and that the subject remains the same. If exact geography matters, use a reference plate or deterministic post-production rather than relying solely on a generative model.

## 7. Lighting and atmosphere

Light communicates time, place, and texture. Specify the source direction, softness, contrast, color temperature, and how the light interacts with the subject. A large window can create soft directional daylight. A hard overhead source can create graphic shadows. A backlight can separate a silhouette from the environment.

Atmosphere should reinforce depth and mood. Rain, fog, smoke, dust, snow, and haze each affect visibility and motion. Specify density and behavior. A thin layer of fog can reveal light beams; dense fog can obscure the subject. Rain should fall consistently and interact with surfaces if realism is required.

Avoid generic "dramatic lighting" when the scene needs a particular look. Describe the visible effect and the reason for it.

## 8. Movement, performance, and pacing

A subject's movement should be readable and appropriately weighted. A person walking, a mechanical arm rotating, a fabric curtain moving, and a heavy door opening require different timing.

For character performance, describe intention and visible action rather than internal emotion alone. "Looks determined" is weaker than "keeps their gaze fixed on the doorway, pauses, then steps forward without breaking eye contact". The latter gives the model observable behavior.

For environmental movement, define the main moving elements and their direction. Wind should affect leaves, fabric, hair, and loose objects consistently. Water should have a coherent flow direction. Clouds should not jump between unrelated positions.

Pacing is created through movement and stillness. A slow reveal can build anticipation. A sudden cut can create impact. A stable hold lets the audience absorb a detail. Do not make every moment equally busy.

## 9. Editing logic and shot transitions

A sequence is more than a list of shots. It needs an editorial relationship:
- Cut on action: cut as movement reaches a natural point.
- Match cut: connect similar shapes, directions, or positions.
- Establishing-to-detail: move from context to a specific feature.
- Cause-and-effect: show an action and then its consequence.
- Graphic match: connect a real object to a designed shape.
- Dissolve: blend two states when time or mood should flow.
- Wipe: use a visible edge or object to reveal the next scene.

If the user requests a single continuous clip, do not insert an unrequested montage or jump cut. If multiple shots are required, number them and specify what each shot contributes.

## 10. Environmental storytelling

The environment should tell the viewer where they are and what matters. Choose a few meaningful details rather than filling the scene with generic props. A wet pavement reflection, a distant industrial light, a moving curtain, or a worn workbench can establish context.

Environmental details must remain subordinate to the main event. A product reveal does not need random city traffic. A quiet character moment does not need dozens of moving background objects.

Use scale cues and atmospheric perspective to communicate distance. Keep horizon, shadows, and light direction coherent.

## 11. Product cinematography

Product cinematography is about feature hierarchy, material truth, and controlled presentation. Decide what the shot must reveal: silhouette, finish, edge detail, interface, mechanism, packaging, or use context.

A rotating product should not spin endlessly without purpose. Choose the angle that reveals the desired feature and settle there. A moving light can reveal surface finish while the product remains still. A macro detail can show texture before cutting or pulling back to the hero view.

Preserve exact product identity when a reference is supplied. Do not redesign logos, buttons, ports, or proportions. If the model cannot preserve exact details, plan to composite the real product asset or use code-based motion.

## 12. Prompt structure

Use this order:
1. Shot purpose and subject.
2. Setting and initial composition.
3. Subject action or environmental event.
4. Camera position and primary move.
5. Lens or depth-of-field behavior.
6. Lighting and atmosphere.
7. Continuity and identity constraints.
8. Final composition and hold.

For a multi-shot sequence, add a shot list with a distinct purpose for each shot. Avoid repeating the same camera movement in every shot unless repetition is a deliberate visual motif.

## 13. Common cinematic failures

| Failure | Likely cause | Correction |
|---|---|---|
| Camera movement feels random | No reveal objective | State what the move reveals and where it ends |
| Subject changes position | Tracking relationship is unclear | Define subject position and camera follow behavior |
| Scene geography flips | Screen direction is unspecified | State travel direction and spatial invariants |
| Lighting changes abruptly | Sources and continuity are vague | Keep source direction and intensity consistent |
| Everything is blurred | Depth of field is overused | Keep critical subject and context in focus |
| Clip looks like a montage | Single-shot requirement is unclear | Explicitly request one continuous take with no cuts |
| Action feels weightless | Timing and contact are missing | Add anticipation, acceleration, contact, and settle |
| Mood feels generic | Only adjectives were supplied | Translate mood into framing, light, movement, and detail |

## 14. Production prompt patterns

### A. Environmental establishing shot

"Open on a wide view of [environment] at [time of day]. Place [primary subject] in the [left/center/right] portion of the frame, with clear foreground, middle-ground, and background layers. The camera makes a slow forward dolly that reveals [specific environmental detail]. Use [light source] to create [shadow and color behavior], with restrained atmospheric depth. Keep the horizon stable and preserve the geography of the scene. End when [visual event] becomes clear, then hold."

### B. Character reveal

"Begin with [foreground element] partially obscuring the character in [location]. The camera performs a slow lateral truck to reveal the character in a medium close-up. The character remains still at first, then [observable action]. Preserve the same face, hairstyle, clothing, body proportions, and screen position throughout the shot. Use soft directional light from [direction] and a subdued background. End with the character's gaze directed toward [target], holding the composition."

### C. Monumental scale reveal

"Start close to [small foreground detail] at ground level. The camera rises in one continuous crane movement while pulling back, gradually revealing [large structure or landscape]. Maintain a stable horizon and consistent movement direction. Add clear scale cues through [people/vehicles/repeated architecture] without allowing them to dominate the frame. Use atmospheric perspective to separate distant layers. Finish on a wide composition that communicates the full scale of the environment."

### D. Premium macro product shot

"Frame an extreme close-up of the [product feature/material]. A narrow softbox reflection travels slowly across the surface, revealing [texture or finish]. Keep the camera almost locked with only a subtle forward movement. Preserve exact product geometry and material color. Use shallow depth of field only where it supports the detail, keeping the feature itself sharp. End with the highlight settled on the most important surface detail."

### E. One-take action sequence

"Create one continuous shot with no cuts. Begin with [subject] at [starting position]. The subject performs [single clear action] while the camera [one coherent movement] maintains [framing relationship]. Keep screen direction, background geography, lighting, and subject identity consistent. The action accelerates at [beat], reaches its main event at [beat], then slows into a stable final position. Do not add unrelated actions or a montage."

## 15. Review checklist

Before delivery, verify:
- The shot has one clear purpose.
- The opening frame is understandable.
- The subject action is observable.
- The camera movement reveals something useful.
- Screen direction and geography remain stable.
- Light and atmosphere support the subject.
- The final frame communicates a clear endpoint.
- The prompt does not contradict the requested number of shots or cuts.

When a prompt feels generic, improve the shot's event and camera purpose before adding visual effects.