import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const references=[
 "references/story-structure-and-visual-narrative.md",
 "references/shot-grammar-and-screen-direction.md",
 "references/lighting-and-material-response.md",
 "references/compositing-and-vfx-language.md",
 "references/prompt-production-workflow.md",
 "references/advanced-motion-systems.md",
 "references/kinetic-typography-systems.md",
 "references/motion-style-taxonomy.md",
 "references/prompt-pattern-system.md",
 "library/motion-brand-systems.md",
 "library/scientific-and-data-explainer.md",
 "library/character-performance.md",
 "library/environment-worldbuilding.md",
 "library/architecture-spatial.md",
 "library/particles-dynamics.md",
 "library/mechanical-industrial-motion.md",
 "library/automotive-vehicle-cinematography.md",
 "library/nature-wildlife-motion.md",
 "library/ui-interface-and-hud-motion.md",
 "library/handcrafted-stopmotion-motion.md"
];
test("all expanded creative handbooks exist and contain substantive sections",()=>{
 for(const file of references){
  assert.ok(fs.existsSync(file),file+" missing");
  const body=fs.readFileSync(file,"utf8");
  assert.ok(body.split("\n").length>=80,file+" is unexpectedly shallow");
  assert.ok((body.match(/^## /gm)||[]).length>=8,file+" needs more distinct sections");
 }
});
test("skill entrypoint links all expanded handbooks",()=>{
 const body=fs.readFileSync("SKILL.md","utf8");
 for(const file of references) assert.ok(body.includes(file),file+" is not linked from SKILL.md");
});
test("library index exposes the new domain disciplines",()=>{
 const body=fs.readFileSync("library/README.md","utf8");
 for(const name of ["motion-brand-systems.md","scientific-and-data-explainer.md","story-structure-and-visual-narrative.md","shot-grammar-and-screen-direction.md","lighting-and-material-response.md","compositing-and-vfx-language.md","prompt-production-workflow.md","character-performance.md","environment-worldbuilding.md","architecture-spatial.md","particles-dynamics.md","mechanical-industrial-motion.md","automotive-vehicle-cinematography.md","nature-wildlife-motion.md","ui-interface-and-hud-motion.md","handcrafted-stopmotion-motion.md"]) assert.ok(body.includes(name),name+" missing from index");
});

test("structured prompt pattern catalog has complete reusable entries",()=>{
 const catalog=JSON.parse(fs.readFileSync("patterns/catalog.json","utf8"));
 const schema=JSON.parse(fs.readFileSync("patterns/catalog.schema.json","utf8"));
 assert.equal(catalog.skill_name,"motionforge-prompts");
 assert.equal(schema.$schema,"https://json-schema.org/draft/2020-12/schema");
 assert.ok(catalog.patterns.length>=26);
 const ids=new Set();
 for(const pattern of catalog.patterns){
  assert.match(pattern.id,/^[a-z0-9]+(\\.[a-z0-9-]+)+$/);\n  assert.ok(!ids.has(pattern.id),"duplicate pattern id "+pattern.id); ids.add(pattern.id);
  for(const field of ["revision","name","intent","use_when","avoid_when","inputs","invariants","sequence","prompt_skeleton","filled_example","adaptation","failure_modes","review_checks","fallback"]) assert.ok(pattern[field]!==undefined,pattern.id+" missing "+field);
  assert.ok(pattern.sequence.length>=3,pattern.id+" needs temporal phases");
  assert.ok(pattern.prompt_skeleton.length>=80,pattern.id+" skeleton too short");
  assert.ok(pattern.filled_example.length>=80,pattern.id+" example too short");
  assert.ok(pattern.failure_modes.every(x=>x.symptom&&x.cause&&x.repair),pattern.id+" failure mode incomplete");
 }
});
test("advanced motion handbooks are discoverable from the skill entrypoint",()=>{
 const skill=fs.readFileSync("SKILL.md","utf8");
 for(const file of ["references/advanced-motion-systems.md","references/kinetic-typography-systems.md","references/motion-style-taxonomy.md","references/prompt-pattern-system.md","patterns/catalog.json"]) assert.ok(skill.includes(file),file+" not linked");
});

test("new domain worked examples are complete and discoverable",()=>{
 const examples=[
  "examples/robotic-automation-cell.md",
  "examples/automotive-commercial-sequence.md",
  "examples/holographic-interface-sequence.md"
 ];
 const index=fs.readFileSync("examples/README.md","utf8");
 for(const file of examples){
  assert.ok(fs.existsSync(file),file+" missing");
  const body=fs.readFileSync(file,"utf8");
  assert.ok(body.split("\n").length>=70,file+" is too short for a worked example");
  assert.ok((body.match(/^## /gm)||[]).length>=7,file+" needs substantial sections");
  assert.ok(index.includes(file.split("/").at(-1)),file+" is not indexed");
 }
});
test("domain pattern catalog covers mechanical, vehicle, nature, interface, and handcrafted motion",()=>{
 const catalog=JSON.parse(fs.readFileSync("patterns/catalog.json","utf8"));
 const ids=new Set(catalog.patterns.map(item=>item.id));
 for(const id of [
  "mechanical.linear-actuation","mechanical.robotic-pick-place",
  "vehicle.parallel-tracking","vehicle.controlled-passby",
  "nature.wind-response","nature.wildlife-action",
  "ui.state-transition","ui.hud-overlay",
  "stopmotion.pose-sequence","miniature.dolly-reveal"
 ]) assert.ok(ids.has(id),id+" missing from catalog");
});
