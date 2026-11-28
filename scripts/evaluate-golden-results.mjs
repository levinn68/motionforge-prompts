#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const get = (key, fallback = null) => { const i=args.indexOf(key); return i<0 ? fallback : (args[i+1] ?? fallback); };
const input=get("--input"), output=get("--output","reports/golden-review"), format=get("--format","both");
if (args.includes("--help")) { console.log("Usage: npm run evaluate:golden -- --input reviews.jsonl [--output base] [--format json|markdown|both] [--require-complete]"); process.exit(0); }
if (!input || !["json","markdown","both"].includes(format)) { console.error("Provide --input and a valid --format."); process.exit(2); }
const rubric=["brief_fidelity","temporal_clarity","visual_specificity","continuity_control","feasibility_honesty","copy_readiness"];
const index=JSON.parse(fs.readFileSync("golden/golden-cases.json","utf8"));
const known=new Set(index.cases.map(x=>x.id));
function check(v,m){if(!v)throw Error(m);}
let rows;
try {
 const raw=fs.readFileSync(path.resolve(input),"utf8").trim();
 rows=raw.startsWith("[")?JSON.parse(raw):raw.split(/\r?\n/).filter(Boolean).map((line,i)=>{try{return JSON.parse(line)}catch(e){throw Error("Invalid JSON line "+(i+1)+": "+e.message)}});
 check(Array.isArray(rows)&&rows.length>0,"No review records found.");
 const keys=new Set();
 rows.forEach((r,i)=>{
  check(known.has(r.case_id),"Unknown case_id: "+r.case_id);
  for(const k of ["reviewer_id","run_id","host"])check(typeof r[k]==="string"&&r[k].trim(),"Record "+(i+1)+" missing "+k);
  check(/^[a-f0-9]{40}$/i.test(r.skill_commit||""),"Record "+(i+1)+" needs full skill_commit SHA.");
  check(typeof r.reviewed_at==="string"&&!Number.isNaN(Date.parse(r.reviewed_at)),"Record "+(i+1)+" needs valid reviewed_at.");
  check(r.ratings&&typeof r.ratings==="object","Record "+(i+1)+" missing ratings.");
  rubric.forEach(k=>check(Number.isInteger(r.ratings[k])&&r.ratings[k]>=1&&r.ratings[k]<=5,"Invalid rating "+k+" in record "+(i+1)));
  check(Array.isArray(r.critical_defects),"Record "+(i+1)+" critical_defects must be an array.");
  const key=[r.case_id,r.reviewer_id,r.host,r.skill_commit,r.run_id].join("|");
  check(!keys.has(key),"Duplicate review record: "+key); keys.add(key);
 });
} catch(e){console.error("Golden review input error: "+e.message);process.exit(2);}
const reviews=rows.map(r=>{const mean=rubric.reduce((s,k)=>s+r.ratings[k],0)/rubric.length;return {...r,mean_score:+mean.toFixed(3),effective_score:r.critical_defects.length?0:+mean.toFixed(3),critical_gate:r.critical_defects.length?"fail":"pass"};});
const cases=[...known].map(id=>{const rs=reviews.filter(r=>r.case_id===id);const avg=rs.length?rs.reduce((s,r)=>s+r.effective_score,0)/rs.length:null;return {case_id:id,review_count:rs.length,average_effective_score:avg===null?null:+avg.toFixed(3),critical_defect_count:rs.reduce((s,r)=>s+r.critical_defects.length,0)};});
const coverage=cases.filter(c=>c.review_count).length, missing=cases.filter(c=>!c.review_count).map(c=>c.case_id);
const score=reviews.reduce((s,r)=>s+r.effective_score,0)/reviews.length;
const report={schema_version:"1.0.0",generated_at:new Date().toISOString(),review_count:reviews.length,unique_case_coverage:coverage,total_cases:cases.length,missing_case_ids:missing,overall_score_out_of_5:+score.toFixed(3),critical_gate:reviews.some(r=>r.critical_gate==="fail")?"fail":"pass",cases,reviews};
const md=["# MOTIONFORGE Golden Review Report","","- Reviews: "+report.review_count,"- Coverage: "+coverage+"/"+cases.length,"- Effective score: "+report.overall_score_out_of_5+"/5","- Critical gate: "+report.critical_gate,"- Missing: "+(missing.join(", ")||"none"),"","| Case | Reviews | Score / 5 | Critical defects |","|---|---:|---:|---:|",...cases.map(c=>"| "+c.case_id+" | "+c.review_count+" | "+(c.average_effective_score??"n/a")+" | "+c.critical_defect_count+" |"),"","Ratings are human-entered. This tool aggregates them; it does not call an LLM or inspect the evidence. Review outputs and limitations separately."].join("\n");
if(args.includes("--require-complete")&&missing.length){console.error("Incomplete coverage: "+missing.join(", "));process.exit(3);}
const base=path.resolve(output);fs.mkdirSync(path.dirname(base),{recursive:true});
if(format==="json"||format==="both")fs.writeFileSync(base.endsWith(".json")?base:base+".json",JSON.stringify(report,null,2)+"\n");
if(format==="markdown"||format==="both")fs.writeFileSync(base.endsWith(".md")?base:base+".md",md+"\n");
console.log("Golden reviews: "+reviews.length+"; coverage: "+coverage+"/"+cases.length+"; score: "+report.overall_score_out_of_5+"/5; critical gate: "+report.critical_gate);
