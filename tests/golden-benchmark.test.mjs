import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root=process.cwd();
const temp=fs.mkdtempSync(path.join(os.tmpdir(),"motionforge-golden-"));
const fixture=JSON.parse(fs.readFileSync(path.join(root,"evals/golden-reviews.example.jsonl"),"utf8"));
function run(rows,args=[]){const file=path.join(temp,"reviews.jsonl");fs.writeFileSync(file,rows.map(x=>JSON.stringify(x)).join("\n")+"\n");return spawnSync(process.execPath,[path.join(root,"scripts/evaluate-golden-results.mjs"),"--input",file,"--output",path.join(temp,"report"),"--format","json",...args],{encoding:"utf8"});}
test("golden evaluator accepts a valid human-review record",()=>{const r=run([fixture]);assert.equal(r.status,0,r.stderr);const report=JSON.parse(fs.readFileSync(path.join(temp,"report.json"),"utf8"));assert.equal(report.review_count,1);assert.equal(report.unique_case_coverage,1);assert.equal(report.critical_gate,"pass");});
test("critical defect forces effective score to zero",()=>{const row={...fixture,run_id:"critical",critical_defects:["Exact required label was changed"]};const r=run([row]);assert.equal(r.status,0,r.stderr);const report=JSON.parse(fs.readFileSync(path.join(temp,"report.json"),"utf8"));assert.equal(report.reviews[0].effective_score,0);assert.equal(report.critical_gate,"fail");});
test("rejects unknown golden case",()=>{const r=run([{...fixture,case_id:"unknown-case"}]);assert.equal(r.status,2);assert.match(r.stderr,/Unknown case_id/);});
test("rejects ratings outside one through five",()=>{const r=run([{...fixture,ratings:{...fixture.ratings,brief_fidelity:6}}]);assert.equal(r.status,2);assert.match(r.stderr,/Invalid rating/);});
test("rejects duplicate reviewer run keys",()=>{const r=run([fixture,fixture]);assert.equal(r.status,2);assert.match(r.stderr,/Duplicate review record/);});
test("require-complete reports missing cases",()=>{const r=run([fixture],["--require-complete"]);assert.equal(r.status,3);assert.match(r.stderr,/Incomplete coverage/);});
