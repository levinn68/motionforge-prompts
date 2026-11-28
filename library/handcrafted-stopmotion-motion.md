# Handcrafted, Miniature, and Stop-Motion Motion Prompt Library

A handbook for directing tactile animation styles: stop-motion, clay, puppets, paper cutouts, miniatures, practical props, handmade sets, and deliberately imperfect motion. The aim is to preserve the charm of physical materials while keeping object identity, scale, and movement coherent.

## 1. Define the physical medium

Choose the medium before writing the action:
- Clay: soft surface, fingerprints, slight deformation, matte or satin finish.
- Paper cutout: flat layers, visible edges, hinge-like pivots, cast shadows.
- Fabric puppet: stitched seams, soft compression, articulated limbs.
- Wooden puppet: carved forms, painted surfaces, joint seams.
- Miniature set: practical scale cues, shallow depth of field, material texture.
- Found-object animation: recognizable real objects with intentional repositioning.
- Replacement animation: discrete shape changes between held poses.

Do not mix incompatible material cues accidentally. A clay character should not suddenly behave like polished metal or translucent glass unless the transformation is the subject.

## 2. Preserve handmade imperfections

Useful tactile details include:
- Fingerprints and subtle clay surface variation.
- Paper fibers and cut edges.
- Tiny paint irregularities.
- Fabric weave and visible stitching.
- Slight set wear and practical dust.
- Small frame-to-frame position changes consistent with stop-motion.

Imperfect does not mean sloppy. Preserve the character silhouette, set geometry, and prop identity while allowing subtle surface irregularity.

## 3. Frame-by-frame movement language

Stop-motion is perceived through discrete poses. Describe:
- Starting pose.
- Key poses.
- Incremental movement direction.
- Hold or pause.
- Contact and deformation.
- Final pose.

For a stylized stepped cadence, use deliberate pose changes and short holds. For smoother replacement animation, state that the movement remains tactile but has more intermediate poses. Avoid combining “perfectly fluid motion” with a visibly stepped frame-by-frame aesthetic.

## 4. Character and prop identity

Lock:
- Character silhouette and proportions.
- Eye placement and face construction.
- Costume or surface details.
- Joint positions and articulation.
- Prop shape, scale, and material.
- Set layout and camera position.

If the character is made of clay, deformation should be localized to the action. A hand can flatten slightly when pressing a soft object; the entire face should not morph without a reason.

## 5. Miniature scale cues

A miniature set feels convincing when scale is consistent:
- Fine surface texture relative to object size.
- Shallow depth of field used selectively.
- Practical lighting that reveals small-scale geometry.
- Tiny props and believable joints.
- Controlled camera height and lens perspective.
- Dust or fibers at a scale appropriate to the set.

Avoid giant bokeh, oversized dust motes, or macro blur that makes every object look like a toy when that is not the intended effect.

## 6. Camera as a physical observer

Choose a camera behavior:
- Locked tabletop view for object animation.
- Slow miniature dolly for set exploration.
- Macro insert for tactile detail.
- Overhead view for paper choreography.
- Gentle stop-motion camera increments for deliberate handmade movement.

If the camera itself moves in stepped increments, describe that separately from character movement. Otherwise keep the camera locked so the tactile action remains the focal point.

## 7. Lighting and set construction

Use lighting that supports the practical medium:
- Soft key to reveal surface texture.
- Small rim source for silhouette separation.
- Practical miniature lamps for scale.
- Controlled shadows that anchor objects to the set.
- Restrained specular response on clay, paint, and varnish.

Keep light direction fixed unless the scene includes a motivated lighting change. Do not let shadows jump between stop-motion poses.

## 8. Stop-motion prompt skeleton

“Create a [MEDIUM / HANDMADE STYLE] scene featuring [CHARACTER / OBJECT] in [SET]. Preserve [IDENTITY AND SCALE INVARIANTS]. Animate through [KEY POSES / INCREMENTAL ACTION], with [CADENCE / HOLDS]. Show [MATERIAL RESPONSE] at contact. Keep [CAMERA AND LIGHTING] stable. End with [FINAL POSE]. Maintain tactile surface detail without uncontrolled morphing.”

## 9. Copy-ready prompts

### A. Clay character wave

“Create a tactile clay stop-motion scene with one small handmade character standing on a painted wooden platform. Preserve the character's rounded head, two small eyes, short arms, body proportions, and blue clay surface. The character begins in a still upright pose, then slowly raises its right arm through a sequence of deliberate stepped poses and performs one small wave. The elbow bends slightly, the hand tilts twice, and the arm returns to a relaxed position. Keep subtle fingerprints and tiny surface irregularities visible. Use a locked medium camera and soft studio lighting. Do not reshape the face, add fingers, or make the character's body melt.”

### B. Paper-cutout landscape transition

