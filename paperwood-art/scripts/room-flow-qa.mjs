import {chromium} from 'playwright';
import {mkdir,writeFile,readFile,stat} from 'node:fs/promises';
import {createServer} from 'node:http';
import {resolve,extname} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve('docs'),out=resolve('room-qa');await mkdir(out,{recursive:true});
const server=createServer(async(req,res)=>{try{let p=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!p.startsWith(root+'/'))throw Error('path');if((await stat(p)).isDirectory())p=resolve(p,'index.html');res.setHeader('Content-Type',({'.html':'text/html','.txt':'text/plain','.webp':'image/webp','.png':'image/png','.json':'application/json','.js':'text/javascript','.css':'text/css'})[extname(p)]||'application/octet-stream');res.end(await readFile(p));}catch{res.statusCode=404;res.end('not found')}});await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
try{for(const viewport of [{width:390,height:844},{width:1280,height:800}]){
 const page=await browser.newPage({viewport});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port+'/assets/',{waitUntil:'domcontentloaded'});
 await page.locator('#pw-map-open').click();const iframe=page.locator('#pw-map iframe');await iframe.waitFor();
 const inner=page.frames().find(f=>f!==page.mainFrame()&&f.url()==='about:srcdoc');assert(inner);
 await inner.locator('#quick-open').waitFor();assert.equal(await inner.evaluate(async()=>await worldReady),true);
 assert.equal(await inner.locator('#destination').count(),0);assert.equal(await inner.locator('#destination-enter').count(),0);
 await inner.evaluate(()=>{cancelFollow();setZoom(1.15,[91,174]);scrollToWorld([91,174])});const before=await inner.evaluate(()=>worldInteraction.getState());
 await inner.locator('#quick-open').click();await inner.locator('#quick-region [data-entry=h2]').click();
 await inner.locator('#room[open]').waitFor();assert.equal(await inner.locator('#room-name').textContent(),'Hiên giao lưu');
 assert.deepEqual((await inner.evaluate(()=>worldInteraction.getState())).position,before.position);
 await inner.locator('#room-canvas').waitFor({state:'visible',timeout:15000});
 await page.screenshot({path:out+'/'+viewport.width+'-room.png'});
 assert(await inner.locator('#room-activities [data-sample="1"]').isDisabled());assert(await inner.locator('#room-activities [data-sample="2"]').isDisabled());
 await inner.locator('#room-activities [data-sample="0"]').click();
 const click=async text=>inner.locator('#sample-tiles').getByRole('button',{name:text,exact:true}).click();
 await click('口');await click('mái nhà');assert((await inner.locator('#sample-feedback').textContent()).includes('Chưa đúng'));
 for(const [a,b] of [['口','miệng'],['宀','mái nhà'],['夕','chiều tối'],['子','con']]){await click(a);await click(b)}
 await page.screenshot({path:out+'/'+viewport.width+'-game1.png'});
 await inner.locator('#sample-next').click();await click('口');assert((await inner.locator('#sample-feedback').textContent()).includes('Chưa đúng'));await click('夕');await click('口');
 await page.screenshot({path:out+'/'+viewport.width+'-game2.png'});
 await inner.locator('#sample-next').click();await click('宀');await click('子');await inner.locator('#sample-next').click();
 await click('字');assert((await inner.locator('#sample-feedback').textContent()).includes('Chưa đúng'));await click('名');await click('字');
 assert((await inner.locator('#sample-feedback').textContent()).includes('名字'));await page.screenshot({path:out+'/'+viewport.width+'-game3.png'});
 await inner.locator('#sample-next').click();await inner.locator('#room-back').click();await inner.locator('#room[open]').waitFor({state:'detached'});
 const after=await inner.evaluate(()=>worldInteraction.getState());assert.deepEqual(after.position,before.position);assert.deepEqual(after.scroll,before.scroll);assert.equal(after.zoom,before.zoom);assert.equal(after.follow,before.follow);
 // Exercise actual road motion into h2 without destination card. Start on the adjacent edge.
 await inner.evaluate(()=>{token++;setActorState('idle');paused=false;clearDestination();cancelFollow();const q=nearest([66,174]);activeEdge=q.edge;place(q.q);scrollToWorld([91,150],view.clientWidth/2,view.clientHeight*.4)});
 await inner.locator('[data-board=h2]').click();await inner.locator('#room[open]').waitFor({timeout:10000});
 assert.equal(await inner.locator('#room-name').textContent(),'Hiên giao lưu');assert.deepEqual(await inner.evaluate(()=>pos),await inner.evaluate(()=>stopNodes[1]));await inner.locator('#room-back').click();await inner.locator('#room[open]').waitFor({state:'detached'});
 // Every quick destination opens a room, including gates, without walking.
 let count=0;for(let i=0;i<5;i++){for(let j=0;j<4;j++){await inner.locator('#quick-open').click();await inner.locator('#quick-groups button').nth(i).click();const row=inner.locator('#quick-entries button').nth(j),id=await row.getAttribute('data-entry');await row.click();await inner.locator('#room[open]').waitFor();assert.equal(await inner.evaluate(()=>worldInteraction.getState().room),id);await inner.locator('#room-back').click();await inner.locator('#room[open]').waitFor({state:'detached'});count++}}
 assert.equal(count,20);assert.deepEqual(errors,[]);await writeFile(out+'/'+viewport.width+'-report.json',JSON.stringify({viewport,quickRooms:count,walkArrival:true,roomArt:true,roomReturn:true,sampleStages:3,invalidAnswersRejected:true,errors},null,2));await page.close();
}}finally{await browser.close();server.close()}
