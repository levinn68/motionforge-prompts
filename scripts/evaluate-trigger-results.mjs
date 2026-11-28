#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
const GROUPS=["positive_direct","positive_implicit","negative_adjacent"];
export function parseArgs(argv){
 const o={input:null,output:null,format:"both",requireComplete:false,host:null,commit:null,help:false};
 const keys={"--input":"input","--output":"output","--format":"format","--host":"host","--commit":"commit"};
 for(let i=0;i<argv.length;i++){const a=argv[i];if(a==="--help"||a==="-h"){o.help=true;continue;}if(a==="--require-complete"){o.requireComplete=true;continue;}if(keys[a]){const v=argv[++i];if(!v||v.startsWith("--"))throw Error("Missing value for "+a);o[keys[a]]=v;}else throw Error("Unknown argument: "+a);}
 if(!o.help&&!o.input)throw Error("--input is required");
 if(!["json","markdown","both"].includes(o.format))throw Error("--format must be json, markdown, or both");
 if(o.commit&&!/^[0-9a-f]{40}$/.test(o.commit))throw Error("--commit must be a full 40-character lowercase Git SHA");
 return o;
}
export function parseObservationFile(source){
 const t=source.trim();if(!t)return [];
 if(t.startsWith("[")){const a=JSON.parse(t);if(!Array.isArray(a))throw Error("JSON input must be an array");return a.map((x,i)=>({...x,__line:i+1}));}
 const rows=[];for(const [i,line] of source.split(/\r?\n/).entries()){if(!line.trim()||line.trimStart().startsWith("#"))continue;try{rows.push({...JSON.parse(line),__line:i+1});}catch(e){throw Error("Invalid JSON on line "+(i+1)+": "+e.message);}}return rows;
}
function validateRows(rows,ids){
 const errors=[];rows.forEach((r,i)=>{const label="observation #"+(i+1)+" line "+(r?.__line??i+1);if(!r||typeof r!=="object"||Array.isArray(r)){errors.push(label+" must be an object");return;}
 if(typeof r.case_id!=="string"||!ids.has(r.case_id))errors.push(label+" unknown case_id");
 if(typeof r.actual_triggered!=="boolean")errors.push(label+" actual_triggered must be boolean");
 for(const f of ["host","host_version","model","run_id","evidence"])if(typeof r[f]!=="string"||!r[f].trim())errors.push(label+" "+f+" must be non-empty");
 if(typeof r.skill_commit!=="string"||!/^[0-9a-f]{40}$/.test(r.skill_commit))errors.push(label+" skill_commit must be full Git SHA");
 if(typeof r.tested_at!=="string"||Number.isNaN(Date.parse(r.tested_at))||!/^\d{4}-\d{2}-\d{2}T/.test(r.tested_at))errors.push(label+" tested_at must be ISO date-time");
 });return errors;
}
function metric(rows){
 let tp=0,fp=0,tn=0,fn=0;for(const r of rows){if(r.expected&&r.actual_triggered)tp++;else if(!r.expected&&r.actual_triggered)fp++;else if(!r.expected&&!r.actual_triggered)tn++;else fn++;}
 const total=rows.length,p=tp+fp?tp/(tp+fp):null,r=tp+fn?tp/(tp+fn):null,s=tn+fp?tn/(tn+fp):null;
 const round=x=>x===null?null:Number(x.toFixed(4));
 return {total,tp,fp,tn,fn,precision:round(p),recall:round(r),specificity:round(s),f1:p!==null&&r!==null?round(p+r?2*p*r/(p+r):0):null,accuracy:total?round((tp+tn)/total):null,balanced_accuracy:r!==null&&s!==null?round((r+s)/2):null};
}
const config=r=>[r.host,r.host_version,r.model,r.skill_commit].join(" | ");
export function evaluateObservations(observations,matrix,filters={}){
 const cases=GROUPS.flatMap(g=>(matrix[g]??[]).map(x=>({...x,group:g}))),map=new Map(cases.map(x=>[x.id,x]));
 if(map.size!==cases.length)throw Error("Trigger matrix contains duplicate IDs");
 const errors=validateRows(observations,new Set(map.keys()));if(errors.length)throw Error("Invalid observations:\n- "+errors.join("\n- "));
 const rows=observations.filter(x=>(!filters.host||x.host===filters.host)&&(!filters.commit||x.skill_commit===filters.commit)),seen=new Set();
 for(const x of rows){const k=config(x)+" :: "+x.case_id+" :: "+x.run_id;if(seen.has(k))throw Error("Duplicate observation key: "+k);seen.add(k);}
 const data=rows.map(x=>({...x,expected:map.get(x.case_id).should_trigger,group:map.get(x.case_id).group})),observed=new Set(data.map(x=>x.case_id)),missing=cases.filter(x=>!observed.has(x.id)).map(x=>x.id);
 const groups={};for(const g of GROUPS){const a=data.filter(x=>x.group===g);groups[g]={expected_cases:matrix[g].length,observed_cases:new Set(a.map(x=>x.case_id)).size,observations:a.length,metrics:metric(a)};}
 const hosts={};for(const k of new Set(data.map(config))){const a=data.filter(x=>config(x)===k);hosts[k]={observations:a.length,cases_covered:new Set(a.map(x=>x.case_id)).size,missing_case_ids:cases.filter(x=>!a.some(y=>y.case_id===x.id)).map(x=>x.id),metrics:metric(a)};}
 const m=metric(data);return {report_version:"1.0.0",skill:matrix.skill_name,generated_at:new Date().toISOString(),evaluation_mode:"offline_analysis_of_user_supplied_observations",filters:{host:filters.host??null,commit:filters.commit??null},coverage:{expected_cases:cases.length,observed_cases:observed.size,missing_case_ids:missing,percent:Number((observed.size/cases.length*100).toFixed(2)),complete:missing.length===0},overall:{...m,confusion_matrix:{true_positive:m.tp,false_positive:m.fp,true_negative:m.tn,false_negative:m.fn}},groups,host_configurations:hosts,interpretation:["This report evaluates recorded decisions; it does not execute an agent or invoke an LLM.","Only observed rows contribute to metrics. Missing cases are reported separately.","Compare host configurations separately; pooled scores can hide host-specific differences.","Precision measures appropriateness of selected triggers; recall measures coverage of expected triggers."]};
}
const pct=x=>x===null?"n/a":(x*100).toFixed(1)+"%";
export function renderMarkdown(r){
 const l=["# MOTIONFORGE trigger evaluation report","","- Generated: "+r.generated_at,"- Skill: "+r.skill,"- Mode: "+r.evaluation_mode,"- Coverage: "+r.coverage.observed_cases+"/"+r.coverage.expected_cases+" cases ("+r.coverage.percent+"%)","- Complete: "+(r.coverage.complete?"yes":"no"),"","## Overall metrics","","| Metric | Value |","|---|---:|","| Observations | "+r.overall.total+" |","| TP / FP / TN / FN | "+[r.overall.tp,r.overall.fp,r.overall.tn,r.overall.fn].join(" / ")+" |","| Precision | "+pct(r.overall.precision)+" |","| Recall | "+pct(r.overall.recall)+" |","| Specificity | "+pct(r.overall.specificity)+" |","| F1 | "+pct(r.overall.f1)+" |","| Accuracy | "+pct(r.overall.accuracy)+" |","| Balanced accuracy | "+pct(r.overall.balanced_accuracy)+" |","","## Trigger groups","","| Group | Cases covered | Runs | Precision | Recall | F1 |","|---|---:|---:|---:|---:|---:|"];
 for(const [g,x] of Object.entries(r.groups))l.push("| "+g+" | "+x.observed_cases+"/"+x.expected_cases+" | "+x.observations+" | "+pct(x.metrics.precision)+" | "+pct(x.metrics.recall)+" | "+pct(x.metrics.f1)+" |");
 l.push("","## Host configurations","");for(const [k,x] of Object.entries(r.host_configurations))l.push("### "+k,"","- Runs: "+x.observations,"- Coverage: "+x.cases_covered+"/"+r.coverage.expected_cases,"- Precision / Recall / F1: "+pct(x.metrics.precision)+" / "+pct(x.metrics.recall)+" / "+pct(x.metrics.f1),"- Missing: "+(x.missing_case_ids.join(", ")||"none"),"");
 l.push("## Missing cases","",r.coverage.missing_case_ids.map(x=>"- "+x).join("\n")||"All cases covered.","","## Limits","",...r.interpretation.map(x=>"- "+x),"","This is not a runtime compatibility certification. Follow the host compatibility protocol for installation, discovery, loading, and behavior evidence.","");return l.join("\n");
}
export function main(argv=process.argv.slice(2)){
 const o=parseArgs(argv);if(o.help){console.log("Usage: npm run evaluate:triggers -- --input <observations.jsonl> [--output <base>] [--format json|markdown|both] [--host <name>] [--commit <sha>] [--require-complete]");return 0;}
 const obs=parseObservationFile(fs.readFileSync(path.resolve(o.input),"utf8")),matrix=JSON.parse(fs.readFileSync(path.resolve("evals/trigger-evals.json"),"utf8")),report=evaluateObservations(obs,matrix,o);
 if(o.requireComplete&&!report.coverage.complete){console.error("Incomplete coverage. Missing: "+report.coverage.missing_case_ids.join(", "));return 3;}
 if(o.output){const base=path.resolve(o.output).replace(/\.(json|md)$/i,"");if(o.format==="json"||o.format==="both")fs.writeFileSync(o.format==="both"?base+".json":path.resolve(o.output),JSON.stringify(report,null,2)+"\n");if(o.format==="markdown"||o.format==="both")fs.writeFileSync(o.format==="both"?base+".md":path.resolve(o.output),renderMarkdown(report));}
 else process.stdout.write(o.format==="markdown"?renderMarkdown(report):JSON.stringify(report,null,2)+"\n");
 console.error("Analyzed "+report.overall.total+" observations; unique case coverage "+report.coverage.observed_cases+"/"+report.coverage.expected_cases+".");return 0;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){try{process.exitCode=main();}catch(e){console.error(e.message);process.exitCode=2;}}
