#!/usr/bin/env node
// Paperwood production planner: deterministic logic only; never generates or certifies art.
import fs from "node:fs";
import {fileURLToPath} from "node:url";
import path from "node:path";
function requireThat(ok,msg){if(!ok)throw Error(msg)}

function nonempty(s){return typeof s==="string"&&s.trim().length>0}

function shaOk(s){return typeof s==="string"&&/^[a-f0-9]{64}$/.test(s)}

function unique(arr){return [...new Set(arr)]}

// Active visual assembly contract; historical evidence remains unchanged.
const ASSEMBLY_SHA="202e1eaf86c2579562c3b1bd0fb63a74f6f7cdf6fca7a3c6a081dc0538c292d9";
const FAST_GATES=[
 {id:"PW-VIS-GEOMETRY",rule:"Broad irregular flat cut-paper planes, selective curves, sparse purposeful detail at actual game scale; avoid repetitive micro-facets and texture-led shapes.",check:"Compare matched-size reference and real assembled render: silhouette, large/medium/small plane hierarchy and material readability.",source:"ART_DIRECTION.md#pw-vis-01"},
 {id:"PW-VIS-SHADOW",rule:"Consistent upper-left light where compatible with the scene; thin local paper overlap/contact shadows and clear depth; separate placement shadows from asset alpha, no floating or heavy ambient shading.",check:"Inspect joins, ground contact, occlusion and direction of shadows in real assembled render; inspect isolated alpha for baked external shadow.",source:"ART_DIRECTION.md#pw-vis-01"},
 {id:"PW-VIS-2D",rule:"Flat matte paper layers; no extruded bevels, realistic volumetric shading, smooth glossy gradients or isometric toy-block appearance.",check:"Inspect native and game-scale views against canonical scene; distinguish intentional paper layering from 3D volume.",source:"ART_DIRECTION.md#pw-vis-01"},
 {id:"PW-VIS-ASSEMBLY",rule:"Match canonical scene camera, material palette, scale and detail density; quiet clear backgrounds, coherent physical attachment; no stretched finished sprites.",check:"Compare assembled raster fixture with reference at equivalent scale, check projected axes, supports and hierarchy.",source:"ART_DIRECTION.md#pw-assembly-01"},
 {id:"PW-OUTPUT",rule:"Return only requested artwork; for isolated sprites real transparent PNG with complete independent parts and no text, labels, infographic or presentation board. Retain native visible pixel budget; no upscale passed off as native.",check:"Inspect delivered file format, alpha, visible bounding boxes, native provenance, requested count, parts and exclusions.",source:"BRIEF_LOCK.md"}
];
function activeRequirements(b){
 const base=b.requirements;
 requireThat(Array.isArray(base)&&base.length>0,"locked requirements required");
 // Canonical gates cannot be weakened by duplicate user-defined IDs.
 return [...base.filter(r=>!FAST_GATES.some(g=>g.id===r.id)),...FAST_GATES];
}

