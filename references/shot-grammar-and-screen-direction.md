# Shot Grammar and Screen Direction

## 1. Purpose

Shot grammar is the system of framing, angle, lens impression, movement, subject placement, and screen direction used to make a sequence understandable. This reference gives agents a vocabulary for describing shots without turning prompts into an arbitrary pile of camera terms.

A camera instruction is useful only when it changes what the viewer understands or feels. Use the simplest framing and movement that accomplishes the intended function.

## 2. Shot size

| Shot size | Typical use | Risk to watch |
|---|---|---|
| Extreme wide | Scale, isolation, geography | Subject may become unreadable |
| Wide | Full subject and environment | Important facial or product details may be small |
| Medium wide | Subject action with context | Can become visually generic without clear staging |
| Medium | Performance, interaction, product in context | Competing background detail |
| Medium close-up | Expression or important feature | Tight framing can limit movement |
| Close-up | Emotional or material detail | Viewer may lose spatial context |
| Extreme close-up | Texture, mechanism, typography detail | Scale and orientation may become ambiguous |

State the purpose of the framing rather than using shot size as decoration. For example: "medium close-up so the engraved control remains readable while the hand enters frame."

## 3. Camera angle

- Eye-level: neutral, direct, relatable.
- Low angle: emphasizes height, power, or scale.
- High angle: reveals layout, vulnerability, or geometry.
- Overhead: useful for planar arrangement, diagrams, choreography, and tabletop products.
- Dutch angle: communicates instability or tension; avoid using it without a reason.
- Profile: clarifies silhouette and direction.
- Three-quarter: often balances depth and visible surfaces.
- POV: gives a motivated viewer position, but requires strict spatial logic.

Angles should be described relative to the subject and scene. "Low angle from the table surface looking upward at the bottle" is more actionable than "dramatic angle."

## 4. Lens language without false precision

Prompts may use lens-equivalent language such as wide-angle, normal, portrait, or macro. Generative systems do not always honor exact focal lengths. Unless a workflow has verified camera controls, treat numbers as visual direction rather than guaranteed physical settings.

Useful descriptions:
- Wide perspective with visible near-to-far scale.
- Natural perspective with restrained distortion.
- Compressed background and isolated subject.
- Macro-like detail with shallow depth of field.
- Deep focus with legible foreground and background layers.

Avoid contradictory combinations, such as extreme wide-angle distortion and perfectly flat orthographic perspective in the same view, unless the shot deliberately transitions between them.

## 5. Composition anchors

Describe where the important subject sits and what remains stable:
- Centered hero subject.
- Left or right third with intentional negative space.
- Symmetrical axis.
- Diagonal movement path.
- Foreground frame around subject.
- Layered foreground, midground, and background.
- Clear title-safe and information-safe areas.

For exact typography, provide a protected region and avoid high-detail visual effects behind the text.

## 6. Screen direction

Screen direction is the apparent direction of movement in the frame. Consistent screen direction helps viewers understand motion across shots.

Establish:
- Subject travel direction (left-to-right, right-to-left, toward camera, away from camera).
- Camera travel direction.
- Facing direction.
- Entry and exit edges.
- Relative position of other objects.

When cutting between shots, preserve direction unless a deliberate reversal is part of the story. A reversal without a motivated camera or subject movement can make a journey feel like it has doubled back.

## 7. Axis and spatial continuity

The 180-degree principle is a useful orientation convention for scenes with interacting subjects or objects. Imagine an axis connecting the principal subjects. Keeping the camera on one side preserves consistent left/right relationships.

Breaking the axis can be intentional, but provide a bridging view, a camera move across the axis, or an unmistakable new spatial orientation.

For generated clips, describe the spatial arrangement directly. Do not rely only on film-school terminology. Example: "the red car remains on frame left, facing right; the blue car remains on frame right, facing left; the camera stays on the near side of their travel axis."

## 8. Camera movement families

