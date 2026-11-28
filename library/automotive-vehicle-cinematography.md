# Automotive and Vehicle Cinematography Prompt Library

A practical handbook for directing cars, motorcycles, trucks, aircraft, boats, and other vehicles in generated video. It focuses on vehicle identity, physical motion, road or terrain contact, camera rigs, reflections, and continuity across moving shots.

## 1. Vehicle identity is a protected design

Define the vehicle before describing the shot:
- Body type and overall silhouette.
- Wheel count, wheelbase, and stance.
- Roofline, hood, cabin, and rear profile.
- Lighting signatures and grille geometry.
- Paint color and finish.
- Glass tint and trim.
- Wheels, tires, mirrors, spoilers, racks, and accessories.
- Visible badges or markings when supplied and permitted.

If a reference image defines the vehicle, preserve its actual design. Do not invite the generator to make the car more futuristic, aggressive, luxurious, or aerodynamic unless redesign is intended.

## 2. Vehicle motion and contact

A vehicle's movement is grounded by tire or surface contact:
- Direction of travel.
- Speed impression and acceleration.
- Wheel rotation consistent with forward movement.
- Suspension response to road surface.
- Steering angle and path curvature.
- Body roll or pitch only when caused by turning, braking, or acceleration.
- Contact shadows and tire deformation appropriate to the shot.

Avoid asking for high speed, sharp turns, drifting, and stable close-up reflections simultaneously in one short shot. Pick the primary driving behavior.

## 3. Road and terrain continuity

Define:
- Road width and lane markings.
- Travel lane and direction.
- Surface material and wetness.
- Curvature and grade.
- Guardrails, curbs, signs, and roadside landmarks.
- Weather and visibility.
- Other traffic and separation distance.

The road should not change lane count or reverse direction mid-shot. A vehicle should stay grounded on the road plane and not clip through barriers. For off-road work, state whether the terrain is gravel, sand, mud, snow, or rock and how the tires respond.

## 4. Camera rig grammar

### Tracking car-to-car
A camera vehicle follows or leads the hero vehicle at a controlled relative distance. Keep both travel directions consistent and avoid accidental collision.

### Side tracking
The camera travels parallel to the vehicle, holding a side profile and stable screen position. Use this for design and wheel detail.

### Front three-quarter chase
The camera moves ahead of the vehicle, looking back at its front. Keep road perspective and relative speed coherent.

### Rear chase
The camera follows behind, revealing road and rear lighting. Avoid camera clipping through the vehicle.

### Static pass-by
The camera stays fixed while the vehicle crosses the frame. This is often the cleanest way to show speed and silhouette.

### Interior POV
The camera sits at a plausible cabin location. Keep dashboard, steering wheel, windshield, and road orientation stable.

Choose one rig per shot. Do not combine drone orbit, wheel macro, interior POV, and side tracking in a single continuous movement.

## 5. Lens, reflections, and paint

Vehicle surfaces are highly reflective. Specify what should reflect:
- Studio softboxes or strip lights.
- Sky and landscape.
- Roadside architecture.
- Moving highlights caused by camera tracking.
- Headlights and taillights at night.

Keep reflections coherent with the environment. Avoid random bright streaks that look painted onto the body. For premium product work, use controlled studio reflections that describe the body curvature without hiding panel lines.

## 6. Speed and motion blur

Describe speed through multiple consistent cues:
- Wheel rotation.
- Background parallax.
- Road texture flow.
- Suspension response.
- Relative camera speed.
- Motion blur direction and intensity.

Do not rely on a speedometer or unreadable dashboard text. For a controlled commercial shot, use moderate blur and preserve the vehicle silhouette. For high-speed action, prioritize path and contact before adding camera shake.

## 7. Vehicle handling and dynamic behavior

- Braking: forward pitch, wheel deceleration, stable lane path.
- Acceleration: rearward load transfer, increasing wheel speed, controlled forward travel.
- Cornering: steering input, curved path, modest body roll.
- Drift: deliberate slip angle, tire smoke only if justified, controlled recovery.
- Bump: suspension compression and rebound tied to a visible road feature.
- Water spray: tires displace water from contact patches in a direction consistent with travel.
- Gravel: small particles eject from tire contact, not from random body panels.

For safety and realism, avoid showing a vehicle performing impossible maneuvers on public roads as if they were normal driving. If the shot is stylized, make its fictional or controlled setting clear.

## 8. Vehicle prompt skeleton

“Show [VEHICLE IDENTITY] traveling [DIRECTION] on [ROAD / TERRAIN]. Preserve [DESIGN INVARIANTS]. The vehicle [PRIMARY MOTION] with [STEERING / SUSPENSION / CONTACT RESPONSE]. The camera uses [RIG] at [RELATIVE POSITION] and maintains [FRAMING]. Use [LIGHTING / REFLECTION LOGIC] and [MOTION BLUR LEVEL]. End with [FINAL POSITION / ACTION]. Keep road geometry, wheel contact, and vehicle proportions stable.”

## 9. Copy-ready vehicle prompts

### A. Premium studio orbit

