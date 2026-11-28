# Environment Design and Worldbuilding Prompt Library

A deep prompt library for designing locations that feel spatially coherent, visually authored, and usable across multiple shots. It covers natural landscapes, interiors, urban environments, science-fiction spaces, fantasy settings, and abstract worlds.

## 1. Environment as a system

An environment is not a background adjective. It is a system with:
- **Spatial structure:** boundaries, scale, paths, thresholds, foreground, middle ground, and distance.
- **Material logic:** what surfaces are made from and how they respond to light, weather, wear, and contact.
- **Lighting logic:** source, direction, quality, color, intensity, and time-of-day behavior.
- **Atmospheric behavior:** haze, dust, rain, fog, smoke, snow, wind, and visibility.
- **Human or narrative evidence:** objects, wear patterns, signage, traces of activity, and functional details.
- **Continuity rules:** what stays fixed when the camera or shot changes.

Start with the viewer's spatial understanding. If a viewer cannot tell where the camera is, where the subject can move, or how the major surfaces relate, more decorative detail will not rescue the scene.

## 2. World premise and design logic

Write a compact world premise before adding details:
- What kind of place is this?
- What is its primary function?
- What forces shaped it?
- Who uses it?
- What is the dominant environmental condition?
- What is the visual contradiction or signature that makes it memorable?

A useful premise has cause and effect. “A coastal research station built to withstand salt storms” gives you corrosion, windbreaks, sealed windows, elevated walkways, and weathered metal. “A futuristic beautiful place” gives you almost nothing.

## 3. Spatial hierarchy

Define the environment in layers:

### Foreground
A framing element, nearby surface, silhouette, or object that gives depth. It should not obscure the main subject without a reason.

### Midground
The primary action zone. Establish where the character, product, vehicle, or event will be placed.

### Background
The larger spatial context: architecture, landscape, skyline, horizon, or distant light sources.

### Depth cues
Use scale reduction, overlap, atmospheric perspective, contrast falloff, parallax, floor lines, verticals, and repeated structures. Do not rely on blur alone to communicate depth.

### Spatial anchor list
Choose three to five anchors that must remain consistent:
- Main doorway or window.
- Dominant column, tree, rock, or tower.
- Horizon or skyline.
- Primary light source.
- Main path or axis.
- Large furniture or industrial equipment.

For multi-shot continuity, repeat these anchors in every prompt or provide a reference frame.

## 4. Functional detail and believable use

Give the location a purpose and show evidence of that purpose:
- A workshop has tool storage, task lighting, work surfaces, power routing, and signs of use.
- A medical research lab has cleanable surfaces, equipment zones, access controls, and task-specific lighting.
- A transit station has passenger paths, signage hierarchy, platform edges, and circulation space.
- A greenhouse has irrigation, condensation, growing zones, and filtered daylight.
- A fantasy archive has storage logic, access routes, dust behavior, and a reason for its architecture.

Avoid random prop accumulation. Every visible detail should support function, story, scale, or composition.

## 5. Material and aging system

Choose a limited material palette and define how it behaves:
- Metal: polished, brushed, anodized, painted, oxidized, or corroded.
- Stone: rough-cut, honed, fractured, wet, dusty, or polished.
- Wood: sealed, weathered, charred, unfinished, or lacquered.
- Glass: clear, frosted, tinted, laminated, wet, or scratched.
- Fabric: woven, stretched, translucent, heavy, damp, or sun-faded.
- Concrete: cast, polished, exposed aggregate, cracked, or stained.

Specify wear by cause. Handrails show contact wear; exposed edges chip; floors show traffic paths; metal near the sea corrodes; fabric exposed to sun fades unevenly. “Old and detailed” is not a material history.

## 6. Lighting architecture

Describe lighting as a designed system:
1. **Key source:** dominant direction and quality.
2. **Fill:** how shadows retain detail.
3. **Rim or edge:** separation from background.
4. **Practical sources:** visible lamps, screens, windows, fires, signs.
5. **Atmospheric interaction:** beams, haze, reflections, and falloff.

For natural environments, establish the sun or sky direction and the weather condition. For interiors, identify window direction, practical light placement, and whether sources are warm or cool. Keep color temperature relationships intentional.

Do not ask for “dramatic lighting” without explaining what makes it dramatic. A narrow beam through dust, a large soft skylight, a low sunset rake, or a hard overhead source each creates a different visual result.

## 7. Atmosphere and environmental motion

Atmospheric elements should have a source and direction:
- Fog follows terrain, temperature, and wind.
- Smoke rises or drifts according to heat and airflow.
- Dust appears where movement or disturbance creates it.
- Rain responds to gravity and wind direction.
- Snow accumulates on exposed horizontal surfaces and is disturbed by traffic.
- Vegetation responds to wind with different amplitudes based on size and flexibility.

Use one dominant atmospheric event per shot unless the scene is intentionally extreme. Too many independent effects make the environment look like a generic effects demo.

## 8. Weather and time continuity

If the shot changes time or weather, state the transition. Otherwise lock:
- Cloud cover.
- Sun direction and height.
- Wetness or dryness of surfaces.
- Wind direction.
- Fog density.
- Shadow direction.
- Window and practical-light state.

A wet street should not become dry between angles without an intentional time jump. A sunset should not shift to midday because the camera crossed a doorway.

## 9. Camera placement inside the world

The camera must occupy a plausible position:
- Height relative to a person or object.
- Distance from the subject.
- Lens character or field-of-view impression.
- Orientation to dominant architectural lines.
- Path through the environment.
- Whether the camera can physically pass through openings.

For a moving camera, define obstacles and clearance. A camera should not pass through walls, furniture, or a subject unless the move is deliberately impossible or abstract.

