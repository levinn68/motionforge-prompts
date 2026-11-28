# Worked Example: Robotic Pick-and-Place Automation Cell

## Production brief

Create a short industrial motion sequence showing a six-axis robot moving one metal component from a locating fixture into a receiving tray. The cell should feel like a clean premium industrial film. The action must be understandable, safe, and mechanically plausible. The component, robot, fixtures, and guard layout must remain stable.

## 1. Creative objective

The viewer must understand the complete pick-and-place cycle. The hero is not the robot's dramatic movement; it is the controlled relationship between gripper, workpiece, source fixture, and destination. The camera should show the whole transfer without hiding the contact points.

## 2. Protected scene specification

- One six-axis industrial robot with a fixed base.
- One two-finger parallel gripper.
- One rectangular metal component with a single visible machined slot.
- One source locating fixture on the left.
- One empty receiving tray on the right.
- Fixed safety enclosure and transparent guard panels.
- Clean factory lighting with neutral floor and restrained warning markings.

Do not add a second robot, duplicate component, extra fixture, or unrequested conveyor.

## 3. Action choreography

| Phase | Action | Mechanical requirement |
|---|---|---|
| 1 | Robot waits above source fixture | Base and fixtures remain fixed |
| 2 | Gripper aligns over component | Fingers centered on two side faces |
| 3 | Arm descends | Vertical approach, no sideways clipping |
| 4 | Gripper closes | Component becomes attached only after contact |
| 5 | Arm lifts | Component clears fixture before lateral travel |
| 6 | Arm transfers | Smooth arc with stable component orientation |
| 7 | Arm aligns and descends | Component aligns with tray slot |
| 8 | Gripper releases | Tray supports component before fingers open |
| 9 | Arm retracts | Tool clears tray and returns to safe pose |

## 4. Camera and visual direction

Use a fixed three-quarter view from outside the safety enclosure. The frame must include robot base, gripper, source fixture, transfer corridor, and receiving tray. Avoid a close-up that hides the robot path. Use soft overhead industrial lighting, realistic metal reflections, and a clean neutral palette. Keep the camera still so the viewer can inspect the sequence.

## 5. Copy-ready master prompt

“Create a premium industrial motion sequence inside one clean guarded automation cell. Show exactly one six-axis industrial robot with a fixed base and a two-finger parallel gripper. On the left, place one locating fixture holding a single rectangular machined metal component. On the right, place one empty receiving tray. Keep the transparent safety enclosure, floor markings, fixture positions, robot base, and lighting stable.

Begin with the robot gripper hovering above the component. The robot makes a small alignment correction, then descends vertically until the two gripper fingers meet the component's opposite side faces. The fingers close only after contact. The component remains supported by the fixture until the gripper has secured it. The robot then lifts vertically until the component is fully clear of the fixture.

Move the arm along one smooth controlled arc toward the receiving tray. Keep the component rigid and preserve its orientation throughout the transfer. Align the component above the tray slot, descend until the tray supports its weight, then open the gripper. The robot retracts vertically to a safe clearance pose. Finish with the component resting in the tray and the gripper clearly separated from it.

Use a fixed three-quarter camera outside the guard, showing the full robot path and both fixtures. Use neutral overhead industrial lighting, restrained metallic highlights, and realistic contact shadows. Preserve the robot geometry, gripper dimensions, component shape, fixture positions, and safety enclosure. No teleporting parts, no extra arms, no duplicate workpieces, no gripping through solid surfaces, no floating payload, and no camera orbit.”

## 6. Why the action order matters

The component must remain supported by the fixture until the gripper has made contact. It must clear the fixture before horizontal movement. At the destination, the tray must support the component before the gripper releases. These are not decorative details; they are the causal logic that makes the sequence understandable.

## 7. Failure diagnosis

| Failure | Cause | Repair |
|---|---|---|
| Component teleports | Transfer path is not stated | Define lift-clear, travel, align, descend, release |
| Gripper closes too early | Contact order is vague | State that fingers close only after reaching the side faces |
| Part clips through fixture | Clearance is missing | Require vertical lift until fully clear |
| Part floats after release | Support transition is omitted | State tray supports the part before opening |
| Robot path is hidden | Camera framing is too tight | Use a fixed three-quarter wide view |
| Robot gains extra joints | Geometry is not anchored | Use a reference asset or deterministic rig |

## 8. Acceptance criteria

- [ ] Exactly one robot and one workpiece are visible.
- [ ] Source and destination fixtures remain fixed.
- [ ] Gripper aligns before closing.
- [ ] Workpiece clears the source fixture before transfer.
- [ ] Workpiece orientation remains stable.
- [ ] Destination supports the workpiece before release.
- [ ] Robot retracts to a safe pose.
- [ ] Camera shows the complete action.
- [ ] No unsupported industrial performance claims are added.

## 9. Deterministic production path

For engineering accuracy, animate the robot using a kinematic rig or a validated robot path, then render the enclosure, fixtures, and workpiece from a controlled 3D scene. Generative video can help explore lighting, material, and editorial style, but it cannot certify collision clearance or robot safety.