“Create a layered paper-cutout landscape viewed straight on. Use visible paper fibers, crisp cut edges, and soft cast shadows between layers. Begin with a flat foreground hill, middle-ground trees, and distant mountain layers. Move the foreground hill slowly downward while the tree layer slides slightly left, revealing a new paper lake layer behind it. Keep each layer flat and rigid, with no rubber-like deformation. Use a fixed camera and consistent warm side light. End with the lake fully revealed and all paper layers holding in place.”

### C. Miniature workshop object animation

“Show a carefully built miniature workshop on a tabletop. A small red toolbox sits beside a wooden workbench, with tiny metal tools arranged neatly. The toolbox lid opens through a few deliberate stop-motion increments, pauses, then a small wrench rises into view and settles on the bench. Preserve the toolbox dimensions, hinge position, tool scale, and workshop layout. Use practical warm lighting and shallow depth of field focused on the toolbox. Keep shadows anchored to the tabletop. No floating tools or sudden scale changes.”

### D. Felt puppet walk

“Show a handmade felt puppet walking from left to right across a small fabric stage. Preserve its stitched eyes, soft rounded body, short felt legs, and visible seam lines. Use a deliberately stepped stop-motion gait with clear alternating foot placement and slight body bob on each planted step. The arms swing gently in opposition to the legs. The puppet stops beside a small felt flower and looks down. Keep the camera locked and lighting soft. Do not make the felt surface glossy or alter the puppet's proportions.”

### E. Clay-to-object transformation

“Show a single blue clay sphere on a neutral miniature set. The sphere gradually reshapes through visible hand-molded stop-motion increments into a simple clay star. Preserve the same clay material, color, and approximate volume. The transformation should be tactile and localized, with subtle fingerprints and small surface compression marks. Each new point emerges through deliberate pose changes rather than a liquid morph. Keep the camera locked and the background unchanged. End with the completed star holding its shape.”

### F. Handcrafted title reveal

“Create a handmade paper title sequence using thick cream cardstock letters arranged on a dark navy paper background. The exact supplied title remains unchanged. Individual letters slide into place through small stop-motion increments, one word at a time, with slight physical misalignment that feels handmade but remains readable. Keep letter shapes, spelling, and baseline stable once placed. Use soft side lighting to reveal paper thickness and cast shadows. End with the full title centered and held clearly.”

## 10. Timing and cadence

A stop-motion prompt should distinguish:
- Pose interval: how often the pose visibly changes.
- Hold: how long a pose remains readable.
- Action duration: how long the whole action takes.
- Camera cadence: whether the camera also advances in discrete steps.
- Surface continuity: whether material changes occur between poses.

Do not specify exact frame rate unless the target renderer or production pipeline supports it. Use qualitative cadence such as deliberate stepped movement, smooth replacement animation, or a held pose with small incremental changes.

## 11. Continuity and practical set rules

Preserve:
- Camera position and lens perspective.
- Set geometry and prop locations.
- Light direction and shadow placement.
- Character silhouette and material.
- Object scale and contact points.
- Surface texture and handmade imperfections.
- Screen direction across edits.

For multi-shot sequences, use the same set reference or a controlled miniature scene. A new angle should not invent a different workshop or move the practical light source.

## 12. Failure diagnosis

| Symptom | Cause | Repair |
|---|---|---|
| Character morphs between poses | Identity and silhouette are not locked | Repeat character construction and preserve outline |
| Handmade style looks like CGI | Material imperfections and physical set cues are missing | Add fibers, fingerprints, seams, and cast shadows |
| Movement is too fluid | Cadence is not specified | Use stepped poses and short holds |
| Props float | Contact and support are not defined | State surface contact and movement increments |
| Miniature scale feels inconsistent | Lens and texture cues conflict | Establish scale references and controlled depth of field |
| Shadows jump | Lighting is not fixed | Lock source direction and softness |
| Title becomes unreadable | Exact typography is delegated to generation | Composite deterministic lettering |

## 13. Negative constraints

- No uncontrolled character morphing.
- No floating props or unsupported movement.
- No sudden scale changes.
- No changing set layout between poses.
- No shifting light direction without a story reason.
- No glossy plastic surface when clay, paper, or felt is intended.
- No misspelled title or altered letter shapes.
- No smooth liquid motion when a stepped stop-motion cadence is required.

## 14. Review checklist

- The physical medium is clear.
- Character and prop construction remain stable.
- Movement uses readable key poses.
- Contact and support are plausible.
- Handmade imperfections are controlled.
- Miniature scale cues are consistent.
- Camera and lighting remain stable.
- Exact text has a deterministic solution.
- Final pose is held clearly.
- The style is tactile rather than generic CGI.

## 15. Production fallback

Use a frame-by-frame animation workflow, replacement models, practical miniature photography, or a 3D scene with handmade shaders when exact pose cadence and surface continuity matter. Use generated video for concept exploration and broad style development, not as a guarantee of frame-accurate stop-motion.
