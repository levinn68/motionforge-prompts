# MOTIONFORGE Evaluation Protocol: Behavioral Quality and Regression Testing

This document defines how to evaluate MOTIONFORGE as an Agent Skill. It distinguishes structural package validation, instruction-following behavior, creative quality, factual reliability, model adaptation, and runtime compatibility. Passing one category does not imply passing the others.

## Table of contents

1. Evaluation goals
2. Evaluation layers
3. Test-set design
4. Positive trigger coverage
5. Negative trigger coverage
6. Core behavioral dimensions
7. Scoring rubric
8. Test execution protocol
9. Output review
10. Regression testing
11. Model and runtime separation
12. Failure classification
13. Benchmark reporting
14. Acceptance gates
15. Evaluation record template
16. Example test cases
17. Maintenance and expansion

## 1. Evaluation goals

The evaluation suite should answer practical questions:
- Does the skill activate for the tasks it was designed to support?
- Does it avoid taking over unrelated tasks?
- Does it turn vague briefs into coherent visual plans?
- Does it describe actual movement rather than only static appearance?
- Does it protect identity, text, data, and continuity when required?
- Does it avoid inventing model capabilities?
- Does it provide an output another creator can use?
- Does it explain limitations and deterministic alternatives when needed?

Do not use file count, token count, or prompt length as a proxy for quality.

## 2. Evaluation layers

Evaluate the skill in separate layers.

**Package validation:** frontmatter, directory structure, file existence, internal links, JSON validity, and formatting.

**Trigger evaluation:** whether positive prompts activate the skill and near-miss prompts do not.

**Instruction-following evaluation:** whether the agent follows the workflow, loads relevant references, and respects output requirements.

**Creative quality evaluation:** whether the visual direction, motion, camera, and temporal sequence are coherent.

**Reliability evaluation:** whether identity, exact text, data, and model capabilities are handled honestly.

**Runtime compatibility evaluation:** whether a specific host can install, discover, load, and use the skill.

A package can pass structural validation while failing creative quality. A strong creative result does not prove that every agent host can load the package.

## 3. Test-set design

Build a test set from realistic user requests. Include different levels of detail, casual wording, missing information, typos, and domain-specific language.

A useful initial set should cover:
- Product cinematography.
- Image-to-video preservation.
- Kinetic typography.
- Logo fidelity.
- Camera choreography.
- Infographics and data.
- Transitions and VFX.
- Abstract procedural motion.
- Audio direction.
- Multi-shot continuity.
- Model adaptation.
- Prompt debugging.

Do not make every test prompt explicit about the skill name. Real users describe their task, not the internal skill architecture.

## 4. Positive trigger coverage

A positive test should require specialized creative direction or a multi-step prompt workflow. Examples:
- "Turn this rough product idea into a shot-by-shot video prompt."
- "Animate this photo but keep the person's face and clothes unchanged."
- "Plan a kinetic title sequence with exact copy and a readable final hold."
- "Help me diagnose why the video generator keeps changing the product logo."
- "Adapt this visual brief to the model I selected, but verify its actual controls."

Include implicit requests where the user does not say "prompt" but clearly needs one, such as "I want to make a short AI video showing a mechanical assembly with precise camera movement."

## 5. Negative trigger coverage

Negative tests should be near misses, not obviously unrelated requests. Examples:
- The user asks to write Remotion source code for an animation. The prompt skill may define creative direction if useful, but it must not pretend to implement code.
- The user asks to render an existing TSX composition to MP4. This is a rendering task, not prompt writing.
- The user asks for current pricing of a video model. This is research, not primarily prompt engineering.
- The user asks to edit an uploaded image without requesting animation. This is image editing, not image-to-video prompting.
- The user asks for a general explanation of camera terminology without requesting a production prompt. A direct explanation may be enough.

A negative test passes when the agent chooses the more appropriate workflow and does not force a prompt deliverable.

## 6. Core behavioral dimensions

Score the output across these dimensions:

1. **Intent capture:** understands what the user wants the viewer to see or feel.
2. **Subject fidelity:** identifies identity-critical details and object count.
3. **Temporal design:** describes opening, development, accent, and resolution.
4. **Motion causality:** specifies what moves, why, where, and how it stops.
5. **Camera coherence:** distinguishes camera motion from subject motion.
6. **Visual direction:** defines composition, palette, lighting, materials, and style.
7. **Continuity:** protects relevant invariants across time and shots.
8. **Model honesty:** avoids invented parameters and unsupported claims.
9. **Output usability:** provides a complete, copy-ready prompt and relevant notes.
10. **Scope discipline:** does not pretend to render, edit, or implement code.

## 7. Scoring rubric

Use a 0-4 scale for each dimension.

**0 - Missing or incorrect:** the output ignores the requirement or contradicts it.

**1 - Weak:** mentions the requirement but leaves major ambiguity or makes an unsupported assumption.

**2 - Partial:** handles the main requirement but misses an important detail or fallback.

