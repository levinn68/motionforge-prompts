# Mechanical and Industrial Motion Prompt Library

A production-oriented handbook for machinery, mechanisms, industrial processes, robotic systems, and engineered motion graphics. The goal is to make movement legible through mechanical cause, constraint, contact, and timing rather than decorating a machine with generic sparks and camera shake.

## 1. Read the mechanism before writing the prompt

Start by identifying what the machine does and which components actually move. Separate:
- Fixed structure: frame, housing, base, rails, guards, foundation.
- Driven components: motor shaft, crank, belt, chain, actuator, piston, gear.
- Constrained components: slider, hinge, carriage, guide, linkage.
- Contact surfaces: rollers, teeth, clamps, jaws, bearings, workpiece.
- Controls and indicators: switches, displays, lamps, gauges, sensors.
- Output: movement, force, transfer, cutting, lifting, pressing, sorting, or rotation.

Do not assume every visible component should move. A believable machine often contains many stationary structures supporting one or two clearly moving assemblies.

## 2. Mechanical causality

A useful mechanical prompt answers:
1. What initiates the motion?
2. Which component receives the drive?
3. How is motion transmitted?
4. What constraint determines the path?
5. Where does contact or load occur?
6. What visible result proves the mechanism worked?

For example, a linear actuator does not merely “move a platform.” The actuator rod extends along its axis, pushes a guided carriage, the carriage travels along parallel rails, and the load rises while remaining level. Describe that causal chain.

## 3. Degrees of freedom and constraints

Define the intended movement:
- Revolute: rotates around a fixed axis.
- Prismatic: translates along a fixed axis.
- Helical: rotates and translates along an axis.
- Planar: moves within a plane.
- Linkage: connected parts follow a constrained relationship.
- Compliant: bends or flexes under load.
- Free body: moves without a fixed mechanical joint, subject to forces.

Limit the number of active degrees of freedom in one short shot. If a mechanism contains several moving parts, identify the primary motion and describe the secondary parts as consequences of it.

## 4. Rotation and transmission

For gears, pulleys, belts, chains, and shafts, state:
- Which axis is fixed.
- Which component is the driver.
- Which component is driven.
- Direction of rotation.
- Relative speed only when known.
- Whether contact or engagement remains continuous.

Do not invent gear ratios, tooth counts, torque, RPM, or industrial specifications. If the reference does not establish them, use qualitative terms such as slower, faster, synchronized, or counter-rotating only when visually necessary.

## 5. Linear motion and actuation

For a linear mechanism, specify:
- Starting position and end position.
- Travel axis and direction.
- Guide or rail that constrains the path.
- Acceleration profile: smooth start, constant travel, controlled stop.
- Whether the payload moves with the carriage.
- What remains level, aligned, or clamped.

A heavy carriage should not move like a weightless icon. Show a deliberate start, stable travel, and controlled deceleration. Avoid unnecessary bounce unless the mechanism is intentionally elastic.

## 6. Load, force, and contact

Describe the load path:
- Where the force enters the structure.
- Which component carries the load.
- Which surfaces make contact.
- How the workpiece responds.
- Whether deformation is visible or negligible.

For clamps, jaws, presses, grippers, and lifting devices, specify the exact contact surfaces and the point where motion stops. Do not show a clamp closing through a workpiece or a load floating without support.

## 7. Robotic arms and automation cells

A robot prompt should define:
- Base location and orientation.
- Joint sequence or broad end-effector path.
- Tool or gripper identity.
- Pick point and place point.
- Approach direction.
- Contact and release behavior.
- Safety envelope and stationary fixtures.

A clean pick-and-place sequence is: approach above the object, align, descend, grip, lift clear, travel along a smooth arc, align above destination, descend, release, retract. If precision matters, use a deterministic robot path and render rather than trusting a generated video to preserve exact joint kinematics.

## 8. Industrial environment and safety

Keep the environment functional:
- Guards and barriers remain in place.
- Operators remain outside hazardous motion zones.
- Workpieces stay on conveyors, fixtures, or supports.
- Cables and hoses have plausible routing.
- Warning lights indicate a specific state.
- Dust, coolant, steam, or sparks appear only when the process supports them.

