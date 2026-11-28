# UI, Interface, and HUD Motion Prompt Library

A handbook for directing animated interfaces, dashboards, holographic displays, control panels, maps, data overlays, and futuristic HUD graphics. The emphasis is on information hierarchy, readable transitions, stable layout, and avoiding decorative motion that damages usability.

## 1. Interface motion has a communication job

Every animated interface element should answer at least one question:
- What appeared?
- What changed?
- What is selected?
- What is loading?
- What is connected?
- What action succeeded or failed?
- Where should the viewer look next?

If an animation does not clarify state, hierarchy, causality, or brand character, remove it. A HUD is not improved by adding random rings, unreadable microtext, and glowing lines everywhere.

## 2. Define the information architecture first

Before animation, list:
- Primary information.
- Secondary information.
- Controls and affordances.
- Status and feedback.
- Navigation or spatial orientation.
- Decorative elements, if any.

Assign a hierarchy. One primary panel or data point should lead. Secondary labels support it. Decorative marks should never compete with actionable information.

## 3. Layout and safe composition

Define:
- Frame aspect ratio and safe margins.
- Panel grid and alignment.
- Primary focal region.
- Text baseline and label positions.
- Spacing and grouping.
- Areas that must remain unobstructed.
- Whether the interface is a full-screen UI or an overlay on footage.

For overlay graphics, keep the underlying film composition intact unless the user explicitly requests a re-layout. Do not move the subject simply to make room for a fictional HUD.

## 4. Typography and exact text

Text is content, not texture. Protect:
- Exact wording and spelling.
- Case and punctuation.
- Numerals, units, and symbols.
- Line breaks and hierarchy.
- Font role and weight.
- Contrast and reading duration.

Do not ask a generative video model to invent dense readable interface copy. Use placeholders for exploratory visuals or render final text deterministically in a graphics pipeline. Never fabricate operational readings, warnings, or system states that could be mistaken for real telemetry.

## 5. Interface state transitions

A UI animation should have a state model:
- Hidden to visible.
- Idle to active.
- Unselected to selected.
- Loading to complete.
- Connected to disconnected.
- Collapsed to expanded.
- Warning to acknowledged.
- Data update from previous to new value.

Describe what changes and what remains fixed. If a panel expands, define its anchor and whether surrounding content moves or stays. If a value updates, preserve label and unit alignment.

## 6. Motion vocabulary for UI

- Fade: reveal without spatial travel.
- Slide: communicate direction or grouping.
- Scale: emphasize emergence or focus.
- Mask reveal: show content through a defined boundary.
- Draw-on: reveal a line or path progressively.
- Morph: transform between related shapes with clear correspondence.
- Pulse: indicate active state sparingly.
- Stagger: establish hierarchy across related elements.
- Parallax: create depth only when the interface is spatial.
- Snap: confirm a discrete state change.

Avoid combining all motion types in one transition. Choose a primary behavior and one supporting accent.

## 7. Holographic and spatial interface language

For a holographic interface, define:
- Projection origin or anchor.
- Panel plane and orientation.
- Depth layers.
- Emissive intensity and transparency.
- Occlusion relationship to the subject.
- Interaction source, if a hand or controller is visible.
- Whether the interface is physical, projected, or purely graphic.

A hologram should not become a random cloud of symbols. Keep the panel geometry and information hierarchy stable. Use restrained bloom and preserve dark negative space.

## 8. Data visualization and truthful telemetry

If the interface displays data:
- Use supplied values only.
- Preserve units and labels.
- Do not interpolate or invent measurements.
- Distinguish illustrative values from real telemetry.
- Keep chart axes and legends stable.
- Show uncertainty or missing values honestly.

For concept art, label the display as illustrative or use clearly fictional non-operational content. A generated warning or diagnostic reading should not be presented as an actual device status.

## 9. Camera and UI relationship

Choose whether the UI is:
- Screen-space: fixed to the frame.
- Object-space: attached to a physical screen or device.
- World-space: located in the environment.
- Camera-facing: oriented toward the viewer.
- Tracked overlay: composited onto moving footage.

Do not let a screen-space panel drift with the camera. Do not make a world-space hologram behave like a flat screen overlay unless that is intentional.

## 10. UI prompt skeleton

“Create [INTERFACE TYPE] communicating [PRIMARY INFORMATION / STATE]. Keep [LAYOUT, TEXT, AND DATA INVARIANTS] fixed. Begin in [INITIAL STATE], then [PRIMARY TRANSITION] from [ANCHOR / DIRECTION]. Reveal [CONTENT] in [HIERARCHY ORDER], with [TIMING AND EASING IMPRESSION]. Use [COLOR, MATERIAL, AND LIGHT RESPONSE]. Keep [SAFE AREA / SUBJECT] unobstructed. End in [FINAL STABLE STATE].”

## 11. Copy-ready interface prompts

### A. Premium dashboard reveal

