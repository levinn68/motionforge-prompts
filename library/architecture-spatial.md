# Architecture and Spatial Motion Prompt Library

This library focuses on architectural visualization, spatial storytelling, interior and exterior camera movement, structural reveals, and the relationship between geometry, light, and human scale.

## 1. Architectural intent

Start by deciding what the shot must communicate:
- Overall massing and silhouette.
- Spatial sequence and circulation.
- Material quality.
- Relationship to landscape or city.
- Human scale.
- Structural detail.
- Atmosphere and time of day.

A prompt that asks for all seven at equal priority will usually produce a busy, unfocused result. Choose one primary communication goal and one supporting goal. The camera, lens, lighting, and shot duration should serve that hierarchy.

## 2. Geometry and architectural invariants

For a building or interior, define:
- Primary volume and secondary volumes.
- Floor count and visible levels.
- Roofline and major cantilevers.
- Window and opening rhythm.
- Column and structural grid.
- Stair and ramp direction.
- Material boundaries.
- Landscape edge and ground plane.

Use explicit relationships rather than isolated adjectives. “A two-storey rectangular volume with a recessed ground floor and a projecting upper level” is more stable than “modern, bold, geometric architecture.”

If the design must match a reference, treat the reference geometry as protected. Do not invite the generator to improve the facade, add floors, alter window spacing, or invent a new roofline.

## 3. Human scale

Architecture needs scale references:
- One or two people at a believable size.
- Door height and handrail height.
- Furniture or vehicles where relevant.
- Trees or landscape elements with plausible proportions.

Do not populate every shot with crowds. A single person walking through a large space can establish scale more clearly than dozens of tiny figures.

## 4. Architectural camera grammar

### Establishing wide
Use a stable camera position that reveals the overall massing and relationship to site. Avoid extreme wide-angle distortion unless deliberately stylized.

### Approach dolly
Move toward the entrance along a clear path. Keep verticals controlled and avoid changing building proportions.

### Lateral reveal
Slide parallel to the facade to reveal depth, recesses, and material transitions. The movement should expose new information, not simply add motion.

### Crane or rise
Elevate to reveal roof geometry, courtyards, terraces, or site planning. State the start and end heights and preserve the building axis.

### Orbit
Use only when the design benefits from a changing three-dimensional view. Keep the orbit radius and subject center stable. A full orbit can make a short architectural shot feel like a real-estate carousel; use a partial orbit with intent.

### Interior walkthrough
Define the doorway, circulation path, and final spatial destination. The camera should move at a human pace and maintain plausible clearance.

## 5. Lens and perspective discipline

Use a natural architectural perspective unless the concept requires distortion:
- Keep verticals vertical for formal architectural presentation.
- Avoid extreme wide-angle stretching at the frame edges.
- Use a moderate wide view to establish room volume.
- Use a longer view to compress facade layers or landscape depth.
- Use close framing for material details, joints, and construction logic.

Do not request a “drone orbit” and a “ground-level walkthrough” in one continuous shot. Those are different camera setups and should be separate shots.

## 6. Light reveals architecture

Architecture is read through light:
- Low-angle sunlight reveals surface relief and facade depth.
- Broad overcast light reveals color and material without hard shadow.
- Grazing interior light reveals texture.
- Backlight separates translucent screens and glass.
- Night practicals reveal occupancy and circulation.
- Skylight creates a top-lit spatial hierarchy.

Specify which surfaces should catch light and which should remain quiet. Avoid making every edge glow.

## 7. Material articulation

A material prompt should state:
- Material family.
- Surface finish.
- Scale of texture.
- Reflection or scattering behavior.
- Edge and joint treatment.
- Weathering or construction state.

Example: “honed travertine with visible horizontal pores, low sheen, subtle warm variation, and crisp shadow gaps” is more useful than “luxury stone.”

## 8. Architecture prompt skeleton

“Present [BUILDING / SPACE] as [PRIMARY COMMUNICATION GOAL]. Preserve [GEOMETRIC INVARIANTS] and establish [SITE RELATIONSHIP]. Use [MATERIAL SYSTEM] with [SURFACE BEHAVIOR]. Light the architecture from [SOURCE / DIRECTION] to reveal [STRUCTURAL OR MATERIAL FEATURE]. Include [HUMAN SCALE REFERENCE]. The camera begins at [POSITION / HEIGHT], moves [PATH / SPEED], and ends on [FINAL VIEW]. Maintain straight verticals, stable proportions, and consistent openings.”

## 9. Copy-ready architectural prompts

### A. Exterior massing reveal

“Show a restrained contemporary cultural center set within a broad landscaped plaza. Preserve a low horizontal main volume, one recessed entrance court, and a taller stone-clad gallery block behind it. Use pale textured concrete, warm timber soffits, and clear low-reflection glazing. Early morning side light from frame right reveals the facade depth and casts long shadows across the plaza. Include two distant pedestrians for scale, without obscuring the entrance. Begin from a wide three-quarter view and make a slow lateral slide that reveals the recessed court. Keep vertical lines straight and preserve the building's exact massing.”