function compile(b){
 const kinds=["prop","character","environment","scene_extension","state","local_edit","rig"];
 requireThat(nonempty(b.batch)&&nonempty(b.objective)&&kinds.includes(b.kind)&&Number.isInteger(b.revision)&&b.revision>0,"missing batch/objective/kind/revision");
 requireThat(Array.isArray(b.assets)&&b.assets.length>0&&b.assets.every(nonempty)&&unique(b.assets).length===b.assets.length,"unique asset IDs required");
 requireThat(Array.isArray(b.requirements)&&b.requirements.length>0,"locked requirements required");
 const req=activeRequirements(b);requireThat(req.every(r=>nonempty(r.id)&&nonempty(r.rule)&&nonempty(r.check)&&nonempty(r.source))&&unique(req.map(r=>r.id)).length===req.length,"requirements need unique ID, rule, check, source");
 requireThat(req.every(r=>r.assetIds===undefined||(Array.isArray(r.assetIds)&&r.assetIds.length>0&&unique(r.assetIds).length===r.assetIds.length&&r.assetIds.every(id=>b.assets.includes(id)))),"invalid requirement asset scope");
 const style=({prop:"batch05",character:"lao-ly",environment:"group01",scene_extension:"group01"})[b.kind]||b.style;
 requireThat(["batch05","lao-ly","group01"].includes(style),"explicit style role required");
 const refs=[
 {id:"batch05",role:"object geometry/material",files:["batch-05-original-source.png","batch-05-style-reference.png","batch-05-approved-master.zip"]},
 {id:"lao-ly",role:"character shape language",files:["lao-ly-character-reference-original.jpeg"]},
 {id:"group01",role:"historical composition; immutable Group 01 only",files:["hanzi-group-01-environment-approved.png"]},
 {id:"scene-assembly",role:"highest scene assembly, style, camera and palette authority",files:["scene-assembly-reference-2026-12-13.webp"],sha256:ASSEMBLY_SHA}
 ];
 const refsRanked=(b.references||[]).filter(r=>r.status==="approved"&&shaOk(r.sha256)&&nonempty(r.id)&&nonempty(r.file)&&nonempty(r.approvalRecord)&&r.family===b.family)
 .map(r=>({...r,score:(b.identity&&r.identity===b.identity?100:0)+(b.view&&r.view===b.view?20:0)+(b.state&&r.state===b.state?10:0)}))
 .filter(r=>!b.identity||r.identity===b.identity).sort((a,c)=>c.score-a.score||a.id.localeCompare(c.id));
 const needsIdentity=["state","local_edit","rig","scene_extension"].includes(b.kind)||!!b.identity;
 const specific=refsRanked[0]||null;
 let blockers=[];if(needsIdentity&&!nonempty(b.family))blockers.push("explicit asset family required for specific reference routing");if(needsIdentity&&!nonempty(b.identity))blockers.push("explicit immutable asset/scene identity required");if(needsIdentity&&!specific&&b.kind!=="scene_extension")blockers.push("specific approved identity/source not selected");
 if(b.kind==="scene_extension"&&(!specific||!b.identity))blockers.push("exact approved extension source must be explicitly selected");
 if(b.referenceInputsVerified!==true||b.assemblyReferenceSha256!==ASSEMBLY_SHA)blockers.push("six canonical files need verified checksum/CRC and actual inspection including exact scene assembly reference");
 let route=({prop:"generate-family",character:"generate-character",environment:"scene-first",scene_extension:"generate-new-region-then-compose",state:"generate-missing-state",local_edit:"edit-local-region-then-compose",rig:"generate-missing-geometry"})[b.kind];
 if(["prop","character","environment","state","rig"].includes(b.kind)&&b.reuse?.compatible===true&&nonempty(b.reuse.evidence)&&specific&&b.reuse.id===specific.id&&b.reuse.sha256===specific.sha256)route="reuse-approved";
 if(b.rigid?.complete===true&&nonempty(b.rigid.evidence)&&specific&&b.rigid.id===specific.id&&b.rigid.sha256===specific.sha256&&["state","rig"].includes(b.kind))route="transform-registered-layers";
 const grid=b.grid||null;let budget=null;
 if(b.kind==="prop"&&route==="generate-family"&&b.assets.length>1&&!grid)blockers.push("multi-asset generation needs an explicit native pixel grid budget");
 if(grid){
 const vals=["width","height","cols","rows","gutter","targetWidth","targetHeight","dpr"].map(k=>grid[k]);
 requireThat(vals.every(Number.isFinite)&&vals.every((x,i)=>i===4?x>=0:x>0)&&vals.slice(0,7).every(Number.isInteger),"invalid pixel budget");
 const [w,h,c,r,g,tw,th,d]=vals;
 const cell=[Math.floor((w-(c+1)*g)/c),Math.floor((h-(r+1)*g)/r)];
 requireThat(cell.every(x=>x>0),"no usable pixels");
 const zoom=grid.zoom??1, occupancy=grid.occupancy??[1,1];
 requireThat(Number.isFinite(zoom)&&zoom>=1&&Array.isArray(occupancy)&&occupancy.length===2&&occupancy.every(x=>Number.isFinite(x)&&x>0&&x<=1),"invalid zoom or silhouette occupancy");
 const needed=[Math.ceil(tw*d*zoom),Math.ceil(th*d*zoom)];
 const estimatedArt=cell.map((x,i)=>Math.floor(x*occupancy[i]));
 const fit=estimatedArt.every((x,i)=>x>=needed[i]);
 const requiredCell=needed.map((x,i)=>Math.ceil(x/occupancy[i]));
 const maxCols=Math.floor((w-g)/(requiredCell[0]+g)),maxRows=Math.floor((h-g)/(requiredCell[1]+g));
 const suggestedGrid=!fit&&maxCols>0&&maxRows>0?{cols:Math.min(c,maxCols),rows:Math.min(r,maxRows)}:null;
 budget={cell,needed,estimatedArt,requiredCell,zoom,occupancy,occupancyExplicit:grid.occupancy!==undefined,capacity:c*r,estimatedSheets:Math.ceil(b.assets.length/(c*r)),fit,suggestedGrid,estimateOnly:true};
 if(!fit&&!["reuse-approved","transform-registered-layers"].includes(route))blockers.push("insufficient estimated native pixel budget; split sheet or change layout");
 }
 const makePrompt=(ids,whole=false)=>{
 const applicable=req.filter(r=>!r.assetIds||r.assetIds.some(id=>ids.includes(id)));
 const ordered=applicable.map(r=>`[${r.id}] ${r.rule}${r.assetIds?" (applies to "+r.assetIds.filter(id=>ids.includes(id)).join(", ")+")":" (global)"}`);
 return [`Generate ONLY these artwork IDs: ${ids.join(", ")}. Do not render a report, review sheet or typography.`,whole?`Artwork objective: ${b.objective}`:"",`Canonical visual assembly authority: scene-assembly; object/character reference role: ${style}`,specific?`Specific reference: ${specific.id} (${specific.sha256})`:"",`Route: ${route}`,`Locked applicable requirements (global rules retain full meaning; verify cross-sheet constraints on assembly):\n${ordered.join("\n")}`,`Requested delta (only apply within current scope): ${b.delta||"none"}`].filter(Boolean).join("\n\n");
 };
 const prompt=makePrompt(b.assets,true);
 const capacity=b.kind==="prop"&&budget?.fit&&route==="generate-family"?budget.capacity:b.assets.length;
 const jobs=[];if(!blockers.length)for(let i=0;i<b.assets.length;i+=capacity){const ids=b.assets.slice(i,i+capacity);const slotMap=b.kind==="prop"&&budget?.fit&&route==="generate-family"?ids.map((id,j)=>({id,row:Math.floor(j/grid.cols)+1,col:j%grid.cols+1})):null;
 const layout=slotMap?`\n\nSheet contract: ${grid.cols} columns × ${grid.rows} rows; exactly ${ids.length} assigned outputs; one complete isolated silhouette per assigned slot; empty slots stay empty; no labels, overlaps or extra objects.\n${slotMap.map(x=>`${x.id}: row ${x.row}, column ${x.col}`).join("\n")}`:"";
 jobs.push({id:`${b.batch}-job-${jobs.length+1}`,assets:ids,slotMap,prompt:makePrompt(ids)+layout});}
 return {batch:b.batch,revision:b.revision,route,jobs,inspectAll:refs,primary:refs.find(r=>r.id===(style==="group01"?"scene-assembly":style)),assemblyAuthority:refs.find(r=>r.id==="scene-assembly"),specific,blockers,budget,prompt,review:req.map(r=>({id:r.id,check:r.check,status:"UNVERIFIED"})),note:"Plan only. Inspect manifest, actual reference bytes and conditioning capability; no generation or approval implied."};
}

