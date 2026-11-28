# Worked Example: A Research Station Revealed by Coastal Wind and Particle Motion

## User brief

Create a ten-second cinematic motion graphic for a remote coastal research station. The camera moves from an access gate toward the building. Sea fog drifts across the distant background, wind moves the grass, and a restrained field of fine particles briefly reveals the station's sensor network. The building geometry must remain stable. The result should feel grounded and premium, not like a generic science-fiction trailer.

## 1. Creative interpretation

This is an environment reveal with a secondary technical visualization. The station must be understood first as a real place. The particle network should be a brief explanatory accent, not a permanent layer of glowing decoration.

The visual hierarchy is:
1. The access path and station silhouette.
2. The building material and coastal weather.
3. The sensor network as a short, readable accent.
4. The final entrance composition.

The camera has one job: move forward along the access path. The weather has one dominant direction. The particle system has one clear source and destination. These systems should not compete.

## 2. Environment continuity block

**Location identity:** remote coastal research station.

**Spatial anchors:**
- Metal access gate in the foreground.
- Narrow raised walkway leading toward the building.
- Low concrete service building in the midground.
- Two tall antenna masts behind the roofline.
- Dark ocean horizon in the far background.

**Protected geometry:**
- One-storey rectangular building.
- Recessed main entrance on the front facade.
- Fixed window count and spacing.
- Two antenna masts with stable height and separation.
- Walkway remains connected to the gate and entrance.

**Material system:**
- Salt-stained concrete with subtle water marks.
- Weathered galvanized steel on gate and railings.
- Dark rubberized walkway surface.
- Low-reflection laminated glass.
- Coastal grass with narrow blades and uneven height.

**Weather state:**
- Cold overcast daylight.
- Wind moves consistently from frame left to frame right.
- Sea fog remains concentrated around the distant horizon.
- Near foreground stays clear enough to read the walkway.

## 3. Temporal plan

| Beat | Time | Camera and environment | Particle system |
|---|---:|---|---|
| Establish | 0-2s | Wide view from the gate; station silhouette and ocean horizon visible | No particles |
| Approach | 2-4s | Slow forward dolly along walkway; grass responds to left-to-right wind | A few faint points appear near the antenna bases |
| Technical reveal | 4-6.5s | Camera continues forward at the same speed; building remains stable | Fine lines and points connect the antenna masts into a restrained sensor-network diagram |
| Dissipation | 6.5-8s | Fog crosses the distant horizon; entrance becomes more prominent | Network lines fade from outer nodes inward; no explosion or scatter |
| Resolve | 8-10s | Camera settles on the recessed entrance and holds | Only a subtle point remains near each antenna base, then disappears |

## 4. Camera grammar

Use a single slow forward dolly, aligned with the walkway centerline. Camera height remains near human eye level. Keep the horizon stable and the building centered slightly above the walkway vanishing point. Do not orbit, crane, tilt dramatically, or change focal length during the move.

The forward path must remain physically clear of the gate, railings, and entrance structure. The camera stops before crossing the entrance threshold.

## 5. Weather and atmosphere behavior

Wind affects only the elements that should respond:
- Grass bends gently from left to right.
- A loose cable near the antenna mast may move slightly if visible.
- Fog drifts across the distant horizon in the same direction.
- The building, gate, walkway, and antenna masts remain fixed.

Do not make the whole frame turbulent. Do not let fog cover the station entrance. The weather should create depth and place, not hide the subject.

## 6. Particle network behavior

The sensor network is an illustrative motion graphic, not a claim about a real station's equipment or data. It should appear only as a brief visual layer:
- Nodes originate near the two antenna bases.
- Thin lines connect nodes in a clean, sparse network.
- The network follows the station's perspective plane without floating randomly in front of the building.
- The lines use restrained cool-white emission with minimal bloom.
- The network remains readable for a short hold, then fades cleanly.

If the exact topology matters, render the network as a deterministic overlay. A generative model may distort node count, line connections, or alignment.

## 7. Copy-ready master prompt

“Create a grounded premium cinematic ten-second reveal of a remote coastal research station. Begin from a wide human-eye-level view just outside a metal access gate. A narrow raised walkway leads directly toward a low one-storey rectangular concrete service building. Keep the recessed entrance, window count and spacing, two antenna masts behind the roofline, gate, walkway, railings, and dark ocean horizon consistent throughout the shot.

