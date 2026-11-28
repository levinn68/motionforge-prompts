#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
const args=process.argv.slice(2);
const write=args.includes("--write"), check=args.includes("--check");
if(write===check){console.error("Choose exactly one: --write or --check");process.exit(2);}
const config=JSON.parse(fs.readFileSync("release/manifest.json","utf8"));
if(config.skill_name!=="motionforge-prompts"||config.entrypoint!=="SKILL.md"){console.error("Invalid release identity or entrypoint.");process.exit(2);}
const excluded=new Set(config.excluded_paths||[]);
function walk(dir,out=[]){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.posix.join(dir,e.name);if(excluded.has(p)||[...excluded].some(x=>p.startsWith(x+"/"))||e.name===".git"||e.name==="node_modules")continue;if(e.isDirectory())walk(p,out);else out.push(p);}return out;}
const required=config.required_files||[];
const missing=required.filter(p=>!fs.existsSync(p));
if(missing.length){console.error("Missing release files: "+missing.join(", "));process.exit(2);}
const files=walk(".").filter(p=>!p.startsWith("release/")&&!p.startsWith("reports/")).sort();
const entries=files.map(file=>({path:file,bytes:fs.statSync(file).size,sha256:crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex")}));
const manifest={schema_version:"1.0.0",skill_name:config.skill_name,release_version:config.release_version,entrypoint:config.entrypoint,compatibility_claim:config.compatibility_claim,generated_at:new Date().toISOString(),files:entries};
const target="release/checksums.json";
if(write){fs.mkdirSync("release",{recursive:true});fs.writeFileSync(target,JSON.stringify(manifest,null,2)+"\n");console.log("Wrote "+target+" with "+entries.length+" file checksums.");process.exit(0);}
if(!fs.existsSync(target)){console.error("Checksum manifest is missing. Run with --write first.");process.exit(2);}
const saved=JSON.parse(fs.readFileSync(target,"utf8"));
const before=new Map((saved.files||[]).map(x=>[x.path,x.sha256]));
const now=new Map(entries.map(x=>[x.path,x.sha256]));
const changed=[...now.keys()].filter(p=>before.get(p)!==now.get(p));
const removed=[...before.keys()].filter(p=>!now.has(p));
if(saved.release_version!==config.release_version)changed.push("release version changed");
if(changed.length||removed.length){console.error("Release integrity failed. Changed/new: "+(changed.join(", ")||"none")+"; removed: "+(removed.join(", ")||"none"));process.exit(1);}
console.log("Release integrity passed: "+entries.length+" files match SHA-256 checksums.");