function review(b,record){
 const plan=compile(b);requireThat(record.batch===b.batch&&record.revision===b.revision&&shaOk(record.candidateSha256),"review must bind exact batch revision and candidate hash");
 const req=activeRequirements(b);const rows=record.checks||[];requireThat(Array.isArray(rows)&&unique(rows.map(r=>r.id)).length===rows.length&&rows.every(r=>req.some(q=>q.id===r.id)),"duplicate or unknown check IDs");
 const results=plan.review.map(q=>{
 const v=rows.find(r=>r.id===q.id);let status=v?.status||"UNVERIFIED";
 if(!["PASS","FAIL","UNVERIFIED","N/A"].includes(status))status="UNVERIFIED";
 if(status==="PASS"&&!nonempty(v.evidence))status="UNVERIFIED";
 if(status==="N/A"&&(!nonempty(v.evidence)||!nonempty(req.find(r=>r.id===q.id).naReason)))status="UNVERIFIED";
 return {id:q.id,status,evidence:v?.evidence||null};});
 return {results,recordedGate:!plan.blockers.length&&results.every(r=>["PASS","N/A"].includes(r.status))?"RECORDED_CHECKS_COMPLETE":"BLOCKED",blockers:plan.blockers,ownerApproval:"NOT_EVALUATED",note:"Validates supplied evidence records, not the actual image."};
}

function semantic(contract,observations){
 requireThat(Array.isArray(contract)&&contract.length>0&&Array.isArray(observations),"contract and observations required");
 requireThat(observations.every(o=>nonempty(o.label)&&nonempty(o.id)&&Array.isArray(o.box)&&o.box.length===4&&o.box.every(x=>Number.isFinite(x)&&x>=0&&x<=1)&&o.box[0]<o.box[2]&&o.box[1]<o.box[3])&&unique(observations.map(o=>o.id)).length===observations.length,"invalid observed boxes");
 let results=contract.map(q=>{
 requireThat(nonempty(q.id)&&nonempty(q.label)&&["count","side_order","absent","after"].includes(q.op),"invalid semantic rule");
 const obs=observations.filter(o=>o.label===q.label);
 let observed;
 if(q.op==="side_order"){requireThat(Array.isArray(q.expected)&&q.expected.every(x=>["L","R","CENTER"].includes(x)),"invalid side order");observed=[...obs].sort((a,b)=>(a.box[1]+a.box[3])-(b.box[1]+b.box[3])).map(o=>Math.abs((o.box[0]+o.box[2])/2-.5)<=.02?"CENTER":(o.box[0]+o.box[2])/2<.5?"L":"R")}
 else if(q.op==="after"){requireThat(nonempty(q.otherLabel),"after requires otherLabel");const others=observations.filter(o=>o.label===q.otherLabel);observed=obs.length>0&&others.length>0&&obs.every(o=>others.every(a=>(o.box[1]+o.box[3])>(a.box[1]+a.box[3])));}
 else{observed=obs.length;requireThat(q.op==="absent"||Number.isInteger(q.expected)&&q.expected>=0,"invalid count")}
 const expected=q.op==="absent"?0:q.op==="after"?true:q.expected;
 return {id:q.id,observed,expected,match:JSON.stringify(observed)===JSON.stringify(expected)};
 });
 return {results,status:results.every(r=>r.match)?"ANNOTATIONS_MATCH":"ANNOTATIONS_MISMATCH",note:"Caller-supplied annotations; absence and detector completeness are not established. Actual visual inspection required."};
}