Do not add sparks to every metal machine. Effects should be caused by cutting, grinding, welding, friction, or impact. Avoid depicting unsafe operator proximity as normal operation.

## 9. Camera grammar for machines

Choose the camera according to the mechanism:
- Locked side view: best for showing travel and linkage.
- Three-quarter view: reveals depth and component relationships.
- Macro insert: shows teeth, bearings, clamps, or contact points.
- Slow tracking: follows a carriage or workpiece.
- Top-down: clarifies sorting, layout, and process flow.
- Controlled orbit: reveals the overall assembly, not the exact mechanics.

Keep camera movement independent from machine movement unless the shot specifically requires tracking. Do not orbit around a mechanism while asking the viewer to inspect precise gear engagement.

## 10. Material and surface response

Specify surfaces by engineering purpose:
- Machined steel: directional tool marks, controlled metallic highlights.
- Cast iron: darker, granular, low sheen.
- Anodized aluminum: fine satin finish and restrained reflections.
- Painted steel: uniform coating with edge wear at contact points.
- Rubber: matte, compliant, slightly textured.
- Transparent guard: clear or lightly tinted polycarbonate with controlled reflections.
- Lubricated surfaces: localized sheen, not a wet coating over the entire machine.

## 11. Mechanical prompt skeleton

“Show [MACHINE / MECHANISM] performing [PROCESS]. Keep [FIXED STRUCTURE] stationary. [DRIVER] initiates [PRIMARY MOTION] along [AXIS / PATH], transmitting movement through [LINKAGE / TRANSMISSION] to [DRIVEN COMPONENT]. Maintain [CONSTRAINT / ALIGNMENT]. At [CONTACT POINT], [LOAD / WORKPIECE] responds by [VISIBLE RESULT]. Use [CAMERA VIEW] to make the mechanism readable. End with [STOP / RESET / FINAL STATE]. Preserve [GEOMETRY AND SAFETY INVARIANTS].”

## 12. Copy-ready prompts

### A. Linear hydraulic lifting platform

“Show a heavy industrial lifting platform rising in a controlled vertical motion. Keep the base frame fixed to the floor and preserve the platform's rectangular shape and parallel alignment. The hydraulic cylinder extends vertically beneath the platform, pushing the guided lifting assembly upward. The platform travels smoothly along its guide structure without tilting, twisting, or sliding sideways. A steel test load remains centered and stable on the deck. Begin with the platform at its lower stop, rise at a measured constant pace, then decelerate smoothly and stop at the upper position. Use a locked three-quarter side view that clearly shows the cylinder and guide relationship. Do not add extra cylinders, floating loads, bending rails, or random hydraulic leaks.”

### B. Gearbox cutaway rotation

“Present a clean engineering cutaway of a compact gearbox. Keep the housing fixed and partially transparent only in the designated cutaway region. The input shaft rotates clockwise as viewed from the exposed front face, driving the first gear pair. The meshing gears rotate in visibly compatible opposite directions while remaining engaged at the contact point. The output shaft turns smoothly with no wobble. Use a locked three-quarter technical camera and neutral studio lighting. Keep gear count, shaft positions, bearing seats, and housing geometry stable. Do not invent extra gears or imply an unprovided gear ratio.”

### C. Robotic pick-and-place

“Show one industrial robotic arm inside a clean guarded automation cell. The base and safety enclosure remain fixed. The gripper begins above a small metal component on a locating fixture. The arm descends vertically, closes the gripper around the component, lifts it clear, travels along one smooth controlled arc, and places it into an empty receiving tray. The gripper opens only after the component is supported by the tray, then retracts to a safe clearance position. Keep the component shape and orientation stable. Use a fixed three-quarter camera so the complete path is visible. No extra robot arms, teleporting parts, or contact through solid surfaces.”

### D. Conveyor sorting mechanism

