import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const root='docs/assets/world/',out='quick-preview';await mkdir(out,{recursive:true});
let scene=await readFile(root+'scene.txt','utf8');
const assets={};for(const n of ['walker',...Array.from({length:8},(_,i)=>'m'+i*300)])assets[n]='data:image/webp;base64,'+(await readFile(root+n+'.webp')).toString('base64');
scene=scene.replace('src="world/walker.webp"','src="'+assets.walker+'"').replace("i.src='world/m'+x+'.webp'","i.src=("+JSON.stringify(assets)+")['m'+x]");
assert(!scene.includes("i.src='world/m'"));
await writeFile(out+'/living-world-quick-preview.html',scene);
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
try{for(const viewport of [{width:390,height:844},{width:1280,height:800}]){
 const page=await browser.newPage({viewport});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('file://'+process.cwd()+'/'+out+'/living-world-quick-preview.html');
 assert.equal(await page.evaluate(async()=>await worldReady),true);
 await page.locator('#quick-open').click();assert(await page.locator('#quick-map').isVisible());
 const before=await page.evaluate(()=>worldInteraction.getState().position);
 for(let i=0;i<5;i++){await page.locator('#quick-groups button').nth(i).click();assert.equal(await page.locator('.quick-marker').count(),4);assert.equal(await page.locator('#quick-entries button').count(),4);await page.screenshot({path:out+'/'+viewport.width+'-group-'+(i+1)+'.png'});}
 await page.locator('#quick-entries button').first().click();assert((await page.locator('#quick-message').textContent()).includes('Chưa kết nối app học'));assert.deepEqual(await page.evaluate(()=>worldInteraction.getState().position),before);
 assert.deepEqual(errors,[]);await page.close()
}}finally{await browser.close()}
