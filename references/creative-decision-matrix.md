# Creative Decision Matrix for Motion Prompt Design

## 1. Purpose
This matrix helps select a visual mechanism based on the communication goal. It prevents choosing a fashionable effect before understanding the job the sequence must do.

## 2. Goal-to-mechanism selection
| Goal | Strong starting mechanism | Supporting mechanism | Avoid by default |
|---|---|---|---|
| Recognition | Stable hero framing, silhouette reveal | Light sweep, restrained orbit | Dense particles obscuring shape |
| Explanation | Progressive disclosure, stable chart | Labels, annotations, controlled camera | Fast montage without hierarchy |
| Product proof | Detail insert, demonstrable interaction | Material response, exploded view | Abstract effects without relevance |
| Emotion | Performance framing, rhythm, contrast | Focus change, restrained movement | Unmotivated camera tricks |
| Scale | Establishing wide shot, parallax | Crane or tracking movement | Tight framing that hides context |
| Precision | Locked camera, clear geometry | Minimal accent motion | Glitch and excessive distortion |
| Energy | Directional movement and acceleration | Rhythmic cuts, trails | Conflicting simultaneous camera moves |
| Luxury | Controlled reflections, low visual noise | Slow camera, negative space | Overloaded bloom and random sparkle |
| Technical credibility | Diagrammatic layout, stable axis | Data labels, subtle depth | Unsupported pseudo-scientific effects |
| Brand identity | Repeated motion grammar | Logo or type reveal | One-off effects unrelated to brand rules |

## 3. Subject-to-camera choices
| Subject | Useful framing | Useful movement | Continuity priority |
|---|---|---|---|
| Small product | Close / three-quarter | Restrained orbit or push | Geometry, logo, finish |
| Person | Medium / close-up | Motivated tracking or locked frame | Identity, face, wardrobe |
| Vehicle | Wide / tracking | Parallel track, controlled pan | Shape, direction, environment |
| Typography | Front-facing / graphic | Mask, position, scale, tracking | Exact glyphs and copy |
| Logo | Front or three-quarter | Controlled reveal | Supplied vector geometry |
| Data chart | Orthographic / stable | Progressive reveal | Axes, labels, scale |
| Abstract form | Chosen for silhouette | Procedural / orbital | Shape rules, palette, rhythm |
| Environment | Wide / establishing | Crane, dolly, traversal | Geography and screen direction |

## 4. Effect selection by intended role
| Role | Effect | Required specification |
|---|---|---|
| Reveal | Occlusion or light sweep | What hides the subject and when it clears |
| Energy | Arc, pulse, ring, or trail | Source, topology, path, and decay |
| Depth | Parallax, haze, foreground particles | Layer order and relative motion |
| Transformation | Morph, assembly, material shift | Correspondence and preserved invariants |
| Emphasis | Glow, highlight, spotlight | Target feature and duration |
| Transition | Match cut, wipe, whip, graphic bridge | Start state, mechanism, end state |

## 5. Complexity budgeting
Count independent visual events, not adjectives. Classify one primary action, one or two supporting movements, low-amplitude atmosphere, and information that needs viewing time. If multiple primary actions occur in one beat, split the beat or establish hierarchy.

## 6. One shot or multiple shots
Prefer one shot when action is understandable in one continuous space, subject continuity is critical, and camera movement can reveal the needed information. Prefer multiple shots when different scales are necessary, a time or location jump is required, comparison needs controlled framing, or a single camera path would be confusing.

## 7. Risk and fallback matrix
| Requirement | Generative risk | Safer fallback |
|---|---|---|
| Exact typography | Letter deformation and spelling drift | Composite vector/text in post |
| Exact logo | Geometry and spacing drift | Animate supplied vector asset |
| Precise chart data | Numeric and label hallucination | Build chart deterministically |
| Face preservation | Identity drift under motion | Constrain movement and use conservative animation |
| Precise camera path | Path deviation | Use controlled 3D camera or editing pipeline |
| Seamless loop | Start/end mismatch | Match loop states in deterministic timeline |
| Complex interaction | Physical inconsistency | Break into simpler shots or controlled simulation |
| Exact timing | Generative temporal variation | Assemble clips on deterministic timeline |

## 8. Decision sequence
1. Define audience takeaway.
2. Choose narrative engine.
3. Choose one primary visual mechanism.
4. Choose shot count and framing.
5. Define subject and camera motion separately.
6. Set lighting and material response.
7. Add effects only when they serve the chosen mechanism.
8. Protect continuity and information.
9. Identify generative risk.
10. Select deterministic fallback where required.

## 9. Final review
A reviewer should be able to explain why the selected framing, motion, effect, and timing support the brief without relying on vague claims such as "cinematic" or "high quality".
