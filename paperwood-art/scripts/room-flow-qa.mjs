import {chromium} from 'playwright';
import {mkdir,writeFile,readFile,stat} from 'node:fs/promises';
import {createServer} from 'node:http';
import {resolve,extname} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve('docs'),out=resolve('room-qa');await mkdir(out,{recursive:true});
const server=createServer(async(req,res)=>{try{let p=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!p.startsWith(root+'/'))throw Error('path');if((await stat(p)).isDirectory())p=resolve(p,'index.html');res.setHeader('Content-Type',({'.html':'text/html','.txt':'text/plain','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json','.js':'text/javascript','.css':'text/css'})[extname(p)]||'application/octet-stream');res.end(await readFile(p));}catch{res.statusCode=404;res.end('not found')}});await new Promise(r=>server.listen(0,'127.0.0.1',r));
const manifest=JSON.parse(await readFile(resolve(root,'assets/world/lesson-room-10.json'),'utf8'));const table=manifest.layers.find(l=>l.id==='general-market-home-table-001');for(const l of manifest.layers.filter(l=>l.word)){assert(l.y+l.h>table.y+40&&l.y+l.h<table.y+110,'Object not registered on tabletop: '+l.id)}
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
try{for(const viewport of [{width:390,height:844},{width:1280,height:800}]){
const page=await browser.newPage({viewport});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.route('https://**/*',r=>r.abort());
await page.goto('http://127.0.0.1:'+server.address().port+'/assets/',{waitUntil:'domcontentloaded'});
await page.locator('#pw-map-open').click();const inner=page.locator('#pw-map iframe').contentFrame();await inner.locator('#quick-open').waitFor();
assert.equal(await inner.locator('#destination').count(),0);assert.equal(await inner.locator('#room-sample').count(),0);
const world=page.frames().find(f=>f.url()==='about:srcdoc');assert(world);await world.evaluate(async()=>await worldReady);
await world.evaluate(()=>{cancelFollow();setZoom(1.15,[1310,246]);scrollToWorld([1310,246])});
const before=await world.evaluate(()=>worldInteraction.getState());
await inner.locator('#quick-open').click();await inner.locator('#quick-groups button').nth(3).click();await inner.locator('#quick-entries [data-entry=h10]').click();
await inner.locator('#room[open]').waitFor();
const lesson=inner.locator('#room-frame').contentFrame();await lesson.locator('.lesson-room-hotspot').first().waitFor();
await lesson.locator('#mount[aria-busy=false]').waitFor();
assert.equal(await lesson.locator('.lesson-room-hotspot').count(),2);
assert.equal(await lesson.locator('#lessonpage h1').textContent(),'Mua sắm, hỏi giá và chọn quần áo');
assert.equal(await lesson.locator('#startlesson').textContent(),'Bắt đầu bài học →');
assert.equal(await lesson.locator('.lesson-activities').count(),1);assert.equal(await lesson.locator('.lesson-progress').count(),1);
assert.deepEqual((await world.evaluate(()=>worldInteraction.getState())).position,before.position);
await page.screenshot({path:out+'/'+viewport.width+'-lesson.png'});
for(const word of ['苹果','杯子']){
await lesson.locator('[data-word="'+word+'"]').click();await lesson.locator('#detail[open]').waitFor();
assert.equal(await lesson.locator('#detailbody .summary-name strong').textContent(),word);
const art=lesson.locator('#detailbody .word-art').first();await art.waitFor();assert(await art.evaluate(i=>i.decode().then(()=>i.naturalWidth>0)));
await page.screenshot({path:out+'/'+viewport.width+'-'+(word==='苹果'?'apple':'cup')+'.png'});
await lesson.locator('#continue').click();await lesson.locator('#detail[open]').waitFor({state:'detached'});
}
await lesson.locator('.back-link').click();await inner.locator('#room[open]').waitFor({state:'detached'});
const after=await world.evaluate(()=>worldInteraction.getState());assert.deepEqual(after.position,before.position);assert.deepEqual(after.scroll,before.scroll);assert.equal(after.zoom,before.zoom);assert.equal(after.follow,before.follow);
await world.evaluate(()=>{token++;setActorState('idle');paused=false;clearDestination();cancelFollow();const q=nearest([1280,246]);activeEdge=q.edge;place(q.q);setZoom(1.15,[1310,246]);scrollToWorld([1310,200],view.clientWidth/2,view.clientHeight*.40)});
await inner.locator('[data-board=h10]').click();await inner.locator('#room[open]').waitFor({timeout:10000});await lesson.locator('#mount[aria-busy=false]').waitFor();assert.deepEqual(await world.evaluate(()=>pos),await world.evaluate(()=>stopNodes[12]));
await lesson.locator('.back-link').click();await inner.locator('#room[open]').waitFor({state:'detached'});assert.deepEqual(errors,[]);
await writeFile(out+'/'+viewport.width+'-report.json',JSON.stringify({viewport,quickEntry:true,walkEntry:true,actualUiSnapshot:true,apple:true,cup:true,returnState:true,errors},null,2));await page.close();
}}finally{await browser.close();server.close()}

// Verify the final integrated lesson fixture and raster room.
