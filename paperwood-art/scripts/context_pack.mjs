#!/usr/bin/env node
// Verbatim scoped context pack, not a summarizer or art approval gate.
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
function fingerprint(s){let h=14695981039346656037n;for(let i=0;i<s.length;i++){h=BigInt.asUintN(64,(h^BigInt(s.charCodeAt(i)))*1099511628211n)}return h.toString(16)}
const VERIFIED_OMISSIONS = {
  "Research leads (free to read; no external code, models or paid tools installed; inspect exact licenses and compatibility before copying or executing):": "3888976c32f0bb88",
  "### Reviewed free-to-read research and reuse boundaries": "4391c9ad790dfa0b",
  "Research consulted (original workflow adaptation, no third-party code imported or model installed):": "7a1bcc2f0bbbc0d0",
  "### G2 — Exact-source outpainting (vertical or horizontal)": "9fee54ba60c6694a",
  "### Regression fixture — Hẻm Hanzi group extension": "be2bc7945a5981ff",
  "## Deployed-build recovery QA (2026-12-09)": "706215172805d14a"
};
function makePack(docs, task){
 const kinds=["prop","character","environment","scene_extension","local_edit","state","rig","release","research"];
 if(!kinds.includes(task.kind))throw Error("explicit supported task kind required");
 const base=["AGENTS.md","paperwood-art/SKILL.md","paperwood-art/MASTER_REFERENCES.md","paperwood-art/ART_DIRECTION.md","paperwood-art/BRIEF_LOCK.md","paperwood-art/QA_RELEASE.md"];
 const omitted=[],files={};
 // Only these known scoped sections may be deferred; never rewrite their contents.
 const defer=(p,s,start,end,reason)=>{
   const a=s.indexOf(start);
   if(a<0)return s; // new/renamed heading stays in context
   const z=end?s.indexOf(end,a+start.length):s.length;
   if(z<0||z<=a)return s;
   const block=s.slice(a,z);
   // A changed or newly extended block must be read until its scope is re-reviewed.
   // Fingerprint is an accidental-change guard, not a cryptographic signature.
   if(VERIFIED_OMISSIONS[start.trim()]!==fingerprint(block))return s;
   // A newly inserted Markdown heading is not safe to skip.
   if(block.slice(start.length).split("\n").some(l=>/^#{1,6} /.test(l)))return s;
   omitted.push({file:p,section:start.trim(),chars:block.length,reason});
   return s.slice(0,a)+s.slice(z);
 };
 for(const p of base){
  if(typeof docs[p]!=="string"||!docs[p].trim())throw Error("missing module "+p);
  let s=docs[p];
  if(task.kind!=="research"){
   if(p.endsWith("/BRIEF_LOCK.md")){
    s=defer(p,s,"### Reviewed free-to-read research and reuse boundaries\n","## 6. Accuracy and throughput protocol","research provenance; license/capability rules retained in active protocol");
    s=defer(p,s,"Research consulted (original workflow adaptation, no third-party code imported or model installed):",null,"bibliography only; no code/model authorization");
    if(task.kind==="prop"||task.kind==="character"||task.kind==="environment"){
     if(task.preservesPixels===false)s=defer(p,s,"### G2 — Exact-source outpainting (vertical or horizontal)\n","### G3 — Palette and art continuity","explicitly new art without immutable pixel edits");
    }
    if(task.groupExtension===false)s=defer(p,s,"### Regression fixture — Hẻm Hanzi group extension\n","## 6. Accuracy and throughput protocol","unrelated to current group-01 → group-02 fixture");
   }
   if(p.endsWith("/ART_DIRECTION.md")){
    s=defer(p,s,"Research leads (free to read; no external code, models or paid tools installed; inspect exact licenses and compatibility before copying or executing):","## Mandatory high-quality artwork gate","source bibliography; operational reference protocol retained");
   }
   if(p.endsWith("/QA_RELEASE.md")&&task.kind!=="release"&&task.release===false){
    s=defer(p,s,"## Deployed-build recovery QA (2026-12-09)\n","## Work-package execution rule","no deployment or recovery in this task");
   }
  }
  files[p]=s;
 }
 const baseline=base.reduce((n,p)=>n+docs[p].length,0),packed=base.reduce((n,p)=>n+files[p].length,0);
 return {task,files,omitted,baselineChars:baseline,packedChars:packed,savedChars:baseline-packed,requiredAdditional:["current WORK_STATUS section","exact approval manifests/history when editing","task-specific modules from SKILL route table","external source/license review if importing tools"],note:"Verbatim scoped pack; no rules changed. If scope uncertain, keep sections; if omitted topic becomes relevant reload its full source. Not a complete task brief."};
}
export {makePack};
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1])){try{const [root,taskFile]=process.argv.slice(2);const task=JSON.parse(fs.readFileSync(taskFile,"utf8"));const files=["AGENTS.md","paperwood-art/SKILL.md","paperwood-art/MASTER_REFERENCES.md","paperwood-art/ART_DIRECTION.md","paperwood-art/BRIEF_LOCK.md","paperwood-art/QA_RELEASE.md"];const docs=Object.fromEntries(files.map(p=>[p,fs.readFileSync(path.join(root,p),"utf8")]));console.log(JSON.stringify(makePack(docs,task),null,2));}catch(e){console.error(e.message);process.exitCode=1;}}
