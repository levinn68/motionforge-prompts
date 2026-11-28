#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
const STAGES=["package_inspection","installation","discovery","loading","positive_behavior","negative_behavior"];
const STATES=["not_tested","passed","partial","blocked","failed","indirectly_evidenced"];
const POINTS={passed:2,partial:1,indirectly_evidenced:1,not_tested:0,blocked:0,failed:0};
export function validateRuntimeResult(data){
 const e=[],add=x=>e.push(x);if(!data||typeof data!=="object"||Array.isArray(data))return ["Result must be a JSON object"];
 if(data.skill!=="motionforge-prompts")add('skill must equal "motionforge-prompts"');
 if(typeof data.repository!=="string"||!/^https?:\/\//.test(data.repository))add("repository must be an HTTP(S) URL");
 if(typeof data.commit!=="string"||!/^[0-9a-f]{40}$/.test(data.commit))add("commit must be a full 40-character lowercase Git SHA");
 if(typeof data.host!=="string"||!data.host.trim())add("host must be a non-empty string");
 if(typeof data.tested_at!=="string"||Number.isNaN(Date.parse(data.tested_at))||!/^\d{4}-\d{2}-\d{2}T/.test(data.tested_at))add("tested_at must be an ISO-8601 date-time");
 if(!data.stages||typeof data.stages!=="object"||Array.isArray(data.stages))add("stages must be an object");
 else{for(const s of STAGES){if(!(s in data.stages))add("stages."+s+" is required");else if(!STATES.includes(data.stages[s]))add("stages."+s+" has unsupported status");}for(const k of Object.keys(data.stages))if(!STAGES.includes(k))add("stages contains unknown key: "+k);}
 if(!data.score||typeof data.score!=="object"||Array.isArray(data.score))add("score must be an object");
 else{if(data.score.maximum!==12)add("score.maximum must equal 12");if(!Number.isInteger(data.score.achieved)||data.score.achieved<0||data.score.achieved>12)add("score.achieved must be an integer from 0 to 12");if(data.stages&&STAGES.every(s=>STATES.includes(data.stages[s]))){const sum=STAGES.reduce((n,s)=>n+POINTS[data.stages[s]],0);if(data.score.achieved!==sum)add("score.achieved is "+data.score.achieved+", but stage statuses calculate to "+sum);}if(Object.keys(data.score).some(k=>!["achieved","maximum"].includes(k)))add("score contains unsupported properties");}
 for(const f of ["positive_case_ids","negative_case_ids","evidence","limitations","failures"])if(f in data&&(!Array.isArray(data[f])||data[f].some(x=>typeof x!=="string")))add(f+" must be an array of strings");
 for(const f of ["host_version","model","os","installation_method"])if(f in data&&typeof data[f]!=="string")add(f+" must be a string");
 const allowed=["not_tested","verified_for_tested_configuration","partial","blocked","failed"];
 if(!allowed.includes(data.overall_status))add("overall_status has unsupported value");
 else if(data.stages&&STAGES.every(s=>STATES.includes(data.stages[s]))){const v=STAGES.map(s=>data.stages[s]);if(data.overall_status==="verified_for_tested_configuration"&&!v.every(x=>x==="passed"))add("verified status requires all six stages to be passed");if(data.overall_status==="not_tested"&&v.some(x=>x!=="not_tested"))add("not_tested requires all six stages to be not_tested");if(data.overall_status==="failed"&&!v.includes("failed"))add("failed status requires at least one failed stage");if(data.overall_status==="blocked"&&!v.includes("blocked"))add("blocked status requires at least one blocked stage");if(data.overall_status==="partial"&&!v.some(x=>["partial","indirectly_evidenced","blocked"].includes(x)))add("partial status requires partial, indirect, or blocked evidence");}
 if(data.evidence&&data.evidence.length===0&&data.overall_status!=="not_tested")add("Non-empty evidence is required for a tested result");return e;
}
export function main(argv=process.argv.slice(2)){
 if(argv.includes("--help")||argv.includes("-h")){console.log("Usage: npm run validate:runtime -- <runtime-result.json>");return 0;}
 const file=argv[0];if(!file||file.startsWith("--"))throw Error("Provide a runtime result JSON path");
 const data=JSON.parse(fs.readFileSync(path.resolve(file),"utf8")),errors=validateRuntimeResult(data);
 if(errors.length){console.error("Runtime result is invalid:\n- "+errors.join("\n- "));return 1;}
 console.log("Runtime result valid for "+data.host+" / "+(data.host_version??"unknown")+" at commit "+data.commit+".");console.log("Score: "+data.score.achieved+"/12 · Status: "+data.overall_status);return 0;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){try{process.exitCode=main();}catch(e){console.error(e.message);process.exitCode=2;}}