## 10. Environment prompt skeleton

“Create [LOCATION TYPE] designed for [FUNCTION / WORLD PREMISE]. Establish a clear spatial layout with [FOREGROUND], [MIDGROUND ACTION ZONE], and [BACKGROUND ANCHORS]. Use [MATERIAL PALETTE] with wear caused by [ENVIRONMENTAL HISTORY]. Light the space from [KEY SOURCE AND DIRECTION], with [FILL / PRACTICALS] and [ATMOSPHERIC RESPONSE]. Include [FUNCTIONAL DETAILS] while keeping the primary action area uncluttered. Preserve [CONTINUITY ANCHORS]. The camera begins at [POSITION] and [CAMERA PATH], ending at [FINAL COMPOSITION].”

## 11. Copy-ready environment prompts

### A. Coastal research station

“Create a remote coastal research station built to withstand persistent salt wind. Establish a low concrete service building in the midground, a narrow raised walkway leading toward it, and a dark ocean horizon in the background. Use weathered galvanized steel, salt-stained concrete, thick laminated windows, and rubberized walkway surfaces. Show corrosion only on exposed metal edges and fasteners. A cold overcast sky provides broad soft illumination, while a few warm interior practical lights glow through the windows. Wind moves sparse coastal grass in one consistent direction. Keep the walkway clear as the main camera path. Begin at human eye level near the access gate and make a slow forward push toward the entrance. Preserve the building silhouette, ocean horizon, and wind direction.”

### B. Premium architectural interior

“Create a calm contemporary gallery interior with a strong central axis. Use pale honed limestone floors, warm walnut wall panels, thin blackened-metal reveals, and large clear glass openings. Keep the architecture restrained and functional, with one sculptural object in the central midground and no unnecessary furniture. Soft daylight enters from high windows on frame left, creating long diffuse floor reflections without clipping the stone texture. Add subtle warm practical lighting in recessed ceiling channels. The camera begins low enough to show floor texture, then makes a slow level dolly forward along the central axis. Keep vertical lines straight and preserve the placement of the openings and sculpture.”

### C. Rain-soaked neon-free city

“Create a dense contemporary city street immediately after rainfall, avoiding cyberpunk neon clichés. Use dark asphalt with shallow irregular puddles, aged brick facades, brushed metal shutters, warm shop interiors, and restrained street signage. The street recedes toward a soft atmospheric vanishing point. Overcast blue-grey sky light fills the street while a few warm practical windows create localized contrast. Rain has stopped; only occasional drops fall from awnings. Reflections follow the actual signs and windows rather than forming random colored streaks. Begin at sidewalk height and track slowly forward past the storefronts, keeping the street axis stable.”

### D. Ancient archive chamber

“Create an immense archive chamber carved into pale limestone, with stacked galleries, narrow stairways, and a central reading platform. The architecture should feel built for storage and retrieval, not as a decorative fantasy palace. Use worn stone steps, dark timber shelving, aged bronze fittings, and cloth-bound volumes. A high roof opening sends one broad shaft of daylight through fine dust, while low oil lamps provide small warm pools near the shelves. Keep the central platform readable and the stair connections physically plausible. The camera makes a slow crane descent from the upper gallery toward the reading platform, preserving the central architectural axis.”

### E. Abstract spatial world

“Create a minimal abstract space built from three large translucent planes and one suspended dark geometric form. Establish a clear horizonless environment with visible depth through overlap, scale, and soft shadow. Use frosted glass, matte graphite, and a restrained pale silver palette. A broad soft source from upper left creates gentle internal scattering and a readable shadow beneath the suspended form. The planes remain fixed while the central form rotates slowly around one vertical axis. The camera makes a subtle lateral slide to reveal parallax. Avoid random particles, extra geometry, or decorative interface elements.”

## 12. Multi-shot environment continuity

For every shot in the same location, carry a location continuity block:
- Environment ID or name.
- Spatial anchors and their screen positions.
- Material palette.
- Key light direction and quality.
- Weather and atmosphere state.
- Main subject's path through the space.
- Time-of-day state.
- Objects that may move and who moves them.

When changing camera angle, change perspective, not the underlying architecture. A doorway does not migrate to the opposite wall. A window remains on the same side of the room. A staircase maintains its direction and connection.

## 13. Failure diagnosis

| Symptom | Cause | Repair |
|---|---|---|
| Location feels like a generic set | No functional premise | Define who uses the space and what work happens there |
| Architecture changes between shots | No spatial anchors | Lock openings, axes, and landmark placement |
| Materials look synthetic | Material names lack surface behavior | Specify roughness, reflection, wear, and light response |
| Fog obscures everything | No density or depth hierarchy | Keep foreground clear and place atmosphere in distance |
| Reflections are random | Reflection sources are not defined | Tie reflections to visible windows, signs, and lights |
| Camera passes through objects | Path lacks clearance | Define physical route and obstacles |
| Time of day drifts | Light direction and sky state are omitted | Repeat the continuity block across shots |

## 14. Review checklist

- The location has a clear function or world premise.
- Foreground, action zone, and background are distinct.
- Three to five spatial anchors are defined.
- Material choices have a plausible history.
- Lighting has a source, direction, and quality.
- Atmospheric effects have causes and directions.
- Weather and time remain continuous.
- Camera position and path are physically plausible.
- Functional details support the story instead of cluttering it.
- The environment can be reused consistently across shots.

## 15. Production fallback

For exact architecture, repeated camera paths, or multi-shot continuity, use a blockout or 3D scene with fixed geometry, lighting, and camera transforms. Use generative video for atmosphere, surface exploration, and concept variations. A reference image can guide a single view, but it does not automatically define the unseen sides of a location.
