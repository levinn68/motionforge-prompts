# Motion Physics, Timing, and Animation Principles Handbook

This handbook explains how to describe motion that feels intentional, readable, and physically or graphically coherent. It applies to AI video prompts, 2D and 3D motion graphics, product animation, character movement, kinetic typography, UI animation, and procedural visuals. The aim is not to simulate real physics in every project. The aim is to choose motion rules that match the visual world and communicate the intended action.

## Table of contents

1. Motion as a system of change
2. Define the motion objective
3. Position, direction, and path
4. Velocity and acceleration
5. Easing and timing curves
6. Mass, inertia, and weight
7. Contact, collision, and settling
8. Follow-through and secondary motion
9. Anticipation and visual readability
10. Staging and silhouette
11. Repetition, rhythm, and cycles
12. Mechanical versus organic movement
13. Graphic and typographic motion
14. Camera motion and object motion
15. Timing for short-form video
16. Temporal continuity across shots
17. Common motion failures
18. Prompt construction
19. Production prompt patterns
20. Quality assurance

## 1. Motion as a system of change

A moving object changes position, orientation, shape, scale, opacity, or another visible property over time. A useful motion description defines the initial state, the property that changes, the path or rule, the timing, and the final state.

Do not describe motion only with mood words such as dynamic, energetic, smooth, or realistic. These words can supplement a concrete action, but they cannot replace it.

A motion event should answer:
- What moves or changes?
- What causes the change?
- Where does it travel or how does it transform?
- How does its speed change?
- What does it interact with?
- How does it stop or resolve?

## 2. Define the motion objective

Every movement should serve a visual purpose. It may reveal a feature, direct attention, communicate weight, connect two elements, create rhythm, show a state change, or provide emotional expression.

If the movement does not reveal information or strengthen the composition, remove it. Motion is not automatically useful simply because the output is a video.

## 3. Position, direction, and path

Describe the starting position and destination. For spatial motion, specify whether the path is straight, curved, circular, radial, spiral, or constrained to a plane. For a graphic element, specify the alignment or grid it follows.

Direction should be unambiguous. Use screen-relative terms such as left-to-right when appropriate, or world-relative terms such as upward along the vertical axis when spatial orientation matters.

For repeated elements, define whether they follow the same path or a controlled variation. Avoid saying "move around dynamically" when a specific orbit or trajectory is intended.

## 4. Velocity and acceleration

Velocity describes speed and direction. Acceleration describes how velocity changes. A movement that begins slowly and accelerates feels different from one that moves at constant speed.

Use acceleration to communicate intention:
- Gradual acceleration can suggest a deliberate start or increasing force.
- Constant speed can suggest mechanical scanning or controlled travel.
- Deceleration can suggest arrival, weight, or precision.
- Sudden acceleration can create surprise or impact.
- Repeated pulses can create rhythm or signal behavior.

If the subject is heavy, avoid an instantaneous start and stop unless the style is deliberately graphic. If the subject is a small UI element, a quicker response may feel appropriate.

## 5. Easing and timing curves

Easing controls the perceived acceleration profile.

**Linear:** constant speed. Useful for scanning lines, conveyor movement, or technical diagrams.

**Ease-in:** slow start followed by acceleration. Useful for deliberate launches or objects gaining momentum.

**Ease-out:** fast initial movement followed by a soft stop. Useful for arrivals, panels settling, and title reveals.

**Ease-in-out:** smooth acceleration and deceleration. Useful for camera moves and elegant transitions.

**Back/overshoot:** movement passes the target and returns. Useful for playful or expressive animation, but can reduce precision.

**Elastic:** oscillates around the target. Use sparingly for playful interfaces or stylized objects.

**Bounce:** simulates repeated contact or elastic response. Use only when the object and material support it.

Do not apply the same easing curve to every object. A heavy door, a particle, a title, and a soft fabric fold should not necessarily move alike.

