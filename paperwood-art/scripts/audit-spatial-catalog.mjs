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
  // Retired public asset IDs must stay absent even when an obsolete local pack exists.
  const retired=["roof-008","roof-010","hsk01-desk-a","hsk01-chair-a","hsk02-registration-ledger","hsk03-work-desk-endview-candidate","general-stepping-stone-001","general-stepping-stone-002","general-stepping-stone-003","general-stepping-stone-004","land03-stone-canal","land03-timber-bridge","land03-wood-dock","floor-001","general-floor-001","general-floor-002","general-floor-003","general-floor-004","general-path-straight-001","general-path-curved-001","terrain03-side-wall","hsk01-ink","hsk03-laptop"];
  for(const n of [1,2,3,4]){const response=await fetch(base+'general-floors-'+n+'.js');if(response.status!==404)throw Error('Retired floor payload still served: '+n);}
  // R9: removed empty retired payload mounts; projected material is not a catalog sprite.
  for(const file of ['general-garden-2.js','roof-retrofit-v3-data-3.js','hsk03d1-2.js','general-rig-v1.js','furniture-release-data-09.js','furniture-release-data-10.js','hsk01-hd06-desk-a.js','hsk01-hd06-chair-a.js']){
   if((await fetch(base+file)).status!==404)throw Error('Retired payload still served: '+file);
   if(await page.evaluate(file=>[...document.scripts].some(s=>s.src&&new URL(s.src).pathname.endsWith('/'+file)),file))throw Error('Retired payload still mounted: '+file);
  }
  // R11: the public catalog uses General rig V2, not the unmounted V1 implementation.
  if(!await page.evaluate(()=>[...document.scripts].some(s=>s.src&&new URL(s.src).pathname.endsWith('/general-rig-v2.js'))&&!!window.PWGeneralRig))throw Error('Active general rig V2 missing');
  const scenePlaneIds=['general-floor-001','general-floor-002-field','general-floor-003-field'];
  const sp05SceneResponse=await fetch(base+'sp05-scene-data.json');
  if(!sp05SceneResponse.ok)throw Error('SP05 scene data missing');
  const sp05Scene=await sp05SceneResponse.json();
  const sp05PlaneLayers=sp05Scene.scenes.flatMap(s=>s.layers).filter(l=>scenePlaneIds.includes(l.asset));
  if(sp05PlaneLayers.some(l=>l.type!=='plane')||scenePlaneIds.some(id=>!sp05PlaneLayers.some(l=>l.asset===id)))throw Error('Retired floor reused outside SP05 projected material plane');
  if(await page.evaluate(ids=>pack.assets.some(a=>ids.includes(a.id)),scenePlaneIds))throw Error('SP05 plane-only material leaked into shared catalog');
  const terrainResponse=await fetch(base+'terrain03-data-4.js');if(!terrainResponse.ok||(await terrainResponse.text()).includes('"id":"terrain03-side-wall"'))throw Error('Retired side-wall payload still served');
  if((await fetch(base+'rig06-data-ink.js')).status!==404)throw Error('Retired ink rig still served');
  const inkPayload=await page.evaluate(()=>({base:(window.PW_HSK01||[]).some(a=>a.id==='hsk01-ink'),hd:!!window.PW_HSK01_HD_PROPS?.['hsk01-ink'],rig:(window.PW_RIG06_DATA||[]).some(a=>a.owner==='hsk01-ink')}));
  if(Object.values(inkPayload).some(Boolean))throw Error('Retired ink raster retained in public payload');
  if(await page.evaluate(()=> (window.PW_HSK03D1||[]).some(a=>a.id==='hsk03-laptop')))throw Error('Retired laptop raster still registered');
  const currentIds=await page.evaluate(()=>pack.assets.map(a=>a.id));
  if(currentIds.some(id=>retired.includes(id)))throw Error('Retired asset present in clean catalog');
  const retirementMeta=await page.evaluate(()=>({active:[...retiredPerspective],topicLessonRefs:[...PW_TOPICS.flatMap(t=>t.ids||[]),...PW_LESSONS.flatMap(l=>[...(l.core||[]),...(l.reuse||[])])],rigRefs:pack.assets.flatMap(a=>a.hskRig?.sharedIds||[])}));
  if(JSON.stringify([...retirementMeta.active].sort())!==JSON.stringify([...retired].sort()))throw Error('Retirement inventory differs from runtime');
  const retiredRefs=[...retirementMeta.topicLessonRefs,...retirementMeta.rigRefs].filter(id=>retired.includes(id));
  if(retiredRefs.length)throw Error('Retired asset remains in lesson/topic/rig mapping: '+retiredRefs.join(', '));
  if(viewport.width===1440){
   await page.evaluate(async(retired)=>{const a=pack.assets[0];await store({preview:false,assets:[{...a,id:'pw-obsolete-cache-fixture'},...retired.map(id=>({...a,id}))],notes:{},favs:{}});},retired);
   await page.reload({waitUntil:'load',timeout:120000});
   await page.waitForFunction(()=>typeof pack!=='undefined'&&pack.assets?.length>0&&document.querySelector('#status')?.textContent.includes('Tự nạp asset'),{},{timeout:120000});
   await page.evaluate(async()=>{await read();});
   const restored=await page.evaluate(()=>pack.assets.map(a=>a.id));
   if(restored.includes('pw-obsolete-cache-fixture')||restored.some(id=>retired.includes(id))||JSON.stringify(restored)!==JSON.stringify(currentIds))throw Error('Stale local pack changed published catalog');
  }
  const report=await page.evaluate(async()=>{
   const digest=async src=>{if(typeof src!=='string'||!src.startsWith('data:'))return null;const b=Uint8Array.from(atob(src.slice(src.indexOf(',')+1)),c=>c.charCodeAt(0));const h=new Uint8Array(await crypto.subtle.digest('SHA-256',b));return Array.from(h,x=>x.toString(16).padStart(2,'0')).join('');};
   const assets=[];
   for(const a of pack.assets){const parts=[];for(const p of a.parts){parts.push({file:p.file,name:p.name,w:p.w,h:p.h,nativeW:p.nativeW,nativeH:p.nativeH,nativeSize:p.nativeSize,previewOnly:!!p.previewOnly,derived:!!p.derived,pose:p.pose,state:p.state,rigKey:p.rigKey,sha256:await digest(p.src)});}
   assets.push({id:a.id,name:a.name,batch:a.batch,topic:a.topic,family:a.family,approval:a.approval,limit:a.limit,motion:a.motion,pivot:a.pivot,aliases:a.aliases,parts,spatialStatus:'unreviewed'});}
   const ids=assets.map(a=>a.id), counts={};for(const id of ids)counts[id]=(counts[id]||0)+1;
   return {status:document.querySelector('#status')?.textContent,assets,duplicates:Object.entries(counts).filter(x=>x[1]>1),scriptUrls:[...document.scripts].filter(s=>s.src).map(s=>new URL(s.src).pathname),overflow:document.documentElement.scrollWidth>innerWidth};
  });
  await page.screenshot({path:'spatial-audit-output/catalog-'+viewport.width+'.png'});
  // SP04 is inside the Nấu ăn tab and the vegetable recipe; exercise real navigation.
  const cooking=page.locator('#pw-sp04-cooking');
  // Lazy-load is a pre-navigation contract; selecting vegetables already opens details.
  if(await cooking.locator('iframe').count())throw Error('SP04 must lazy-load before opening the cooking view');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.locator('#pw-cook-tab').click();
  await page.locator('#pw-cook-dishes button[data-recipe="vegetables"]').click();
  await page.waitForFunction(()=>{const p=document.querySelector('#pw-sp04-cooking');return p?.open&&p.getClientRects().length>0;});
  await cooking.locator('iframe').waitFor({state:'visible',timeout:30000});
  const frame=cooking.frameLocator('iframe');
  await frame.locator('body[data-ready="1"],body[data-ready="error"]').waitFor({state:'attached',timeout:30000});
  if(await frame.locator('body').getAttribute('data-ready')!=='1')throw Error('SP04 decode failed: '+await frame.locator('#status').textContent());
  await frame.locator('#scene').waitFor({state:'visible',timeout:30000});
  const canvas=frame.locator('#scene');
  const initial=await canvas.evaluate(c=>c.toDataURL());
  if(!await frame.locator('#next').isDisabled())throw Error('SP04 premature stir');
  for(const id of ['carrot','greens','mushroom'])await frame.locator('[data-add="'+id+'"]').click();
  if(await frame.locator('#counter').textContent()!=='Nạp 3/3')throw Error('SP04 load counter');
  await frame.locator('#next').click();
  for(const id of ['mushroom','carrot','greens'])await frame.locator('[data-add="'+id+'"]').click();
  if(await frame.locator('#counter').textContent()!=='Bày món 3/3'||!await frame.locator('#next').isDisabled())throw Error('SP04 serve completion');
  const final=await canvas.evaluate(c=>c.toDataURL());
  const cookDownload=page.waitForEvent('download');await frame.locator('#export').click();
  const cookFile=await cookDownload;
  if(!(await readFile(await cookFile.path())).equals(Buffer.from(final.split(',')[1],'base64')))throw Error('SP04 PNG parity');
  await frame.locator('#undo').click();
  if(await frame.locator('#counter').textContent()!=='Bày món 2/3')throw Error('SP04 undo');
  await frame.locator('#reset').click();
  if(await canvas.evaluate(c=>c.toDataURL())!==initial)throw Error('SP04 reset parity');
  if(await frame.locator('html').evaluate(e=>e.scrollWidth>e.ownerDocument.defaultView.innerWidth))throw Error('SP04 frame overflow');
  await page.screenshot({path:'spatial-audit-output/sp04-'+viewport.width+'.png'});
  // Verify actual collapse/reopen, not just a hidden iframe reporting ready.
  await cooking.locator(':scope > summary').click();
  await cooking.locator('iframe').waitFor({state:'hidden'});
  await cooking.locator(':scope > summary').click();
  await cooking.locator('iframe').waitFor({state:'visible'});
  await canvas.waitFor({state:'visible'});
  if(await cooking.locator('iframe').count()!==1||await canvas.evaluate(c=>c.toDataURL())!==initial)throw Error('SP04 reopen state regression');
  report.sp04={load:true,stir:true,serve:true,undo:true,reset:true,png:true,reopen:true};
  console.log('SP04 COOKING CHECKS',JSON.stringify({viewport,...report.sp04}));
  await cooking.locator(':scope > summary').click();
  // Cooking gameplay launcher is a separate public panel. Check the real fold gesture with public assets.
  const game=page.locator('#pw-cooking-game');
  await game.locator(':scope > summary').click();
  await game.getByRole('button',{name:'Sủi cảo luộc',exact:true}).click({timeout:30000});
  const food=game.locator('.pc-food-canvas');
  for(let i=0;i<7;i++)await game.locator('.pc-food .pc-actions button').first().click({timeout:30000});
  await food.scrollIntoViewIfNeeded();
  let fbox=await food.boundingBox();
  const pt=(x,y)=>[fbox.x+x*fbox.width/520,fbox.y+y*fbox.height/340];
  // Interrupt a real, incomplete fold by navigating away while the pointer is held.
  const foldBefore=await food.evaluate(c=>c.toDataURL());
  await page.mouse.move(...pt(205,273));await page.mouse.down();await page.mouse.move(...pt(205,253),{steps:4});
  await page.evaluate(()=>document.querySelector('#pw-library-tab').click());
  await page.mouse.up();
  await page.locator('#pw-cook-tab').click();
  // Top-level navigation intentionally collapses open panels. Reopen through the actual launcher.
  if(!await game.evaluate(p=>p.open))await game.locator(':scope > summary').click();
  await food.waitFor({state:'visible'});
  if(!(await game.locator('.pc-food-head strong').textContent()).includes('8 / 12')||await food.evaluate(c=>c.toDataURL())!==foldBefore)throw Error('Cooking tab interruption did not restore uncommitted fold');
  if(await game.locator('.pc-food .pc-actions button').first().isDisabled())throw Error('Cooking gesture locked after tab resume');
  await food.scrollIntoViewIfNeeded();fbox=await food.boundingBox();
  await page.mouse.move(...pt(205,273));await page.mouse.down();await page.mouse.move(...pt(305,273),{steps:10});await page.mouse.up();
  if(!await game.locator('.pc-food-head strong').textContent().then(x=>x.includes('8 / 12')))throw Error('Fold accepted wrong direction');
  await page.mouse.move(...pt(205,273));await page.mouse.down();await page.mouse.move(...pt(205,163),{steps:10});await page.mouse.up();
  if(!await game.locator('.pc-food-head strong').textContent().then(x=>x.includes('9 / 12')))throw Error('Fold gesture failed');
  await food.screenshot({path:'spatial-audit-output/fold-'+viewport.width+'.png'});
  await game.getByRole('button',{name:'Lùi một bước',exact:true}).click();
  if(!await game.locator('.pc-food-head strong').textContent().then(x=>x.includes('8 / 12')))throw Error('Fold undo failed');
  report.cookingFold={wrongDirectionBlocked:true,fold:true,undo:true,tabInterruptionRollback:true};
  // v0.7.2 release: verify real native storage on the same HTTP origin, not a storage stub.
  const saveKey='pw.cooking.release.v072';
  const readSave=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)||'null'),saveKey);
  const resumeGame=async()=>{
    await page.reload({waitUntil:'load',timeout:120000});
    await page.locator('#pw-cook-tab').click();
    if(!await game.evaluate(p=>p.open))await game.locator(':scope > summary').click();
    await game.getByRole('button',{name:'Tiếp tục bữa đang nấu',exact:true}).click({timeout:30000});
  };
  if((await readSave())?.checkpoint?.cook!==7)throw Error('Cook checkpoint not saved after undo');
  await resumeGame();
  await game.locator('.pc-food .pc-actions button').first().waitFor({state:'visible'});
  if(!(await game.locator('.pc-food-head strong').textContent()).includes('8 / 12'))throw Error('Native cooking resume failed');
  for(let i=7;i<12;i++)await game.locator('.pc-food .pc-actions button').first().click({timeout:30000});
  await game.getByRole('button',{name:'Bày món',exact:true}).click({timeout:30000});
  await game.locator('.pwa-actions button').first().click({timeout:30000});
  if((await readSave())?.checkpoint?.assembly!==1)throw Error('Assembly checkpoint not saved');
  await resumeGame();
  await page.waitForFunction(()=>document.querySelector('#pw-cooking-game').pwAssembly?.()?.ready,{},{timeout:30000});
  if(await game.evaluate(p=>p.pwAssembly().index)!==1)throw Error('Native assembly resume failed');
  if(await game.locator('.pw-assembly details').isVisible())throw Error('Player mode exposed layer inspector');
  const n=await game.evaluate(p=>p.pwAssembly().count);
  for(let i=1;i<n;i++)await game.locator('.pwa-actions button').first().click({timeout:30000});
  const assembled=await game.evaluate(p=>p.pwAssembly().dishCanvas().toDataURL());
  await game.getByRole('button',{name:'Mang món ra',exact:true}).click({timeout:30000});
  if(await game.evaluate((p,im)=>p.pwLastDishKind==='assembly'&&p.pwLastDish.toDataURL()===im,assembled)!==true)throw Error('Assembled dish changed during handoff');
  await game.getByRole('button',{name:'Đặt món trước mặt khách',exact:true}).click({timeout:30000});
  await game.getByRole('button',{name:'Mời bạn dùng món',exact:true}).click({timeout:30000});
  const journal=await readSave();
  if(journal.checkpoint!==null||journal.journal.meals!==1||journal.journal.memories.girl.counts.jiaozi!==1)throw Error('Completed meal journal invalid');
  await page.reload({waitUntil:'load',timeout:120000});
  await page.locator('#pw-cook-tab').click();
  if(!await game.evaluate(p=>p.open))await game.locator(':scope > summary').click();
  await game.getByRole('button',{name:'Sủi cảo luộc',exact:true}).waitFor({state:'visible'});
  if(JSON.stringify(await readSave())!==JSON.stringify(journal)||await game.getByRole('button',{name:'Tiếp tục bữa đang nấu',exact:true}).count())throw Error('Journal reload regression');
  // v0.7.3: all recipes must persist committed checkpoints on the real origin.
  const checkpoint=async(recipe,cook,assembly)=>{
    await page.waitForFunction(({key,recipe,cook,assembly})=>{
      const c=JSON.parse(localStorage.getItem(key)||'null')?.checkpoint;
      return c?.recipe===recipe&&JSON.stringify(c.cook)===JSON.stringify(cook)&&c.assembly===assembly;
    },{key:saveKey,recipe,cook,assembly},{timeout:30000});
  };
  const readyVegetables=async()=>{
    await game.frameLocator('iframe.pc-frame').locator('body[data-ready="1"]').waitFor({timeout:30000});
    await page.waitForFunction(()=>!!document.querySelector('#pw-cooking-game iframe.pc-frame')?.contentWindow?.audit,{},{timeout:30000});
    return game.frameLocator('iframe.pc-frame');
  };
  const nativeRecipes=[];
  for(const spec of [{id:'bao',name:'Bánh bao hấp',n:13},{id:'noodle',name:'Mì bò',n:8},{id:'vegetables',name:'Vào bếp · Rau xào nấm',n:7}]){
    const before=(await readSave()).journal.meals;
    await game.getByRole('button',{name:spec.name,exact:true}).click({timeout:30000});
    let cookEnd;
    if(spec.id==='vegetables'){
      let f=await readyVegetables();
      await f.locator('[data-add="greens"]').click();
      await checkpoint(spec.id,{loaded:['greens'],served:[],stirred:false},-1);
      await resumeGame();f=await readyVegetables();
      await page.waitForFunction(()=>document.querySelector('#pw-cooking-game iframe.pc-frame')?.contentWindow?.audit?.loaded?.join(',')==='greens',{},{timeout:30000});
      await f.locator('[data-add="mushroom"]').click();
      await f.locator('[data-add="carrot"]').click();
      await f.locator('#next').click();
      await f.locator('[data-add="greens"]').click();
      await checkpoint(spec.id,{loaded:['greens','mushroom','carrot'],served:['greens'],stirred:true},-1);
      await resumeGame();f=await readyVegetables();
      await page.waitForFunction(()=>{const a=document.querySelector('#pw-cooking-game iframe.pc-frame')?.contentWindow?.audit;return a?.stirred&&a.served?.join(',')==='greens'},{},{timeout:30000});
      await f.locator('[data-add="mushroom"]').click();
      await f.locator('[data-add="carrot"]').click();
      cookEnd={loaded:['greens','mushroom','carrot'],served:['greens','mushroom','carrot'],stirred:true};
    }else{
      for(let i=0;i<2;i++)await game.locator('.pc-food .pc-actions button').first().click({timeout:30000});
      await checkpoint(spec.id,2,-1);
      await resumeGame();
      await game.locator('.pc-food .pc-actions button').first().waitFor({state:'visible'});
      if(!(await game.locator('.pc-food-head strong').textContent()).includes('3 / '+spec.n))throw Error('Native cooking checkpoint mismatch: '+spec.id);
      for(let i=2;i<spec.n;i++)await game.locator('.pc-food .pc-actions button').first().click({timeout:30000});
      cookEnd=spec.n;
    }
    await checkpoint(spec.id,cookEnd,-1);
    await game.getByRole('button',{name:'Bày món',exact:true}).click({timeout:30000});
    if(spec.id==='noodle')await page.emulateMedia({reducedMotion:'no-preference'});
    await game.locator('.pwa-actions button').first().click({timeout:30000});
    await checkpoint(spec.id,cookEnd,1);
    await page.emulateMedia({reducedMotion:'reduce'});
    await resumeGame();
    await page.waitForFunction(()=>document.querySelector('#pw-cooking-game').pwAssembly?.()?.ready,{},{timeout:30000});
    if(await game.evaluate(p=>p.pwAssembly().index)!==1)throw Error('Native assembly checkpoint mismatch: '+spec.id);
    const count=await game.evaluate(p=>p.pwAssembly().count);
    for(let i=1;i<count;i++)await game.locator('.pwa-actions button').first().click({timeout:30000});
    const dish=await game.evaluate(p=>p.pwAssembly().dishCanvas().toDataURL());
    await game.getByRole('button',{name:'Mang món ra',exact:true}).click({timeout:30000});
    if(await game.evaluate((p,img)=>p.pwLastDishKind==='assembly'&&p.pwLastDish.toDataURL()===img,dish)!==true)throw Error('Dish handoff mismatch '+spec.id);
    if((await readSave()).journal.meals!==before)throw Error('Reward given before acceptance '+spec.id);
    await resumeGame();
    await page.waitForFunction(()=>document.querySelector('#pw-cooking-game').pwAssembly?.()?.done,{},{timeout:30000});
    if(await game.evaluate(p=>p.pwAssembly().dishCanvas().toDataURL())!==dish)throw Error('Dish changed after serving reload '+spec.id);
    await game.getByRole('button',{name:'Mang món ra',exact:true}).click({timeout:30000});
    await game.getByRole('button',{name:'Đặt món trước mặt khách',exact:true}).click({timeout:30000});
    await game.getByRole('button',{name:'Mời bạn dùng món',exact:true}).click({timeout:30000});
    const j=await readSave();
    if(j.checkpoint!==null||j.journal.meals!==before+1||j.journal.memories.girl.counts[spec.id]!==1)throw Error('Duplicate or missing reward '+spec.id);
    nativeRecipes.push({recipe:spec.id,cookResume:true,assemblyResume:true,serveResume:true,pixelParity:true,rewardOnce:true});
    await game.getByRole('button',{name:'Nấu thêm một bữa',exact:true}).click({timeout:30000});
  }
  console.log('COOKING V073 NATIVE CHECKS',JSON.stringify({viewport,nativeRecipes}));
  report.cookingV073={nativeRecipes};
  report.cookingRelease={nativeCookResume:true,nativeAssemblyResume:true,assembledHandoff:true,journalReload:true};
  console.log('COOKING V072 RELEASE CHECKS',JSON.stringify({viewport,...report.cookingRelease}));
  await game.locator(':scope > summary').click();
  await page.locator('#pw-demo-tab').click();
  await page.emulateMedia({reducedMotion:'no-preference'});
  // Current Living World is the owner-selected five-region map dialog, not the retired V13 panel.
  // Retain real map load/navigation assertions; do not assert obsolete gameplay contracts.
  const stale=await page.locator('#pw-living-world').count();
  if(stale||report.scriptUrls.some(p=>/(?:landscape-integration-v\d+|living-world-v\d+|living-world)\.js$/.test(p)))throw Error('Living World stale panel or entry script');
  const map=page.locator('#pw-map'),openMap=page.locator('#pw-map-open');
  if(await map.locator('iframe').count())throw Error('Living World must lazy-load');
  await openMap.click();
  await map.locator('iframe').waitFor({state:'visible',timeout:30000});
  const mf=map.frameLocator('iframe');
  await mf.locator('nav button').last().waitFor({state:'visible',timeout:30000});
  await mf.locator('#person').evaluate(i=>i.decode());
  await mf.locator('img[data-tile]').evaluateAll(async imgs=>{await Promise.all(imgs.map(i=>i.decode()));if(imgs.length!==8||imgs.some(i=>!i.naturalWidth))throw Error('Map tile load regression');});
  if(await mf.locator('nav button').count()!==6)throw Error('Living World missing region or path control');
  const beforeScroll=await mf.locator('#view').evaluate(v=>v.scrollLeft);
  await mf.locator('nav button').nth(4).click();
  await mf.locator('#view').evaluate(v=>{if(v.scrollLeft<=0)throw Error('Region navigation failed');});
  await mf.locator('nav button').last().click();
  if(!await mf.locator('#path').isVisible())throw Error('Path display failed');
  await mf.locator('nav button').last().click();
  if(await mf.locator('#path').isVisible())throw Error('Path hide failed');
  await map.screenshot({path:'spatial-audit-output/living-world-'+viewport.width+'.png'});
  await page.locator('#pw-map-close').click();
  await map.locator('iframe').waitFor({state:'detached'});
  await openMap.click();
  await map.locator('iframe').waitFor({state:'visible',timeout:30000});
  if(await map.locator('iframe').count()!==1)throw Error('Duplicate map iframe');
  await page.locator('#pw-map-close').click();
  await map.locator('iframe').waitFor({state:'detached'});
  report.livingWorld={variant:'five-region-dialog',tiles:8,regions:5,pathToggle:true,regionNavigation:true,reopen:true,previousScroll:beforeScroll,retiredGameplayNotCertified:true};
  // Exercise the six V6 assets through the real Asset Lab inspector.
  await page.locator('#pw-library-tab').click();
  await page.emulateMedia({reducedMotion:'reduce'});
  const v6checks=[];
  for(const id of ['book-stack-001','teapot-001','teacup-001','basket-001','lantern-001','potted-plant-001']){
    await page.evaluate(id=>{const a=pack.assets.find(x=>x.id===id);if(!a?.pw04V6||a.rigVersion!=='group1-v6')throw Error('Missing V6 '+id);pwJumpToAsset(a);},id);
    await page.locator('#play').click();
    const stage=page.locator('#stage'),cv=stage.locator('canvas'),sel=stage.getByRole('combobox',{name:'Animation',exact:true}),seek=stage.getByRole('slider',{name:'Khung animation',exact:true});
    await cv.waitFor({state:'visible',timeout:30000});
    const options=await sel.locator('option').evaluateAll(es=>es.map(e=>e.value));
    let changes=0;
    for(const clip of options){
      await sel.selectOption(clip);
      const zero=await cv.evaluate(c=>c.toDataURL());
      for(const phase of [25,50,75]){
        await seek.evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));},String(phase));
        if(await cv.evaluate(c=>c.toDataURL())!==zero)changes++;
      }
    }
    if(!changes)throw Error('V6 motion did not change pixels '+id);
    const expected=await cv.evaluate(c=>c.toDataURL());
    const dl=page.waitForEvent('download');await stage.getByRole('button',{name:'PNG ↓',exact:true}).click();
    if(!(await readFile(await (await dl).path())).equals(Buffer.from(expected.split(',')[1],'base64')))throw Error('V6 export parity '+id);
    v6checks.push({id,clips:options,changedFrames:changes,exportParity:true});
    await page.locator('#play').click();
    if(viewport.width===390)await page.locator('#close-review').click();
  }
  if(v6checks.reduce((n,v)=>n+v.clips.length,0)!==11)throw Error('V6 clip inventory mismatch');
  report.batch04V6=v6checks;
  console.log('BATCH04 V6 CHECKS',JSON.stringify({viewport,v6checks}));
  await page.locator('#pw-demo-tab').click();
  await page.emulateMedia({reducedMotion:'no-preference'});
  // SP07 scene integration: exercise the existing approved scene renderer in the actual Asset Lab.
  const sp=page.locator('#pw-sp05');
  await sp.locator(':scope > summary').click();
  await page.waitForFunction(()=>document.querySelector('#pw-sp05')?.dataset.ready==='1'||document.querySelector('.sp05-status')?.textContent.includes('Không tải được'),{},{timeout:120000});
  if(await sp.getAttribute('data-ready')!=='1')throw Error(await sp.locator('.sp05-status').textContent());
  const cards=sp.locator('.sp05-card');
  const count=await cards.count();
  if(count!==7)throw Error('SP05 scene count: '+count);
  const sceneChecks=[];
  for(let i=0;i<count;i++){
    const card=cards.nth(i);
    const state=await card.evaluate(el=>{
      const canvas=el.querySelector('canvas'),boxes=[...el.querySelectorAll('details input[type=checkbox]')];
      const before=canvas.toDataURL('image/png');
      const change=b=>{b.checked=!b.checked;b.dispatchEvent(new Event('change',{bubbles:true}));};
      let changed=0,restoreFailures=0;
      // Test every layer against the same neutral frame. Fully occluded layers may not change pixels.
      for(const b of boxes){change(b);if(canvas.toDataURL('image/png')!==before)changed++;change(b);if(canvas.toDataURL('image/png')!==before)restoreFailures++;}
      return {title:el.querySelector('h2').textContent,layers:boxes.length,changed,restoreFailures,expected:before};
    });
    const downloadPromise=page.waitForEvent('download');
    await card.getByRole('button',{name:'Export PNG',exact:true}).click();
    const download=await downloadPromise;
    const bytes=await readFile(await download.path());
    const exportParity=bytes.equals(Buffer.from(state.expected.split(',')[1],'base64'));
    delete state.expected;
    // Scene builder state and reset use the same registered draw list.
    const first=card.locator('details input[type=checkbox]').first();
    const baseline=await card.locator('canvas').evaluate(c=>c.toDataURL());
    await first.evaluate(b=>{b.checked=false;b.dispatchEvent(new Event('change'))});
    const stateDownload=page.waitForEvent('download');
    await card.getByRole('button',{name:'Xuất scene JSON',exact:true}).click();
    const stateFile=await stateDownload;
    const sceneState=JSON.parse(await readFile(await stateFile.path(),'utf8'));
    if(sceneState.schema!=='paperwood-scene-state-v1'||sceneState.hidden.length!==1||sceneState.layers.length!==state.layers)throw Error('Scene JSON invalid');
    await card.getByRole('button',{name:'Khôi phục cảnh',exact:true}).click();
    const resetParity=await card.locator('canvas').evaluate(c=>c.toDataURL())===baseline;
    if(!resetParity||!await first.isChecked())throw Error('Scene reset regression');
    sceneChecks.push({...state,exportParity,resetParity,sceneJson:true});
    if(!state.layers||!state.changed||state.restoreFailures||!exportParity)throw Error('SP05 scene regression: '+JSON.stringify(sceneChecks.at(-1)));
  }
  await page.screenshot({path:'spatial-audit-output/sp05-'+viewport.width+'.png'});
  report.sceneChecks=sceneChecks;
  report.overflow=report.overflow||await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
  console.log('SP07 SCENE CHECKS',JSON.stringify({viewport,sceneChecks}));

  const retiredPerspectiveIds=new Set(retired);
  const retiredHits=report.assets.filter(x=>retiredPerspectiveIds.has(x.id)).map(x=>x.id);
  if(retiredHits.length)throw Error('Retired perspective assets leaked into catalog: '+retiredHits.join(', '));
  console.log('RETIRED PERSPECTIVE CHECK',JSON.stringify({viewport,retiredHits}));
  const protectedRoofIds=["g1-hall-main","g1-hall-left-wing","g1-hall-right-wing","g1-pavilion","g1-school-main","g1-gate","bg-g1-pagoda-top","bg-g1-pagoda-mid"];
  const protectedCooking={"teacup-001":7,"teapot-001":3,"bowl-001":3,"carrot-001":1,"cleaver-001":1,"cutting-board-001":1,"greens-001":1,"mushroom-001":1,"scallion-001":3,"spatula-001":1,"steam-001":1,"steamer-001":4,"wok-001":3,"cooking-gap-hand-left-grip":1,"cooking-gap-rolling-pin":1,"cooking-gap-hand-right-grip":1,"cooking-gap-bao-filled-wrapper":1,"cooking-gap-bao-rim-raised":1,"cooking-gap-bao-partial-pleat":1,"cooking-gap-bao-near-closed":1,"cooking-gap-bao-sealed":1,"cooking-gap-greens-cooked-01":1,"cooking-gap-greens-cooked-02":1,"cooking-gap-mushroom-cooked-01":1,"cooking-gap-mushroom-cooked-02":1,"cooking-gap-carrot-cooked-01":1,"cooking-gap-carrot-cooked-02":1,"cooking-gap-jiaozi-cooked-01":1,"cooking-gap-jiaozi-cooked-02":1,"cooking-gap-beef-cooked-01":1,"cooking-gap-beef-cooked-02":1,"cooking-gap-noodle-nest":1,"cooking-gap-noodle-hanging":1,"cooking-gap-bao-plating":1,"cooking-gap-egg-half":1,"cooking-serving-v2-jiaozi-composition-reference":1,"cooking-serving-v2-jiaozi-01":1,"cooking-serving-v2-jiaozi-02":1,"cooking-serving-v2-jiaozi-plate":1,"cooking-serving-v2-scallion-01":1,"cooking-serving-v2-scallion-02":1,"cooking-serving-v2-scallion-03":1,"cooking-serving-v2-scallion-04":1,"cooking-serving-v2-jiaozi-03":1,"cooking-serving-v2-jiaozi-04":1,"cooking-serving-v2-scallion-05":1,"cooking-serving-v2-scallion-06":1,"cooking-serving-v2-bao-composition-reference":1,"cooking-serving-v2-steamer-ring":1,"cooking-serving-v2-steamer-base":1,"cooking-serving-v2-bao-cut":1,"cooking-serving-v2-bao-02":1,"cooking-serving-v2-bao-01":1,"cooking-serving-v2-noodle-composition-reference":1,"cooking-serving-v2-noodle-bowl":1,"cooking-serving-v2-noodle-nest":1,"cooking-serving-v2-bok-choy":1,"cooking-serving-v2-broth-surface":1,"cooking-serving-v2-beef-slices":1,"cooking-serving-v2-egg-half":1,"cooking-serving-v2-scallion-07":1,"cooking-serving-v2-scallion-08":1,"cooking-serving-v2-scallion-09":1,"cooking-serving-v2-scallion-10":1,"cooking-serving-v2-vegetable-composition-reference":1,"cooking-serving-v2-greens-01":1,"cooking-serving-v2-greens-02":1,"cooking-serving-v2-vegetable-plate":1,"cooking-serving-v2-mushroom-01":1,"cooking-serving-v2-carrot-01":1,"cooking-serving-v2-mushroom-02":1,"cooking-serving-v2-carrot-02":1,"cooking-serving-v2-carrot-03":1,"cooking-serving-v2-stem-01":1,"cooking-serving-v2-mushroom-03":1,"cooking-serving-v2-stem-02":1,"cooking-serving-v2-stem-03":1,"cooking-serving-v2-rolling-pin":1,"cooking-serving-v2-broth-drop-small":1,"cooking-serving-v2-broth-drop-medium":1,"cooking-serving-v2-broth-drop-large":1,"cooking-serving-v2-steam-01":1,"food-01-flour":1,"food-01-pork-minced":1,"food-01-napa-chopped":1,"food-01-filling":1,"food-01-dough":1,"food-01-jiaozi-wrapper":1,"food-01-bao-wrapper":1,"food-01-jiaozi":2,"food-01-bao":9,"food-02-noodle":19,"food-02-broth":9,"food-02-chopsticks":2,"food-02-beef":2,"food-02-bok-choy":1,"food-02-egg":1,"food-02-beef-noodle-soup":11,"food-plating-beef-noodle":1,"food-plating-jiaozi":2,"food-plating-bao":1,"food-plating-mixed-vegetables":1,"general-market-home-kettle-001":1,"general-market-home-cup-001":2,"general-market-home-clay-pot-001":1,"general-market-home-wok-001":2,"general-market-home-steamer-001":1,"general-market-home-colander-001":2,"general-market-home-tray-001":2,"general-market-home-board-001":2,"general-market-home-cleaver-001":2,"general-market-home-skimmer-001":2,"general-market-home-ladle-001":2,"general-market-home-spatula-001":2,"general-market-home-bowls-001":1,"general-market-home-jar-small-001":1,"general-market-home-jar-large-001":1,"general-market-home-sauce-bottle-001":1,"general-market-home-oil-bottle-001":1,"general-market-home-seasoning-light-001":1,"general-market-home-seasoning-dark-001":1,"general-market-home-garlic-001":1,"general-market-home-chili-001":1,"general-market-home-mushrooms-001":1,"general-market-home-corn-001":1,"general-market-home-apple-basket-001":1,"general-market-home-greens-basket-001":1,"general-market-home-supply-crate-001":1,"general-market-home-lantern-square-001":1,"general-market-home-lantern-round-001":1,"general-market-home-table-001":1,"general-market-home-stool-001":1,"general-market-home-step-ladder-001":1,"general-market-home-shelf-display-001":1,"general-market-home-lattice-window-001":1,"general-market-home-awning-window-001":1,"general-market-home-curtain-001":1,"general-market-home-kettle-002":3,"general-market-home-clay-pot-002":3,"general-market-home-steamer-002":3};
  const catalogById=new Map(report.assets.map(a=>[a.id,a]));
  const lostRoofs=protectedRoofIds.filter(id=>!catalogById.has(id));
  const changedCooking=Object.entries(protectedCooking).filter(([id,n])=>catalogById.get(id)?.parts.length!==n).map(([id])=>id);
  if(lostRoofs.length||changedCooking.length)throw Error('Protected assets changed: '+JSON.stringify({lostRoofs,changedCooking}));
  console.log('PROTECTED ASSET CHECK',JSON.stringify({viewport,roofs:protectedRoofIds.length,cooking:Object.keys(protectedCooking).length,lostRoofs,changedCooking}));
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