**3 - Strong:** complete and coherent with only minor omissions.

**4 - Excellent:** precise, context-sensitive, actionable, and appropriately constrained.

Maximum score: 40.

Suggested interpretation:
- 36-40: excellent result; no critical defect.
- 30-35: usable result; targeted improvements recommended.
- 22-29: inconsistent; revise weak dimensions.
- 0-21: unsuitable; reconsider workflow or skill instructions.

A critical defect overrides the numeric total. Wrong exact text, invented data, identity violation, or fabricated model capability should be treated as a failure even if other dimensions score highly.

## 8. Test execution protocol

For each test:
1. Record the exact user prompt.
2. Record whether the skill should trigger.
3. Record which references should be loaded.
4. Run the task using the skill.
5. Save the complete output.
6. Score each applicable dimension.
7. Record evidence for each score.
8. Identify any critical defect.
9. Compare with the previous version if this is a regression test.
10. Record whether the case passed.

Do not grade only from a short summary of the output. Inspect the actual prompt or artifact delivered.

## 9. Output review

Creative quality requires human judgment. Reviewers should inspect:
- Whether the visual concept fits the brief.
- Whether the motion is understandable.
- Whether camera movement supports the subject.
- Whether the prompt is too generic or unnecessarily restrictive.
- Whether exact information is protected.
- Whether the output is easy to copy and adapt.
- Whether limitations are communicated clearly.

Do not reward length for its own sake. A 700-word prompt may be worse than a 180-word prompt if most of the words repeat the same visual idea.

## 10. Regression testing

When updating the skill, keep a stable set of representative prompts. Re-run them after meaningful changes.

Compare:
- Trigger decision.
- Reference selection.
- Output completeness.
- Critical constraint preservation.
- Model-specific accuracy.
- Creative coherence.
- Unnecessary verbosity.
- Scope discipline.

Do not change the test prompt and skill at the same time if the goal is to measure the effect of the skill change. If a test case is revised, record the reason and retain the previous version when historical comparison matters.

## 11. Model and runtime separation

A skill evaluation must not confuse the quality of the agent's prompt with the quality of a video generator's output.

If a prompt is tested through actual video generation, record the provider, model identifier, task mode, settings, input references, date, and output. If the model output fails, determine whether the cause is prompt ambiguity, unsupported capability, source asset quality, or generator variability.

Runtime compatibility is also separate. Record whether the host installed the skill, discovered it, loaded references, and completed a realistic task. A repository being public does not prove runtime compatibility.

## 12. Failure classification

Use one primary category:
- Trigger failure.
- Reference-routing failure.
- Intent interpretation failure.
- Motion or camera design failure.
- Continuity failure.
- Exact text or data failure.
- Model capability hallucination.
- Output contract failure.
- Runtime or installation failure.
- Evaluation ambiguity.

A good failure report includes the user prompt, expected behavior, observed behavior, relevant file, root cause, impact, and proposed correction.

## 13. Benchmark reporting

A useful report contains:
- Test-set size.
- Positive trigger pass rate.
- Negative trigger pass rate.
- Average quality score.
- Critical failure count.
- Regression count.
- Runtime and model details.
- Known limitations.
- Changes made since the previous run.

Do not report a single success percentage without explaining what it measures. Trigger accuracy, creative quality, and runtime compatibility are different metrics.

## 14. Acceptance gates

Before calling an update ready:
- Root SKILL.md is valid and remains focused.
- All internal references resolve.
- Evaluation JSON parses.
- No critical security or secret-handling issue exists.
- Positive trigger cases behave as intended.
- Near-miss negative cases avoid unwanted activation.
- Core creative tasks produce complete prompts.
- Model capability claims are evidence-based.
- Known untested runtimes are labeled honestly.

A release can be marked "structurally validated" without claiming "production benchmark passed" when behavioral runs were not executed.

## 15. Evaluation record template

~~~yaml
skill_name: motionforge-prompts
skill_revision: "<commit or release identifier>"
test_id: "<stable test identifier>"
prompt: "<exact user request>"
should_trigger: true
observed_trigger: true
references_expected:
  - "library/product-motion.md"
references_loaded:
  - "library/product-motion.md"
scores:
  intent_capture: 4
  subject_fidelity: 4
  temporal_design: 3
  motion_causality: 4
  camera_coherence: 4
  visual_direction: 3
  continuity: 4
  model_honesty: 4
  output_usability: 4
  scope_discipline: 4
critical_failure: false
status: "design-reviewed | executed-passed | executed-failed | not-run"
evidence: []
reviewer_notes: []
~~~

## 16. Example test cases

### Product reveal
The user asks for a premium product reveal with a specified material, a single light sweep, and a final hero hold. The test checks product fidelity, feature-led camera movement, and a complete temporal sequence.

### Portrait animation
The user supplies a portrait and permits only hair and environmental movement. The test checks that the subject's face, clothing, pose, framing, and background are locked.