Use salt-stained concrete, weathered galvanized steel, dark rubberized walkway surfaces, low-reflection laminated glass, and sparse coastal grass. Light the scene with cold overcast daylight and soft directional contrast. A steady coastal wind moves from frame left to frame right. Grass bends gently in that direction, while sea fog drifts only across the distant horizon. Keep the near foreground and entrance clear.

The camera makes one slow, level forward dolly along the center of the walkway toward the building. Maintain a stable horizon, human eye-level camera height, and consistent perspective. Do not orbit, crane, roll, or change focal length. Keep the building geometry fixed and do not allow the camera to pass through the gate, railings, or facade.

As the camera approaches, introduce a restrained technical visualization around the two antenna masts. A few fine cool-white points appear near the mast bases. Thin lines connect them into a sparse sensor-network diagram that follows the perspective of the station. Keep the network behind the main architectural silhouette where appropriate and avoid covering the entrance or windows. Hold the network briefly, then fade the connecting lines from the outer nodes inward. Do not turn the effect into an explosion, random particle cloud, or bright holographic interface.

Continue the same forward camera movement as the fog drifts across the far ocean horizon. Resolve on a clear medium-wide view of the recessed entrance and hold. Preserve the building massing, antenna positions, walkway alignment, weather direction, and material palette from beginning to end. The station must remain a believable physical place; the particle network is a short explanatory accent only.”

## 8. Negative constraints

- No extra floors, windows, antenna masts, or buildings.
- No change to the walkway connection or building footprint.
- No camera orbit, roll, sudden zoom, or impossible path.
- No fog covering the entrance or near walkway.
- No wind direction reversal.
- No random glowing symbols, labels, or pseudo-readable text.
- No particle explosion or dense particle cloud.
- No network lines that change topology while visible.
- No unverified claims about the station's real sensor capabilities.

## 9. Model adaptation and deterministic fallback

Use the master prompt as the portable creative specification. Keep duration, aspect ratio, seed, and reference-image controls separate from the prompt and verify them against the chosen generator's current documentation.

For high-fidelity results, use:
- A 3D blockout or architectural asset for the building, gate, walkway, and camera path.
- A simple wind animation for grass.
- A depth-controlled fog layer for the horizon.
- A vector or 3D overlay for the sensor network.
- A final compositing pass to control line opacity and fade timing.

Generative video can help explore atmosphere, surface appearance, and broad movement. It should not be the authority for exact architecture or exact network topology.

## 10. Failure diagnosis

| Failure | Cause | Correction |
|---|---|---|
| Building changes shape | Geometry is not anchored | Use fixed reference views or 3D blockout |
| Fog hides the entrance | Atmospheric density is uncontrolled | Restrict fog to the distant horizon |
| Camera drifts off walkway | Path is not explicit | Align camera with the walkway centerline |
| Grass and fog move in opposite directions | Wind direction is not unified | Repeat the left-to-right direction in every weather instruction |
| Particle network becomes a hologram UI | Visual language is too broad | Specify only nodes and thin connecting lines |
| Lines connect incorrectly | Exact topology is delegated to generation | Composite a deterministic network overlay |
| Scene feels like generic sci-fi | Environment lacks functional detail | Preserve weathering, access path, service building, and realistic light |

## 11. Acceptance checklist

- [ ] Building footprint, floor count, windows, and antenna masts remain stable.
- [ ] Camera travels forward along the walkway without changing direction.
- [ ] Wind direction is consistent across grass and fog.
- [ ] Fog stays in the distance.
- [ ] The station remains the primary subject.
- [ ] Particle network appears only as a brief secondary accent.
- [ ] Node and line structure is sparse and readable.
- [ ] Network fades cleanly without an explosion.
- [ ] Final entrance composition holds.
- [ ] Exact architecture and network topology have a deterministic fallback.

## 12. Why this example works

The shot has two systems with different priorities. The environment is continuous and physically grounded; the network visualization is temporary and graphic. Separating their rules prevents the technical effect from taking over the location reveal. The camera also remains simple, which makes continuity easier to preserve and the final composition easier to judge.
