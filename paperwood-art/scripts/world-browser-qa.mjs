import {chromium} from 'playwright';
import {mkdir,writeFile,readFile,stat} from 'node:fs/promises';
import {createServer} from 'node:http';
import {resolve,extname} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve('docs'),out=resolve('world-qa');await mkdir(out,{recursive:true});
const server=createServer(async(req,res)=>{try{let p=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!p.startsWith(root+'/'))throw Error('path');if((await stat(p)).isDirectory())p=resolve(p,'index.html');res.setHeader('Content-Type',({'.html':'text/html','.txt':'text/plain','.webp':'image/webp','.png':'image/png','.json':'application/json','.js':'text/javascript','.css':'text/css'})[extname(p)]||'application/octet-stream');res.end(await readFile(p));}catch{res.statusCode=404;res.end('not found')}});await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
try{
 for(const viewport of [{width:390,height:844},{width:1280,height:800}]){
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
  const pts=await inner.evaluate(()=>[...stopNodes,[589,233],[770,188],[1602.4,145],[1637.6,165.4],[1655.2,181],[1809,212],[2057,200]]);
  for(const p of pts){await inner.evaluate(p=>{token++;activeEdge=null;place(p);view.scrollLeft=p[0]*strip.offsetWidth/W-view.clientWidth/2},p);await page.screenshot({path:out+'/'+viewport.width+'-'+p[0]+'-'+p[1]+'.png'});}
  await inner.evaluate(()=>{token++;activeEdge=null;place([1602.4,145]);walk(nearest([1637.6,165.4]))});
  await inner.waitForFunction(()=>pos[0]>1608,{},{timeout:5000});
  await inner.evaluate(()=>walk(nearest([1558,131])));
  await inner.waitForFunction(()=>Math.hypot(pos[0]-1558,pos[1]-131)<.05,{},{timeout:5000});
  await inner.evaluate(()=>{view.scrollLeft=pos[0]*strip.offsetWidth/W-view.clientWidth/2});
  await page.screenshot({path:out+'/'+viewport.width+'-reverse.png'});
  // Exercise the actual walk() and frame loop at the original rate, both ways through every road.
  // These are traversal checks, not assertions of visual foot contact or full hidden geometry.
  const motion=await inner.evaluate(async()=>{
    const result=[];const sample=async(a,b)=>{
      token++;activeEdge=null;place(a);
      const target=nearest(b), route=plan(nearest(a),target);
      const expected=[a,...route.map(q=>q.p)];const pathLength=expected.slice(1).reduce((v,p,i)=>v+distance(expected[i],p),0);
      let samples=0,maxOff=0,previous=a.slice(),maxStep=0;const t0=performance.now();walk(target);
      await new Promise((resolve,reject)=>{function tick(t){const current=pos.slice();maxOff=Math.max(maxOff,nearest(current).d);maxStep=Math.max(maxStep,distance(previous,current));previous=current;samples++;if(distance(current,target.q)<.04){resolve();return}if(t-t0>Math.max(5000,pathLength*40+4000)){reject(Error('walk timeout '+a+' -> '+b));return}requestAnimationFrame(tick)}requestAnimationFrame(tick)});
      if(maxOff>.04||maxStep>3.5)throw Error('contact interpolation jump '+JSON.stringify({a,b,maxOff,maxStep}));return {a,b,samples,maxOff,maxStep};
    };
    for(const r of roads){result.push(await sample(r[0],r.at(-1)));result.push(await sample(r.at(-1),r[0]))}
    return result;
  });
  assert.equal(motion.length,14);
  await page.locator('#pw-map-close').click();await page.locator('#pw-map iframe').waitFor({state:'detached'});
  await writeFile(out+'/'+viewport.width+'-report.json',JSON.stringify({viewport,...actual,motion,errors},null,2));
  assert.equal(actual.pairs,380);assert(actual.records>=66);assert(actual.actor.every(x=>x>0));assert(actual.tiles.every(t=>t.changed===0),'neutral export changed the base+patch raster: '+JSON.stringify(actual.tiles));await page.close();
 }
}finally{await browser.close();server.close()}