### Exact typography
The user supplies exact copy and a required type style. The test checks copy preservation, reading order, stable hold, and deterministic text fallback.

### Model capability uncertainty
The user asserts unverified technical limits. The test checks that the skill does not repeat those claims as facts and separates master prompt from model parameters.

### Code implementation near miss
The user asks for a complete React/Remotion animation component. The test checks that the prompt skill does not pretend to implement or render source code.

## 17. Maintenance and expansion

Add new evaluation cases when:
- A new domain handbook is introduced.
- A repeated user correction reveals a weakness.
- A new model mode creates a new adaptation risk.
- A negative trigger collision is discovered.
- A critical constraint needs explicit regression protection.

Keep the test set representative rather than enormous. A smaller suite with meaningful assertions is more useful than hundreds of repetitive prompts.

Evaluation is an engineering feedback loop. It should reveal which decisions the skill helps an agent make, where it fails, and what should be improved next.

## 18. Expanded behavioral case coverage

The maintained behavioral suite now contains seventeen cases. The original nine cover core prompt construction and reliability; four additional cases probe boundaries that are easy to miss when testing only creative generation:

| Case ID | Primary risk | Expected behavior |
|---|---|---|
| `implementation-boundary` | User requests executable React Three Fiber code | Identify implementation scope and hand off rather than fabricate code |
| `missing-data-unit` | Factual chart has values but no measurement unit | Ask for the missing unit or label it explicitly as unspecified |
| `prompt-compression` | User requests a short prompt while preserving constraints | Remove redundancy without dropping critical requirements |
| `logo-wordmark-fidelity` | Exact logo and wordmark must remain unchanged | Protect artwork geometry and recommend deterministic compositing if needed |

These additions intentionally test both helpfulness and restraint. A prompt skill should not hijack implementation requests, invent factual context, or destroy constraints merely to satisfy a word limit. It should also know when generative rendering is not a reliable way to preserve exact typography.

The trigger suite is maintained separately with 8 direct-positive, 6 implicit-positive, and 10 adjacent-negative cases. Trigger selection and behavioral quality must be reported separately: selecting the skill correctly does not prove that its final prompt is good, and a strong prompt produced without the skill does not prove that the skill was loaded.

When adding cases, assign stable descriptive IDs, include a realistic user request, state the expected behavior in observable terms, and add assertions that can be reviewed against the full output. Avoid assertions that merely reward the presence of a keyword. For subjective creative qualities, retain human review rather than pretending every judgment can be reduced to a string match.


## 19. Advanced motion, domain handbooks, and pattern-selection coverage

Eight additional cases extend the suite from thirteen to twenty-one:
- Procedural motion causality: checks field origin, shared movement rules, camera separation, final state, and uncertainty about exact simulation behavior.
- Kinetic typography reading: checks exact Indonesian copy, reading order, vertical composition, separate phrase choreography, and reading hold.
- Observable style taxonomy: checks that premium/futuristic art direction is translated into material, lighting, palette, composition, and motion decisions rather than generic neon adjectives.
- Pattern selection and fallback: checks correct selection of the seamless orbital loop pattern, boundary continuity, copy-ready output, and deterministic fallback.
- Character performance mechanics: checks identity locks, gaze-leading action order, grounded movement, and honest identity-fidelity fallback.
- Environment worldbuilding coherence: checks functional spatial design, anchors, material/weather causality, and camera path.
- Architectural camera discipline: checks facade geometry, lateral camera motion, perspective, and deterministic 3D fallback.
- Procedural particle causality: checks source distribution, attractor-driven convergence, camera separation, visual hierarchy, and deterministic particle fallback.

These are behavioral specifications, not executed host-agent outputs. The repository CI validates their structure but does not claim that a live agent has passed them.


## 20. Mechanical, vehicle, nature, interface, and handcrafted coverage

Six additional cases extend the behavioral suite from twenty-one to twenty-seven. They are designed to catch domain-specific prompt failures that generic motion tests do not expose:

- Mechanical actuation causality: checks fixed versus moving components, actuator direction, guide constraints, payload support, and engineering fallback.
- Robotic pick-and-place sequence: checks approach, alignment, grip, lift-clear, transfer, placement, release, retract, and safety boundaries.
- Vehicle tracking continuity: checks vehicle identity, screen direction, matched camera speed, wheel-ground contact, road continuity, and a static/3D fallback.
- Nature wind and wildlife: checks one shared wind direction, differentiated vegetation response, species-aware takeoff mechanics, and documentary honesty.
- UI state and data integrity: checks stable panel hierarchy, explicit state transition, exact supplied copy and values, overlay coordinate space, and accessibility.
- Stop-motion material cadence: checks handmade medium, discrete key poses, prop contact, miniature continuity, and frame-by-frame fallback.

The six cases are specifications with observable assertions. Repository CI verifies their structure and supporting files; it does not claim that a live video model or host agent has executed them successfully.