“Present the exact supplied sports coupe in a dark premium studio. Preserve its body silhouette, wheelbase, wheel design, grille, headlight shape, mirrors, paint color, glass tint, and all visible trim. The vehicle remains stationary on a matte studio floor. A controlled camera makes a slow partial orbit from front three-quarter to side three-quarter, maintaining a constant distance and level horizon. Long softbox reflections travel smoothly across the paint and reveal the hood, shoulder line, and door curvature. Keep reflections coherent and avoid changing panel geometry. Do not add badges, vents, spoilers, or extra lights.”

### B. Mountain road tracking shot

“Show the same dark touring car traveling steadily along a clean mountain road from left to right. Keep the road lane, guardrail, rock face, and distant tree line consistent. The car remains centered in its lane with believable tire rotation and subtle suspension response to the road. Use a parallel side-tracking camera at matching speed, preserving a stable side profile and moderate background parallax. Soft late-afternoon light reveals the paint without harsh glare. No drifting, lane changes, duplicate vehicles, or wheel deformation.”

### C. Wet city night pass-by

“Use a locked low camera near the curb on a rain-wet city street at night. One compact electric vehicle approaches from the distance and passes from frame left to frame right. Preserve its exact body silhouette and lighting signature. Wet asphalt reflects the visible street lamps and storefront windows in long but restrained reflections. Tire spray remains close to the contact patches and trails backward with the vehicle's movement. Keep the camera fixed and allow the background to remain stable. Do not add neon signage, random light streaks, or extra traffic.”

### D. Motorcycle cornering

“Show one motorcycle entering a broad controlled corner on a closed track. Preserve the motorcycle's frame, tank, fairing, wheel size, tire profile, and rider equipment. The motorcycle follows one smooth curved path with a modest lean angle appropriate to the turn. Both tires remain in contact with the track. The rider's head stays oriented toward the exit. Use a front three-quarter tracking camera that maintains a consistent distance and does not cross the vehicle's direction of travel. End as the motorcycle begins to straighten on corner exit.”

### E. Interior driving POV

“Create a stable driver's-eye view from inside a modern car traveling along a straight, quiet road. Preserve the steering wheel, dashboard, windshield frame, side mirrors, and road orientation. The driver's hands remain on the wheel in a natural position. Small steering corrections are subtle and do not cause the road to jump. Daylight and roadside trees pass consistently outside the windshield. Keep the camera fixed at the driver's eye position. Avoid changing dashboard layout, inventing readable instrument text, or moving the steering wheel independently of the vehicle.”

### F. Heavy truck industrial arrival

“Show a large delivery truck moving slowly into an industrial loading bay. Preserve the truck's cab shape, trailer length, wheel count, mirrors, and paint markings. The truck approaches in a straight path, brakes smoothly, and stops with the rear aligned to the loading dock. Wheels rotate consistently with travel and stop at the final position. Use a fixed elevated three-quarter camera that shows the truck and dock relationship. Keep the dock, barriers, and ground markings fixed. No trailer bending, floating wheels, or sudden reversing.”

## 10. Multi-shot continuity

Carry a vehicle continuity block across shots:
- Vehicle identity and reference.
- Travel direction and screen direction.
- Road or terrain layout.
- Weather and surface wetness.
- Wheel and tire design.
- Lighting signature.
- Camera side and relative position.
- Vehicle state: parked, moving, braking, turning, or stopped.

If the edit changes camera side, establish the new angle without reversing the vehicle's travel direction accidentally. Maintain screen direction unless a deliberate crossing of the axis is planned.

## 11. Failure diagnosis

| Symptom | Cause | Repair |
|---|---|---|
| Vehicle design changes | Identity is described too loosely | Lock silhouette, lights, wheels, and trim from reference |
| Wheels slide | Wheel rotation and contact are not specified | State direction, speed impression, and tire-ground contact |
| Road changes shape | No lane and landmark continuity | Lock road width, markings, curvature, and roadside anchors |
| Reflections look painted on | Reflection sources are undefined | Tie highlights to studio lights, sky, or visible surroundings |
| Camera crosses travel axis | Camera rig and direction are vague | State rig location and screen direction |
| Car floats | Ground plane and suspension response are missing | Define contact shadow, tire contact, and suspension |
| Motion blur hides design | Blur is not prioritized | Reduce blur and use a static pass-by or matched tracking speed |

## 12. Review checklist

- Vehicle identity and proportions remain stable.
- Wheels and tires match the vehicle design.
- Travel direction is consistent.
- Road or terrain has stable geometry.
- Tire contact and suspension response are believable.
- Camera rig is singular and physically plausible.
- Reflections match the environment.
- Motion blur supports rather than hides the subject.
- Multi-shot screen direction is intentional.
- Exact vehicle fidelity has a reference or 3D fallback.

## 13. Production fallback

Use a 3D vehicle asset, physics-based vehicle rig, or controlled live-action plate when exact wheel rotation, steering, reflections, body geometry, or road contact matters. Generated video is valuable for moodboards, commercial concepts, lighting exploration, and broad cinematic movement, but it should not be treated as a validated vehicle dynamics simulation.
