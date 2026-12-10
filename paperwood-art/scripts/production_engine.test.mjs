import * as engine from "./production_engine.mjs";
function runTests(f){
 const b={batch:"test",revision:1,kind:"prop",family:"wood",objective:"wood bowls",assets:["a","b","c","d","e"],requirements:[{id:"R1",rule:"no shadows",check:"inspect alpha",source:"skill"}],referenceInputsVerified:true};
 const h="a".repeat(64),ref={id:"asset",identity:"A",family:"wood",status:"approved",sha256:h,file:"a.png",approvalRecord:"record",view:"front"};
 const grid={width:1024,height:1024,cols:2,rows:2,gutter:10,targetWidth:128,targetHeight:128,dpr:2};
 const rec={batch:"test",revision:1,candidateSha256:h};
 const cases=[
 ["all requirement IDs retained",()=>f.compile(b).prompt.includes("[R1] no shadows")],
 ["five canonical inputs",()=>f.compile(b).inspectAll.flatMap(r=>r.files).length===5],
 ["missing reference gate",()=>f.compile({...b,referenceInputsVerified:false}).blockers.length===1],
 ["insufficient pixels",()=>f.compile({...b,grid:{...grid,targetWidth:500}}).blockers.length===1],
 ["sheet split",()=>JSON.stringify(f.compile({...b,grid}).jobs.map(j=>j.assets))===JSON.stringify([["a","b","c","d"],["e"]])],
 ["missing explicit identity",()=>f.compile({...b,kind:"local_edit",style:"batch05"}).blockers.some(x=>x.includes("explicit immutable"))],
 ["approved exact identity wins",()=>f.compile({...b,kind:"character",identity:"A",view:"front",references:[{...ref,id:"wrong",identity:"B"},{...ref,id:"candidate",status:"candidate"},ref]}).specific.id==="asset"],
 ["approved compatible reuse",()=>f.compile({...b,identity:"A",references:[ref],reuse:{compatible:true,evidence:"fixture",id:"asset",sha256:h}}).route==="reuse-approved"],
 ["extension cannot skip generation",()=>f.compile({...b,kind:"scene_extension",identity:"A",references:[ref],reuse:{compatible:true,evidence:"fixture",id:"asset",sha256:h}}).route==="generate-new-region-then-compose"],
 ["missing review blocked",()=>f.review(b,rec).recordedGate==="BLOCKED"],
 ["unsupported pass blocked",()=>f.review(b,{...rec,checks:[{id:"R1",status:"PASS"}]}).recordedGate==="BLOCKED"],
 ["unsupported N/A blocked",()=>f.review(b,{...rec,checks:[{id:"R1",status:"N/A",evidence:"fixture"}]}).recordedGate==="BLOCKED"],
 ["review does not grant approval",()=>f.review(b,{...rec,checks:[{id:"R1",status:"PASS",evidence:"fixture"}]}).ownerApproval==="NOT_EVALUATED"],
 ["failed method cannot be recycled",()=>f.retry([{id:"R",category:"style"}],[{method:"canonical-material-reference",failedIds:["R"]},{method:"canonical-material-reference",failedIds:["R"]},{method:"other",failedIds:["R"]}]).steps[0].decision==="STOP_METHOD"],
 ["reuse excluded from generation yield",()=>f.profile({requested:["a","b","c"],reused:["a"],firstPass:["b"],finalPass:["b","c"],activeSeconds:60}).firstPassYield===.5],
 ["unknown duration remains null",()=>f.profile({requested:["a"]}).newCompliantPerMinute===null],
 ["duplicate IDs rejected",()=>{try{f.compile({...b,assets:["a","a"]});return false}catch{return true}}],
 ["Group02 observed R/L/R and forbidden waterfall",()=>{const obs=[{id:"h1",label:"house",box:[.46,.03,.99,.21]},{id:"h2",label:"house",box:[.01,.22,.52,.42]},{id:"h3",label:"house",box:[.46,.41,.99,.60]},{id:"g1",label:"gate",box:[.23,.70,.78,.93]},{id:"w1",label:"waterfall",box:[.11,.59,.24,.67]}];const q=[{id:"count",op:"count",label:"house",expected:3},{id:"order",op:"side_order",label:"house",expected:["R","L","R"]},{id:"gate-count",op:"count",label:"gate",expected:1},{id:"gate-after",op:"after",label:"gate",otherLabel:"house"},{id:"no-waterfall",op:"absent",label:"waterfall"}];const out=f.semantic(q,obs);return out.status==="ANNOTATIONS_MISMATCH"&&out.results.slice(0,4).every(x=>x.match)&&!out.results[4].match}]
 ];
 const scoped={...b,assets:["bowl","spoon","plate"],requirements:[{id:"G",rule:"no shadows",source:"skill",check:"inspect"},{id:"S",rule:"spoon handle complete",source:"owner",check:"inspect",assetIds:["spoon"]}],grid:{width:1024,height:512,cols:2,rows:1,gutter:10,targetWidth:128,targetHeight:128,dpr:2}};
 cases.push(
 ["job scope isolated",()=>{const p=f.compile(scoped);return p.jobs[1].assets.join()==="plate"&&!p.jobs[1].prompt.includes("spoon")&&p.jobs[0].prompt.includes("spoon handle complete")&&p.jobs[1].prompt.includes("no shadows")}],
 ["blocked jobs not emitted",()=>f.compile({...scoped,referenceInputsVerified:false}).jobs.length===0],
 ["grid suggestion",()=>f.compile({...scoped,grid:{...scoped.grid,cols:3,targetWidth:230}}).budget.suggestedGrid.cols===2],
 ["unknown scope rejected",()=>{try{f.compile({...scoped,requirements:[{...scoped.requirements[1],assetIds:["missing"]}]});return false}catch{return true}}]
 );
 cases.push(
 ["zoom and occupancy accounted for",()=>{const p=f.compile({...scoped,grid:{width:1536,height:1024,cols:2,rows:2,gutter:16,targetWidth:160,targetHeight:120,dpr:3,zoom:1.5,occupancy:[.8,.8]}});return !p.budget.fit&&p.budget.needed.join()==="720,540"&&p.budget.suggestedGrid.cols===1&&p.budget.suggestedGrid.rows===1}],
 ["four-slot budget at original zoom",()=>f.compile({...scoped,grid:{width:1536,height:1024,cols:2,rows:2,gutter:16,targetWidth:160,targetHeight:120,dpr:3,zoom:1,occupancy:[.8,.8]}}).budget.fit],
 ["explicit slot assignment",()=>{const p=f.compile(scoped);return p.jobs[0].slotMap[1].col===2&&p.jobs[1].prompt.includes("empty slots stay empty")&&p.jobs[1].slotMap.length===1}],
 ["invalid occupancy rejected",()=>{try{f.compile({...scoped,grid:{...scoped.grid,occupancy:[1.2,1]}});return false}catch{return true}}]
 );
 const results=cases.map(([name,t])=>({name,pass:t()}));if(results.some(x=>!x.pass))throw Error(JSON.stringify(results));return results;
}
console.log(JSON.stringify(runTests(engine),null,2));
