// Offline clean-profile catalog inventory, no changes to Asset Lab or its assets.
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { createHash } from 'node:crypto';
const root=resolve('docs');
const mime={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp'};
const server=createServer(async(req,res)=>{
  try {
    let path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
    if(path!==root&&!path.startsWith(root+sep)){res.writeHead(403);return res.end();}
    if((await stat(path)).isDirectory())path=resolve(path,'index.html');
    const body=await readFile(path);
    res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream'});res.end(body);
  } catch(e){res.writeHead(404);res.end('not found');}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const base='http://127.0.0.1:'+server.address().port+'/assets/';
let browser;
try{
 browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 await mkdir('spatial-audit-output',{recursive:true});
 const reports=[];
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const ctx=await browser.newContext({viewport,deviceScaleFactor:viewport.width===390?3:1});
  const page=await ctx.newPage();const errors=[],failures=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>failures.push({url:r.url(),error:r.failure()}));page.on('response',r=>{if(r.status()>=400)failures.push({url:r.url(),status:r.status()})});
  await page.goto(base,{waitUntil:'load',timeout:120000});
  await page.waitForFunction(()=>typeof pack!=='undefined'&&pack.assets?.length>0&&document.querySelector('#status')?.textContent.includes('Tự nạp asset'),{},{timeout:120000});
  const report=await page.evaluate(async()=>{
   const digest=async src=>{if(typeof src!=='string'||!src.startsWith('data:'))return null;const b=Uint8Array.from(atob(src.slice(src.indexOf(',')+1)),c=>c.charCodeAt(0));const h=new Uint8Array(await crypto.subtle.digest('SHA-256',b));return Array.from(h,x=>x.toString(16).padStart(2,'0')).join('');};
   const assets=[];
   for(const a of pack.assets){const parts=[];for(const p of a.parts){parts.push({file:p.file,name:p.name,w:p.w,h:p.h,nativeW:p.nativeW,nativeH:p.nativeH,nativeSize:p.nativeSize,previewOnly:!!p.previewOnly,derived:!!p.derived,pose:p.pose,state:p.state,rigKey:p.rigKey,sha256:await digest(p.src)});}
   assets.push({id:a.id,name:a.name,batch:a.batch,topic:a.topic,family:a.family,approval:a.approval,limit:a.limit,motion:a.motion,pivot:a.pivot,aliases:a.aliases,parts,spatialStatus:'unreviewed'});}
   const ids=assets.map(a=>a.id), counts={};for(const id of ids)counts[id]=(counts[id]||0)+1;
   return {status:document.querySelector('#status')?.textContent,assets,duplicates:Object.entries(counts).filter(x=>x[1]>1),scriptUrls:[...document.scripts].filter(s=>s.src).map(s=>new URL(s.src).pathname),overflow:document.documentElement.scrollWidth>innerWidth};
  });
  await page.screenshot({path:'spatial-audit-output/catalog-'+viewport.width+'.png'});
  report.viewport=viewport;report.errors=errors;report.failures=failures;
  await writeFile('spatial-audit-output/catalog-'+viewport.width+'.json',JSON.stringify(report,null,2));
  console.log('SPATIAL AUDIT',JSON.stringify({viewport,groups:report.assets.length,parts:report.assets.reduce((n,x)=>n+x.parts.length,0),duplicates:report.duplicates,errors,failures,overflow:report.overflow,status:report.status}));
  // Print compact actual runtime inventory, no raster bytes.
  if(viewport.width===1440)for(const a of report.assets)console.log('ASSET',JSON.stringify({id:a.id,batch:a.batch,parts:a.parts.map(p=>p.file),approval:a.approval}));
  reports.push(report);await ctx.close();
 }
 const keys=r=>r.assets.map(x=>x.id+':'+x.parts.map(p=>p.file+'@'+p.sha256).join(',')).sort();
 const parity=JSON.stringify(keys(reports[0]))===JSON.stringify(keys(reports[1]));
 const issues=reports.some(r=>r.duplicates.length||r.errors.length||r.failures.length||r.overflow||/Thiếu preview|Không dựng được|Không tải được/.test(r.status));
 console.log('CATALOG PARITY',parity);
 if(issues||!parity)process.exitCode=1;
}finally{await browser?.close();await new Promise(ok=>server.close(ok));}