“Show a compact conveyor sorting line from a slightly elevated side angle. A single row of small rectangular packages travels from left to right at a steady pace. A sensor detects one marked package and triggers a pneumatic side pusher. The pusher extends only when that package reaches the transfer point, moves it onto the adjacent collection lane, then retracts before the next package arrives. Keep all other packages moving continuously and preserve lane spacing. Use restrained indicator lights and a clean industrial environment. Do not create collisions, duplicate packages, or push unrelated items.”

### E. Mechanical press cycle

“Show a guarded mechanical press performing one controlled cycle on a flat metal workpiece. The press frame and lower die remain fixed. The upper ram descends vertically along its guides, contacts the workpiece, applies a brief compression, then retracts to its starting height. The workpiece remains centered and supported by the lower die. Use a locked side view with enough clearance to see the ram travel and contact moment. Keep the cycle deliberate and avoid exaggerated sparks, molten metal, frame flex, or a second unintended press stroke.”

### F. Rotating industrial fan

“Show a large industrial ventilation fan mounted inside a fixed circular housing. The housing, support brackets, and surrounding wall remain stationary. The central hub begins rotating smoothly, followed by the attached blades as one rigid assembly. Increase speed gradually to a stable rotation, with subtle motion blur only at the blade tips. The camera remains locked at a three-quarter front view. Preserve blade count, blade pitch, hub size, and housing geometry. Do not make the blades flex, detach, or rotate independently.”

## 13. Temporal choreography

A machine action should have a readable state progression:
- Idle: components are visibly at rest.
- Initiation: the driver begins moving.
- Transmission: connected components respond in causal order.
- Working phase: contact, travel, or process occurs.
- Deceleration: motion stops without a snap unless designed.
- End state: machine remains stable or returns to a known home position.

For cyclic machinery, state whether the shot shows one complete cycle, a partial cycle, or a continuous loop. Do not let a short clip begin halfway through a process unless that is intentional.

## 14. Continuity and geometry locks

For repeated shots, preserve:
- Machine footprint and orientation.
- Component count and placement.
- Axis and guide direction.
- Guard and enclosure layout.
- Cable and hose routing.
- Workpiece identity and position.
- Camera side and screen direction.
- Lighting and material finish.

A new camera angle changes perspective, not the machine's topology. If exact mechanical geometry matters, use CAD or a 3D assembly as the source of truth.

## 15. Failure diagnosis

| Symptom | Cause | Repair |
|---|---|---|
| Components move independently | Driver and driven relationship is missing | State the transmission chain and fixed joints |
| Gear teeth pass through each other | Engagement is delegated to generation | Use a deterministic 3D gear assembly |
| Platform tilts during lift | Guides and level constraint are omitted | Specify parallel guides and level deck |
| Gripper misses the part | Approach and contact geometry are vague | Define approach axis, grip surfaces, and release point |
| Load floats | Support and load path are absent | Identify the deck, fixture, or clamp carrying the load |
| Machine grows extra parts | Component count is not protected | Lock the visible assembly and reference geometry |
| Camera obscures process | Camera role conflicts with inspection goal | Use a locked side or three-quarter view |

## 16. Negative constraints

Use relevant constraints only:
- No extra components or duplicate workpieces.
- No gear disengagement or tooth intersection.
- No unsupported load or floating payload.
- No bending guide rails.
- No operator inside a hazardous envelope.
- No sparks without a process that produces them.
- No camera orbit during a precision inspection view.
- No unexplained change in rotation direction.

## 17. Review checklist

- The machine's function is clear.
- Fixed and moving components are separated.
- Driver and driven relationships are causal.
- Degrees of freedom are limited and stated.
- Contact and load paths are plausible.
- Camera makes the mechanism readable.
- Material response fits the component.
- Safety boundaries remain intact.
- Start and end states are unambiguous.
- Exact geometry has a CAD or 3D fallback.

## 18. Production fallback

Use CAD assemblies, rigid-body constraints, kinematic rigs, or procedural animation when gear engagement, joint limits, collision, payload support, or cycle timing must be exact. Use generated video for art direction, lighting exploration, atmosphere, and broad visual concepts. A plausible-looking machine is not necessarily a mechanically valid machine.