function retry(failures,history){
 requireThat(Array.isArray(failures)&&failures.length>0&&failures.every(f=>nonempty(f.id)&&nonempty(f.category)),"failures required");
 requireThat(Array.isArray(history)&&history.every(h=>nonempty(h.method)&&Array.isArray(h.failedIds)),"history required");
 const methods={preservation:"registered-local-composite",layout:"layout-guide-or-independent-regions",identity:"nearest-approved-identity-reference",style:"canonical-material-reference",alpha:"reextract-if-complete-else-regenerate-part",anatomy:"isolated-pose-or-missing-part",seam:"boundary-conditioned-extension",resolution:"split-native-sheet",motion:"registered-layer-repair",shadow:"separate-contact-shadow-and-local-overlap",geometry:"reference-scale-plane-simplification",volume:"flat-paper-redraw",format:"isolated-artwork-only-context"};
 const steps=failures.map(f=>{const prior=history.filter(h=>h.failedIds.includes(f.id));const last=prior.at(-1)?.method;const same=prior.filter(h=>h.method===last).length;const method=methods[f.category]||"inspect-root-cause";const proposedFailures=prior.filter(h=>h.method===method).length;return {id:f.id,category:f.category,proposed:method,decision:proposedFailures>=2?"STOP_METHOD":same>=2?"SWITCH_METHOD":method===last?"ONE_CORRECTIVE_RETRY":"CHANGE_METHOD",previousFailuresOnLastMethod:same,previousFailuresOnProposedMethod:proposedFailures}});
 return {steps,note:"Proposal only. Confirm tool capability and preserve full brief; do not retry stopped methods."};
}

function profile(p){
 requireThat(Array.isArray(p.requested)&&p.requested.length>0&&p.requested.every(nonempty)&&unique(p.requested).length===p.requested.length,"unique requested IDs required");
 const reused=p.reused||[],first=p.firstPass||[],final=p.finalPass||[];
 for(const list of [reused,first,final])requireThat(Array.isArray(list)&&unique(list).length===list.length&&list.every(x=>p.requested.includes(x)),"invalid output IDs");
 requireThat(first.every(x=>final.includes(x))&&[...first,...final].every(x=>!reused.includes(x)),"generation and reuse counts overlap or first-pass not retained");
 const n=p.requested.length-reused.length;
 const mins=p.activeSeconds==null?null:p.activeSeconds/60;
 requireThat(mins===null||Number.isFinite(mins)&&mins>0,"invalid wall duration");
 requireThat(p.imageCalls==null||Number.isInteger(p.imageCalls)&&p.imageCalls>=0,"invalid image calls");
 return {requested:p.requested.length,reused:reused.length,newRequested:n,firstPassYield:n?first.length/n:null,finalYield:n?final.length/n:null,newCompliantPerMinute:mins===null?null:final.length/mins,usablePerMinute:mins===null?null:(final.length+reused.length)/mins,imageCalls:p.imageCalls??null,activeSeconds:p.activeSeconds??null,ownerApproval:"NOT_EVALUATED"};
}

export {compile,review,semantic,retry,profile};
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
 try {const [cmd,file]=process.argv.slice(2);const d=JSON.parse(fs.readFileSync(file,"utf8"));const out=({plan:()=>compile(d),review:()=>review(d.brief,d.record),semantic:()=>semantic(d.contract,d.observations),retry:()=>retry(d.failures,d.history),profile:()=>profile(d)})[cmd];if(!out)throw Error("use plan|review|semantic|retry|profile INPUT.json");const result=out();console.log(JSON.stringify(result,null,2));if(result.blockers?.length||result.recordedGate==="BLOCKED"||result.status==="ANNOTATIONS_MISMATCH")process.exitCode=1;}catch(e){console.error(e.message);process.exitCode=2;}
}