“Create a clean premium analytics dashboard on a deep graphite background. Keep a clear three-column grid with one primary performance chart in the center, a compact metric column on the left, and a small status summary on the right. Reveal the interface in a deliberate hierarchy: first the page title, then the primary chart frame, then the data series, then supporting metrics. Use short opacity fades and restrained upward movement, with no elastic bounce. Preserve all supplied labels and values exactly. Keep chart axes, units, and legend aligned. End on a stable readable dashboard with no further movement.”

### B. Holographic control panel

“Show a restrained translucent holographic control panel projected above a dark console. The panel consists of one main rectangular plane and two smaller secondary cards aligned to its right. Keep the projection anchor fixed above the console. Reveal the main panel with a thin edge draw-on, then fade in the primary status indicator and two supporting data groups. Use pale cyan-white emission with minimal bloom and clear negative space. The camera remains locked. Do not add random symbols, unreadable microtext, spinning rings, or extra panels.”

### C. Navigation route interface

“Create a minimal navigation interface showing one supplied route on a dark map. Preserve the exact route geometry, start and destination markers, street labels, and map orientation from the source. Draw the route progressively from the start marker toward the destination, then pulse the destination marker once. Keep the map fixed and the route line on the correct streets. Use clear contrast and restrained animation. Do not invent roads, labels, travel times, or alternate routes.”

### D. Device boot sequence

“Show a premium device startup interface on a clean dark screen. Begin completely black. A small central brand mark fades in, followed by a thin progress line that fills smoothly from left to right. Once complete, the mark settles and the main home interface appears with a short opacity transition. Preserve the supplied logo proportions and exact text. Keep the sequence minimal and centered. No random code rain, extra symbols, glitch distortion, or unrequested sound visualization.”

### E. System alert state

“Show a dark technical control interface changing from normal status to one clear amber warning state. Keep all panel positions and labels fixed. The warning card appears in the upper-right status region with a short fade and slight horizontal slide. One small status indicator changes from neutral to amber. Preserve all supplied warning wording and values exactly. Do not create emergency red alarms, fake diagnostic codes, or unrelated flashing elements. End with the warning fully readable and stable.”

### F. Spatial HUD over footage

“Overlay a minimal spatial HUD onto the supplied moving footage without changing the underlying camera composition or subject position. Anchor one thin tracking frame to the visible object and keep its perspective aligned with the footage. Add two small callout lines that point to supplied features, then reveal their exact labels. The overlay should track smoothly without jitter and remain visually secondary to the film. Use fine white lines, low-opacity panels, and restrained cyan accents. Do not add fabricated measurements or cover the subject's face.”

## 12. Timing and easing

UI motion should communicate hierarchy:
- Short, crisp transitions for state confirmation.
- Slightly longer transitions for panel expansion.
- Staggered reveals for related information.
- A stable hold after every important state change.
- No perpetual motion on elements that are not active.

Use exact duration values only when the target renderer supports them. Otherwise describe relative speed and order. The motion should feel responsive, not sluggish or theatrical.

## 13. Accessibility and reduced motion

Consider:
- Text contrast and reading time.
- Avoiding rapid flashing.
- Not encoding status through color alone.
- Keeping essential content stable long enough to read.
- Providing a static state for reduced-motion contexts.
- Avoiding unnecessary parallax or repeated pulses.
- Maintaining clear focus and selection indication.

A cinematic interface animation may be visually striking but still fail as a usable interface. Treat accessibility as part of the design brief.

## 14. Failure diagnosis

| Symptom | Cause | Repair |
|---|---|---|
| Text becomes gibberish | Text is delegated to video generation | Render final typography in a deterministic layer |
| Panels rearrange | Layout anchors are not protected | Define grid, margins, and panel positions |
| HUD looks cluttered | No hierarchy or information budget | Remove decorative elements and select one focal panel |
| Overlay floats off subject | Coordinate space is unclear | Define screen-space, object-space, or tracked behavior |
| Values change randomly | Data is not locked | Use supplied values and render them deterministically |
| Animation feels noisy | Too many simultaneous motion types | Choose one primary transition and one accent |
| Warning looks like a real alarm | Fictional status is not distinguished | Label illustrative content and avoid fabricated diagnostics |

## 15. Negative constraints

- No invented data, telemetry, warnings, or system claims.
- No misspelled or altered supplied text.
- No random microtext or decorative code.
- No panel drift or layout reflow unless specified.
- No flashing or rapid high-contrast pulses.
- No covering the primary subject.
- No inconsistent map geometry or route placement.
- No uncontrolled bloom that reduces legibility.

## 16. Review checklist

- The interface has one clear communication goal.
- Information hierarchy is obvious.
- Layout anchors and text are protected.
- State transitions are causal and ordered.
- Motion supports comprehension.
- Screen-space and world-space behavior are distinguished.
- Data is supplied or explicitly illustrative.
- Text remains readable for sufficient time.
- Accessibility and reduced-motion needs are considered.
- Exact typography and tracking have a deterministic fallback.

## 17. Production fallback

Build final interfaces in HTML/CSS, SVG, Canvas, Remotion, or a design tool when exact text, data, alignment, interaction state, or tracking matters. Use generative video to explore atmosphere, holographic material language, and broad visual direction. Never rely on a generative model as the final authority for critical UI copy or telemetry.