## 6. Mass, inertia, and weight

Weight is communicated through acceleration, momentum, contact, and settling. A heavy object takes effort to start moving, maintains momentum, and needs time to stop. A lightweight object can respond quickly and may oscillate more easily.

To make an object feel heavy:
- Use deliberate acceleration.
- Maintain momentum through the main movement.
- Use a firm but controlled stop.
- Add restrained settling or vibration after contact.
- Avoid exaggerated bounce unless the material is elastic.

To make an object feel light:
- Use faster acceleration.
- Allow small directional changes.
- Use subtle floating or drift when appropriate.
- Keep contact response softer.

These are visual conventions. If the scene is intentionally stylized, the prompt can depart from physical realism, but the rule should remain consistent.

## 7. Contact, collision, and settling

A collision needs a clear contact point, direction, and response. The object should not pass through the surface or change shape without a reason.

Describe:
- Which objects make contact.
- Where contact occurs.
- Whether the impact is soft, hard, elastic, or damped.
- What moves after impact.
- Whether the object rebounds, slides, rotates, or settles.
- What remains stable after contact.

A product placed on a table needs a contact shadow and stable support. A panel that locks into a frame needs a clear alignment and stop. A bouncing ball needs a consistent gravity and rebound pattern.

## 8. Follow-through and secondary motion

Secondary motion supports the main action. Hair, cloth, cables, leaves, particles, and loose components may continue moving after the primary subject stops.

Follow-through should be causally related to the main movement. If a character turns, hair may lag slightly and settle. If a product lands, a loose cable may sway. If a title snaps into place, a small accent line may finish its movement afterward.

Do not animate every secondary element independently. Too much secondary motion creates visual noise and makes the main action harder to read.

## 9. Anticipation and visual readability

Anticipation prepares the viewer for a major action. It may be a brief pause, a small reverse movement, a compression, a shift in balance, or a light cue.

Use anticipation when the action needs weight or readability. A mechanical arm may retract slightly before extending. A title may compress before expanding. A character may shift weight before jumping.

Avoid adding anticipation to every tiny movement. In short-form motion graphics, a direct action may be clearer.

## 10. Staging and silhouette

The viewer should be able to understand the action. Keep important silhouettes distinct. Avoid overlapping moving objects if their relationship is unclear.

Staging includes object placement, orientation, timing, and the order in which elements appear. A strong action may be weakened if the camera angle hides the contact point or the subject is too small.

For graphic animation, maintain spacing and alignment. For character animation, preserve readable poses. For product animation, protect the feature being demonstrated.

## 11. Repetition, rhythm, and cycles

Repeated movement creates rhythm. Define the cycle duration, phase offset, amplitude, and whether repetition is continuous or finite.

A pulse can be synchronized, staggered, or traveling through a group. A loop should return to a compatible start state. Avoid an obvious jump at the loop point unless the loop is intentionally discontinuous.

When a sequence builds intensity, define how repetition changes: faster rate, larger amplitude, increased density, or stronger contrast. Change one or two variables at a time so the progression remains understandable.

## 12. Mechanical versus organic movement

Mechanical motion often uses fixed axes, consistent speed, precise stops, repeated cycles, and rigid geometry. Organic motion often uses variation, overlapping cycles, soft deformation, and irregular timing.

Do not mix these languages accidentally. A robotic arm should not wobble like fabric. A flowing ribbon should not move with rigid mechanical stops unless the contrast is intentional.

For hybrid systems, define which elements are mechanical and which are organic. For example, a rigid device may remain fixed while a fluid energy ribbon moves around it.

## 13. Graphic and typographic motion

Graphic elements need spacing, alignment, and clear state changes. A title may slide, mask-reveal, scale, rotate, or assemble. Keep the baseline, line spacing, and letter integrity stable.

For typography, the viewer must have time to read. Use a stable hold after the movement. Do not make all words move simultaneously if the intended reading order is sequential.