### B. Interior atrium walkthrough

“Begin just inside the main entrance of a tall daylight atrium. The camera moves forward along the central circulation axis at a steady walking pace. Reveal a planted ground-floor court, two upper-level bridges, and a skylight above. Keep the bridges connected to the correct floors and preserve the visible column grid. Use pale limestone, warm oak, and matte black steel. Broad skylight illumination creates soft shadows while small warm practical lights define the lower-level seating area. End with the full atrium visible and hold long enough to understand the vertical space.”

### C. Facade material study

“Create a close architectural study of a dark bronze facade system. Begin on a narrow vertical fin with visible brushed grain and subtle edge highlights. Slide laterally across the facade to reveal the repeated fin spacing, recessed glazing, and precise shadow gaps. Use soft overcast daylight so the bronze remains dark and tactile rather than mirror-like. Keep the fin dimensions and spacing consistent. Do not add decorative lights, signage, or unrelated facade elements.”

### D. Roof and site reveal

“Start at a low oblique view of a landscaped roof terrace, with planted grasses in the foreground. The camera rises slowly on a crane, revealing the building's stepped roof geometry and the surrounding site. Keep the roof edges, parapets, planted zones, and access paths connected and physically plausible. Use late-afternoon neutral sunlight with long soft shadows. Preserve the same building footprint and site orientation throughout the move.”

### E. Night architecture

“Present a compact civic building at blue hour. Keep the facade geometry legible against the darker sky. Warm interior light glows through selected windows, revealing a few occupied spaces, while exterior path lighting remains low and restrained. Use dark stone, clear glass, and a warm timber entrance soffit. The camera makes a slow forward push from the plaza toward the entrance, keeping verticals straight and avoiding exposure shifts that erase facade detail.”

## 10. Architectural movement patterns

| Pattern | Best use | Camera behavior | Main risk |
|---|---|---|---|
| Approach reveal | Entrance and arrival | Forward dolly | Entrance geometry changes |
| Facade parallax | Repetition and depth | Lateral slide | Windows drift |
| Courtyard reveal | Hidden inner space | Partial orbit or crane | Spatial topology breaks |
| Vertical scale reveal | Atrium or tower | Slow tilt/crane | Vertical distortion |
| Roof reveal | Site and massing | Crane rise | Roof plan becomes invented |
| Material passage | Surface quality | Macro lateral move | Texture scale changes |
| Human-scale traversal | Circulation | Walking POV | Camera path clips walls |

## 11. Continuity package for architectural sequences

Reuse this block:
- Building name or visual ID.
- Site orientation and camera approach direction.
- Floor count and massing description.
- Opening and window locations.
- Primary structural grid.
- Material schedule.
- Landscape placement.
- Sun direction and weather.
- Human scale references.
- Protected details from reference images.

When switching shots, change camera location and lens perspective while keeping the underlying design stable.

## 12. Failure diagnosis

| Symptom | Cause | Repair |
|---|---|---|
| Building gains or loses floors | Massing not protected | State floor count and roofline as invariants |
| Windows change spacing | Repetition pattern is vague | Define grid, count, rhythm, and alignment |
| Interior spaces connect impossibly | Circulation is missing | Define entrance, path, and destination |
| Vertical lines lean | Camera perspective is uncontrolled | Request level camera and corrected verticals |
| Materials look glossy | Finish and roughness are not stated | Specify matte, honed, brushed, or polished behavior |
| Human scale feels wrong | No reference objects | Add a person, door, furniture, or handrail |
| Camera move reveals invented geometry | Hidden surfaces are unconstrained | Use reference views or a controlled 3D blockout |

## 13. Negative constraints

Use only where relevant:
- No extra floors or roof structures.
- No changes to opening count or spacing.
- No warped verticals.
- No impossible stair or bridge connections.
- No floating slabs or unsupported cantilevers.
- No exaggerated lens distortion.
- No random facade lights.
- No people larger than the doors or furniture.

## 14. Review checklist

- Primary architectural message is clear.
- Massing and floor count remain stable.
- Site orientation is understandable.
- Camera path is physically plausible.
- Vertical lines and perspective match the intended style.
- Material behavior supports the design.
- Lighting reveals the chosen feature.
- Human scale is credible.
- Multi-shot continuity anchors are repeated.
- High-fidelity geometry has a deterministic fallback.

## 15. Production fallback

For client-facing architectural work, use CAD/BIM geometry or a controlled 3D scene for exact massing, openings, camera paths, and lighting. Generative video is useful for mood, weather, landscape exploration, and early art direction, but should not be treated as a reliable source of construction geometry.
