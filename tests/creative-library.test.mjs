import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const references=[
 "references/story-structure-and-visual-narrative.md",
 "references/shot-grammar-and-screen-direction.md",
 "references/lighting-and-material-response.md",
 "references/compositing-and-vfx-language.md",
 "references/prompt-production-workflow.md",
 "library/motion-brand-systems.md",
 "library/scientific-and-data-explainer.md"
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
 for(const name of ["motion-brand-systems.md","scientific-and-data-explainer.md","story-structure-and-visual-narrative.md","shot-grammar-and-screen-direction.md","lighting-and-material-response.md","compositing-and-vfx-language.md","prompt-production-workflow.md"]) assert.ok(body.includes(name),name+" missing from index");
});