For charts and diagrams, movement should reveal data or relationships. A bar grows from its baseline; a connector draws between defined nodes; a timeline marker travels in chronological order.

## 14. Camera motion and object motion

Specify whether the camera moves, the subject moves, or both. If both move, describe their relationship. A stationary object with a moving camera produces a different result from a rotating object viewed by a fixed camera.

Avoid contradictory language such as "the object stays fixed while it rotates". If the object must remain unchanged, move light or camera instead.

## 15. Timing for short-form video

Short clips have limited time. Allocate time to establish the subject, perform the main action, deliver the accent, and resolve the scene. Do not include more major actions than the clip can communicate.

A useful structure is:
- Establish: viewer recognizes the subject.
- Action: one primary movement occurs.
- Accent: the most important visual event.
- Resolve: motion settles and the final state is clear.

Longer text requires more reading time. Complex transformations require enough time to be perceived. If the sequence feels rushed, remove a secondary event before making every movement faster.

## 16. Temporal continuity across shots

When several clips form one sequence, match the final state of one shot to the opening state of the next. Preserve direction, velocity, scale, orientation, and lighting where continuity matters.

A cut can hide a change in movement, but it should not create an accidental reversal. Use a continuity note that states the subject's final position and direction at the end of each shot.

## 17. Common motion failures

| Symptom | Cause | Correction |
|---|---|---|
| Movement feels weightless | No acceleration or contact | Add momentum and a clear stop |
| Object snaps instantly | Timing is undefined | Describe acceleration and duration |
| Motion is too bouncy | Easing is too elastic | Use controlled ease-out or damped settling |
| Elements move randomly | No path or governing rule | Define trajectory and alignment |
| Action is hard to read | Poor staging or overlap | Separate the silhouette and simplify timing |
| Loop jumps | End state differs from start | Match position, velocity, and phase |
| Secondary motion distracts | Too many independent elements | Reduce motion to supporting layers |
| Camera and object movement conflict | Roles are not distinguished | State which one moves |

## 18. Prompt construction

A motion prompt should specify the initial state, moving element, trigger, path, direction, timing profile, interaction, secondary motion, camera relationship, final state, and any invariant properties.

Prefer a complete causal sentence over a stack of adjectives.

## 19. Production prompt patterns

### Heavy mechanical movement
"Begin with [OBJECT] stationary in its resting position. The mechanism engages, then the object accelerates gradually along [AXIS] with a deliberate sense of mass. It reaches [DESTINATION], decelerates, makes firm contact at [CONTACT POINT], and settles with one small damped vibration. Preserve rigid geometry and fixed mounting points. End completely still."

### Soft organic movement
"Keep [SUBJECT] in its original composition. A gentle force from [DIRECTION] causes [ELEMENT] to move with a soft delayed response. The movement follows a continuous curved path, with subtle variation rather than rigid repetition. As the force fades, the element returns toward its resting position and settles naturally. Do not change the subject's identity or introduce new objects."

### Precise UI or graphic movement
"Move [ELEMENT] from [START POSITION] to [END POSITION] along a straight [DIRECTION] path. Use a controlled ease-out and preserve exact size, alignment, and spacing. The element stops precisely on the grid and remains stable. Do not add bounce, overshoot, or rotation."

### Looping pulse field
"Arrange [ELEMENTS] in a consistent [GRID/RADIAL] pattern. A single pulse travels from [START] to [END] with a consistent phase delay between neighboring elements. Each element brightens briefly and returns to its original state. Preserve spacing and geometry. Ensure the final state aligns with the opening state for a seamless loop."

## 20. Quality assurance

Verify that the action has a clear purpose, path and direction are understandable, timing fits the clip, acceleration matches the material, contact is plausible, secondary motion supports the main action, the camera relationship is clear, and the final state resolves.

Good motion is not simply smooth. It is intentional, readable, and consistent with the world it inhabits.