### Translation
- Push-in / pull-back: changes distance and emphasis.
- Truck left / right: moves laterally through space.
- Pedestal up / down: changes camera height.
- Crane / jib: combines vertical and spatial movement.

### Rotation
- Pan: turns horizontally.
- Tilt: turns vertically.
- Roll: rotates the camera around the lens axis.
- Orbit: moves around a subject while keeping it in view.

### Lens and focus changes
- Zoom: changes focal framing without the same spatial movement as a dolly.
- Rack focus: transfers attention between depth planes.
- Focus pull: changes focus distance intentionally.

### Hybrid movement
A dolly-orbit, crane-push, or tracking reveal can combine movement types. Explain the dominant path and keep secondary movement restrained.

## 9. Movement specification

A clear camera instruction includes:
1. Start position and framing.
2. Travel path or rotation axis.
3. Speed profile.
4. Subject relationship.
5. End position and framing.
6. What must not change.

Example:
"Begin in a locked medium-wide view with the product centered. Execute a slow 20-degree clockwise orbit around the product while pushing in slightly. Keep the product's logo facing camera and maintain the same height in frame. Ease to a stop in a centered close hero composition."

Do not provide degree values as promises of model control. They are useful planning anchors but must be checked against the target generator.

## 10. Movement curves and rhythm

- Linear: constant speed, mechanical or neutral.
- Ease-in: gradual start.
- Ease-out: gradual finish.
- Ease-in-out: controlled start and finish.
- Overshoot and settle: expressive, spring-like motion.
- Step or hold: distinct changes separated by stillness.

Use one speed profile per meaningful movement unless the action truly changes. Avoid the phrase "smooth cinematic movement" as the only instruction; it does not define a path or rhythm.

## 11. Subject-relative movement

The camera may move while the subject remains still, the subject may move through a static camera, or both may move. State which.

Distinguish:
- Camera follows subject.
- Subject crosses a locked frame.
- Camera tracks parallel to subject.
- Camera orbits a stationary subject.
- Camera and subject move in opposing directions.
- Subject rotates in place while camera remains fixed.

This distinction prevents the ambiguous instruction "the object moves around the camera" from being interpreted as either object rotation or a camera orbit.

## 12. Match cuts and movement continuity

A match cut can preserve:
- Shape.
- Position.
- Direction.
- Scale.
- Color.
- Action.
- Rhythm.

State what is matched and what changes. For example: "match the circular rim of the lens to the circular light portal in the next shot; keep center position and apparent diameter consistent."

## 13. Choosing a camera plan

| Creative goal | Starting choice |
|---|---|
| Premium product authority | Locked or restrained push-in |
| Discovery of form | Three-quarter orbit with a controlled reveal |
| Scale and spectacle | Wide establishing plus motivated crane or push |
| Precision and trust | Stable framing, restrained depth effects |
| Fast energetic sequence | Clear tracking or directional whip with a defined endpoint |
| Typography legibility | Locked frame or low-amplitude movement |
| Infographic clarity | Orthographic or near-orthographic view, stable axis |
| Texture and craft | Macro-like close-up and deliberate focus transition |

## 14. Common contradictions

- "Locked camera" plus "continuous orbit."
- "Orthographic" plus "strong perspective distortion."
- "Subject remains centered" plus "subject exits frame."
- "No camera movement" plus "fast push-in."
- "One continuous shot" plus multiple hard cuts.
- "Keep the logo perfectly front-facing" plus unrestricted object spin.

Resolve contradictions by choosing a priority or sequencing the instructions over time.

## 15. Review checklist

- Is shot size selected for a purpose?
- Is the viewing angle relative to the subject clear?
- Is screen direction consistent?
- Is the movement path explicit?
- Are start and end framings described?
- Does the camera move, the subject move, or both?
- Are lens terms used as visual direction rather than unsupported guarantees?
- Does every shot preserve necessary spatial anchors?
- Are transitions motivated?
- Are incompatible instructions removed or sequenced?

Shot grammar is a communication system. Use it to protect orientation, direct attention, and make action legible, not to impress the prompt with vocabulary.
