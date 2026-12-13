import {chromium} from 'playwright';
import {mkdir,writeFile,readFile,stat} from 'node:fs/promises';
import {createServer} from 'node:http';
import {resolve,extname} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve('docs'),out=resolve('world-qa');await mkdir(out,{recursive:true});
const server=createServer(async(req,res)=>{try{let p=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!p.startsWith(root+'/'))throw Error('path');if((await stat(p)).isDirectory())p=resolve(p,'index.html');res.setHeader('Content-Type',({'.html':'text/html','.txt':'text/plain','.webp':'image/webp','.png':'image/png','.json':'application/json','.js':'text/javascript','.css':'text/css'})[extname(p)]||'application/octet-stream');res.end(await readFile(p));}catch{res.statusCode=404;res.end('not found')}});await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
try{
 for(const viewport of [{width:390,height:844},{width:768,height:1024},{width:1280,height:800}]){
  const page=await browser.newPage({viewport,deviceScaleFactor:1});const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port+'/assets/',{waitUntil:'domcontentloaded'});
  await page.locator('#pw-map-open').click();await page.locator('#pw-map iframe').waitFor();
  const frame=page.locator('#pw-map iframe').contentFrame();
  await frame.locator('#person').waitFor();await frame.locator('nav button').last().waitFor();
  const inner=page.frames().find(f=>f!==page.mainFrame()&&f.url()==='about:srcdoc');assert(inner);
  assert.equal(await inner.evaluate(async()=>await window.worldReady),true,'actual image decode/occlusion registration');
  const actual=await inner.evaluate(async()=>{
   const rr=worldReview.drawRecords;let pairs=0;for(const a of stopNodes)for(const b of stopNodes){if(a===b)continue;const p=plan(nearest(a),nearest(b));if(!p.length||p.at(-1).p.join()!==b.join())throw Error('route disconnected');pairs++}
   const tiles=[];for(let x=0;x<W;x+=300){
    const c=await exportSceneTile(x),e=document.createElement('canvas');e.width=c.width;e.height=c.height;const g=e.getContext('2d');g.scale(6,6);g.translate(-x,0);
    for(const r of rr.filter(r=>r.kind!=='occluder').sort((a,b)=>a.z-b.z)){if(r.x+r.w>x&&r.x<x+c.width/6)g.drawImage(r.el,r.x,r.y,r.w,r.h)}
    const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data,b=g.getImageData(0,0,e.width,e.height).data;let changed=0,max=0;for(let i=0;i<a.length;i+=4){let m=Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]),Math.abs(a[i+3]-b[i+3]));if(m>2)changed++;max=Math.max(max,m)}tiles.push({x,changed,max});
   }
   return {pairs,tiles,records:rr.length,actor:[person.naturalWidth,person.naturalHeight],nodes:nodes.length};
  });
  await inner.evaluate(()=>{cancelFollow();setZoom(1,pos)});
  const pts=[[66,258],[589,233],[770,188],[1310,246],[1558,131],[1602.4,145],[1637.6,165.4],[1655.2,181],[1652,190],[1809,212],[2057,200]];
  for(const p of pts){await inner.evaluate(p=>{token++;activeEdge=null;place(p);view.scrollLeft=p[0]*strip.offsetWidth/W-view.clientWidth/2},p);await page.screenshot({path:out+'/'+viewport.width+'-'+p[0]+'.png'});}
  await inner.evaluate(()=>{token++;activeEdge=null;place([1602.4,145]);walk(nearest([1637.6,165.4]))});
  await inner.waitForFunction(()=>pos[0]>1608,{},{timeout:5000});
  await inner.evaluate(()=>walk(nearest([1558,131])));
  await inner.waitForFunction(()=>Math.hypot(pos[0]-1558,pos[1]-131)<.05,{},{timeout:5000});
  await page.screenshot({path:out+'/'+viewport.width+'-reverse.png'});
  // Interaction regression at game scale using actual iframe.
  const result=await inner.evaluate(()=>{token++;walking=false;activeEdge=null;place([1310,246]);cancelFollow();setZoom(1.15,pos);scrollToWorld(pos);return worldInteraction.getState()});
  const ib=await page.locator('#pw-map iframe').boundingBox();const before=await inner.evaluate(()=>worldInteraction.getState());
  const sx=ib.x+viewport.width*.46,sy=ib.y+viewport.height*.46;
  await page.mouse.move(sx,sy);await page.mouse.down();await page.mouse.move(sx-65,sy-30,{steps:6});await page.mouse.up();
  const after=await inner.evaluate(()=>worldInteraction.getState());assert(!after.follow);assert.deepEqual(after.position,before.position);assert(after.scroll[0]>before.scroll[0]+40);
  // Two touch pointers in the actual DOM exercise the shared pinch state machine.
  const pinch=await inner.evaluate(()=>{
    const b=view.getBoundingClientRect(),cx=b.left+b.width*.45,cy=b.top+b.height*.45;
    // Synthetic pointer capture is unavailable without OS input; use actual browser CDP below for touch.
    return {cx,cy,state:worldInteraction.getState(),anchor:screenWorld(cx,cy)};
  });
  const session=await page.context().newCDPSession(page);
  const touch=(x,y,id)=>({x:ib.x+x,y:ib.y+y,id});
  await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[touch(pinch.cx-40,pinch.cy,1),touch(pinch.cx+40,pinch.cy,2)]});
  await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[touch(pinch.cx-60,pinch.cy,1),touch(pinch.cx+60,pinch.cy,2)]});
  await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  const pstate=await inner.evaluate(({cx,cy})=>({state:worldInteraction.getState(),anchor:screenWorld(cx,cy)}),pinch);
  assert(pstate.state.zoom>pinch.state.zoom+.2,'pinch did not zoom');assert.deepEqual(pstate.state.position,pinch.state.position);
  assert(Math.hypot(...pstate.anchor.map((v,i)=>v-pinch.anchor[i]))<2,'pinch anchor drift');
  await inner.locator('button[aria-label="Phóng to"]').click();await inner.locator('button[aria-label="Đặt lại góc nhìn"]').click();
  assert(Math.abs((await inner.evaluate(()=>worldInteraction.getState())).zoom-1.15)<.01);
  await inner.evaluate(()=>{token++;walking=false;activeEdge=null;place([1310,246]);cancelFollow();scrollToWorld(pos);});
  // Tap a visible road position and confirm camera follows actual movement.
  const click=await inner.evaluate(()=>{const p=[1280,246],b=strip.getBoundingClientRect(),x=b.left+p[0]*b.width/W,y=b.top+p[1]*b.height/H;return {x,y,hit:document.elementFromPoint(x,y)?.id}});
  assert(['strip','view'].includes(click.hit),'road tap intercepted: '+JSON.stringify(click));await page.mouse.click(ib.x+click.x,ib.y+click.y);
  await inner.waitForFunction(()=>worldInteraction.getState().walking,{},{timeout:5000});
  await inner.waitForFunction(()=>Math.abs(pos[0]-1280)<1,{},{timeout:5000});
  await inner.waitForFunction(()=>!worldInteraction.getState().walking,{},{timeout:5000});
  assert((await inner.evaluate(()=>worldInteraction.getState())).follow);
  await page.screenshot({path:out+'/'+viewport.width+'-interaction.png'});
  // All labels are stable world coordinates, no screen-edge clamping or fake progress.
  assert.equal(await inner.locator('.world-board').count(),20);
  const layout=await inner.evaluate(()=>{
    cancelFollow();setZoom(1,[1310,200]);scrollToWorld([1310,200]);const b=strip.querySelector('[data-board="h10"]'),r=b.getBoundingClientRect(),compact=getComputedStyle(b.querySelector('.board-name')).display;
    const anchor=[r.x+r.width/2,r.bottom];const p=screenWorld(...anchor);
    setZoom(1.85,[1310,200]);scrollToWorld([1310,200]);const q=b.getBoundingClientRect(),large=getComputedStyle(b.querySelector('.board-name')).display;
    const at=screenWorld(q.x+q.width/2,q.bottom);
    setZoom(1.15,[1310,200]);scrollToWorld([1310,200]);
    return {compact,large,p,at};
  });assert.equal(layout.compact,'none');assert.equal(layout.large,'block');assert(Math.hypot(layout.at[0]-1310,layout.at[1]-145)<.8);assert(Math.hypot(layout.p[0]-1310,layout.p[1]-145)<.8);
  const marker=inner.locator('[data-board="h10"]');await marker.click();
  await inner.waitForFunction(()=>worldInteraction.getState().selectedBoard==='h10',{},{timeout:5000});
  await inner.waitForFunction(()=>document.querySelector('#destination-status').textContent==='Đã đến nơi',{},{timeout:5000});
  assert.equal(await inner.locator('#destination-title').textContent(),'Chợ trái cây');
  await page.screenshot({path:out+'/'+viewport.width+'-lesson-board.png'});
  // Walk from the actual arrived stop, reverse, pause mid-edge, and resume.
  await inner.evaluate(()=>{clearDestination();startFollow();walk(nearest([1360,246]))});
  await inner.waitForFunction(()=>pos[0]>1315&&worldInteraction.getState().facing===1,{},{timeout:5000});
  await inner.locator('button[aria-label="Dừng di chuyển"]').click();
  const stopped=await inner.evaluate(()=>worldInteraction.getState());assert.equal(stopped.actorState,'paused');assert(stopped.paused);
  await page.waitForTimeout(250);assert.deepEqual((await inner.evaluate(()=>worldInteraction.getState())).position,stopped.position);
  await inner.locator('button[aria-label="Đi tiếp"]').click();
  await inner.waitForFunction(()=>Math.abs(pos[0]-1360)<.05&&!walking,{},{timeout:5000});
  assert.equal((await inner.evaluate(()=>worldInteraction.getState())).actorState,'idle');
  await inner.evaluate(()=>{startFollow();walk(nearest([1310,246]))});
  await inner.waitForFunction(()=>pos[0]<1355&&worldInteraction.getState().facing===-1,{},{timeout:5000});
  await page.screenshot({path:out+'/'+viewport.width+'-facing-left.png'});
  await inner.waitForFunction(()=>Math.abs(pos[0]-1310)<.05&&!walking,{},{timeout:5000});
  await inner.evaluate(()=>visitBoard('h10'));
  await inner.waitForFunction(()=>document.querySelector('#destination-status').textContent==='Đã đến nơi');
  actual.walker={left:true,right:true,pause:true,resume:true,realWalkCycle:false};
  await inner.locator('#destination .close').click();assert.equal(await inner.locator('#destination').isVisible(),false);
  // Inspect every fixed roof anchor at min, default and max zoom; record any label overlaps.
  const coverage=await inner.evaluate(()=>{
    cancelFollow();const report=[];
    for(const z of [1,1.15,1.85]){
      setZoom(z,[1100,170]);const entries=boards.map(b=>{const el=strip.querySelector('[data-board="'+b.id+'"]'),r=el.getBoundingClientRect(),p=screenWorld(r.x+r.width/2,r.bottom);return {id:b.id,err:Math.hypot(p[0]-b.anchor[0],p[1]-b.anchor[1]),x:r.x,y:r.y,w:r.width,h:r.height,compact:getComputedStyle(el.querySelector('.board-name')).display==='none'}});
      const overlaps=[];for(let i=0;i<entries.length;i++)for(let j=i+1;j<entries.length;j++){const a=entries[i],b=entries[j],w=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),h=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);if(w>1&&h>1)overlaps.push({a:a.id,b:b.id,area:w*h})}
      report.push({zoom:z,entries,overlaps});
    }return report;
  });
  for(const c of coverage){assert.equal(c.entries.length,20);assert(c.entries.every(e=>e.err<.8&&e.compact===(c.zoom<=1.05)),'anchor/state regression')}
  const allBoards=await inner.evaluate(()=>boards.map(b=>({id:b.id,title:b.title,anchor:b.anchor})));
  const arrivals=[];
  for(const [i,b] of allBoards.entries()){
    const z=[1,1.15,1.85][i%3];
    await inner.evaluate(({id,z})=>{token++;setActorState('idle');paused=false;clearDestination();cancelFollow();const b=boards.find(b=>b.id===id),p=stopNodes[b.stopIndex],edge=edges.find(e=>e.some(q=>key(q)===key(p)));if(!edge)throw Error('Missing support edge '+id);const q=edge.find(q=>key(q)!==key(p));const t=Math.min(.85,9/distance(p,q));place(p.map((v,i)=>v+(q[i]-v)*t));activeEdge=edge;setZoom(z,b.anchor);scrollToWorld(b.anchor,view.clientWidth*.5,view.clientHeight*.40);},{id:b.id,z});
    try{
      await inner.locator('[data-board="'+b.id+'"]').click({timeout:4000});
      await inner.waitForFunction(id=>worldInteraction.getState().selectedBoard===id&&document.querySelector('#destination-status').textContent==='Đã đến nơi'&&!walking,b.id,{timeout:5000});
      assert.equal(await inner.locator('#destination-title').textContent(),b.title);
      const p=await inner.evaluate(()=>({pos:pos.slice(),goal:stopNodes[boards.find(b=>b.id===selectedBoard).stopIndex]}));assert(Math.hypot(p.pos[0]-p.goal[0],p.pos[1]-p.goal[1])<.1);
      arrivals.push({id:b.id,zoom:z,ok:true});await inner.evaluate(()=>{cancelFollow();const b=boards.find(b=>b.id===selectedBoard);scrollToWorld([b.anchor[0],(b.anchor[1]+pos[1])/2],view.clientWidth/2,view.clientHeight*.45)});
    }catch(e){arrivals.push({id:b.id,zoom:z,ok:false,error:String(e).slice(0,900)})}
    if(viewport.width===390||!arrivals.at(-1).ok)await page.screenshot({path:out+'/'+viewport.width+'-board-'+b.id+'.png'});
  }
  actual.boards={count:20,layout,arrival:true,coverage,arrivals};
  actual.interaction={drag:true,pinch:true,anchorError:Math.hypot(...pstate.anchor.map((v,i)=>v-pinch.anchor[i])),tapFollow:true};
  await page.locator('#pw-map-close').click();await page.locator('#pw-map iframe').waitFor({state:'detached'});
  await writeFile(out+'/'+viewport.width+'-report.json',JSON.stringify({viewport,...actual,errors},null,2));
  assert(actual.boards.arrivals.every(a=>a.ok),'Board arrival failures '+JSON.stringify(actual.boards.arrivals.filter(a=>!a.ok)));assert.equal(actual.pairs,380);assert(actual.records>=28);assert(actual.actor.every(x=>x>0));assert(actual.tiles.every(t=>t.changed===0),'neutral export changed the base+patch raster: '+JSON.stringify(actual.tiles));await page.close();
 }
}finally{await browser.close();server.close()}
