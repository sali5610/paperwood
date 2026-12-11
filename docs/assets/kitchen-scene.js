/* Paperwood Kitchen Scene v0.4. Registered overview, dedicated close-up cameras. */
(function(root){'use strict';
const W=960,H=720, SERVE=[0,240,640,480];
const ZONES={wide:[0,0,W,H],guest:SERVE,prep:[408,135,448,336],heat:[552,135,408,306]};
const LABELS={wide:'Toàn cảnh',guest:'Bàn khách',prep:'Chuẩn bị và gói bánh',heat:'Trạm nấu'};
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),smooth=t=>t*t*(3-2*t);
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
function viewPoint(view,x,y){return [view[0]+x*view[2]/W,view[1]+y*view[3]/H]}
function createCamera(){let view=ZONES.wide.slice();return{get view(){return view.slice()},set(zone){if(!ZONES[zone])throw Error('Unknown camera');view=ZONES[zone].slice()},sample(from,zone,t){const target=ZONES[zone];if(!target)throw Error('Unknown camera');const u=smooth(clamp(t,0,1));view=from.map((v,i)=>v+(target[i]-v)*u);return view.slice()}}}
function element(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}
async function decode(src){if(typeof src!=='string')throw Error('Thiếu raster');const i=new Image();i.src=src;await i.decode();return i}
function alphaBounds(im){const c=canvas(im.width,im.height),g=c.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,c.width,c.height).data;let l=c.width,t=c.height,r=-1,b=-1;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>12){l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x);b=Math.max(b,y)}if(r<l)throw Error('Raster trống');return[l,t,r-l+1,b-t+1]}
function mount(host,onZone,onReady,onError){
 const wrap=element('section','pc-kitchen'),head=element('div','pc-kitchen-head'),label=element('strong','','Nhà bếp'),status=element('span','pc-info','Đang nạp cảnh…'),c=canvas(W,H);c.className='pc-kitchen-canvas';c.setAttribute('aria-label','Toàn cảnh nhà bếp có bàn khách và quầy chuẩn bị, nấu');const controls=element('div','pc-kitchen-controls');const buttons={};for(const id of ['guest','prep','heat']){const b=element('button','',LABELS[id]);b.type='button';b.onclick=()=>onZone(id);controls.append(b);buttons[id]=b}const exportBtn=element('button','','Xuất PNG cảnh');exportBtn.type='button';exportBtn.className='pc-export';exportBtn.disabled=true;exportBtn.onclick=()=>{if(!ready)return;paint();const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='paperwood-kitchen.png';a.click()};head.append(label,status);wrap.append(head,c,controls,exportBtn);host.append(wrap);
 const base=canvas(W,H),g=base.getContext('2d'),ctx=c.getContext('2d'),cam=createCamera();let ready=false,dead=false,raf=0,epoch=0,table=null,active='guest',mode='wide',layers=[],propImages={},sceneImages={},recipe='vegetables',showLabels=true;
 const counter={x:487,y:333,w:458,h:458*275/591};
 function paintBase(){if(!ready)return;g.clearRect(0,0,W,H);g.fillStyle='#e8dfce';g.fillRect(0,0,W,H);g.drawImage(sceneImages.floor,0,437,960,960*sceneImages.floor.height/sceneImages.floor.width);g.drawImage(sceneImages.wall,0,437-960*sceneImages.wall.height/sceneImages.wall.width,960,960*sceneImages.wall.height/sceneImages.wall.width);
   const {x,y,w,h}=counter;for(const p of layers.filter(p=>p.id!=='countertop-front-edge'))g.drawImage(p.im,x,y,w,h);
   function prop(key,cx,baseY,width){const {im,box}=propImages[key],s=width/box[2];g.drawImage(im,cx-(box[0]+box[2]/2)*s,baseY-(box[1]+box[3])*s,im.width*s,im.height*s)}
   // Station landmarks only, not a second editable copy of the active food state.
   prop('bowl',596,348,82);prop(recipe==='bao'?'steamer':'wok',819,348,recipe==='bao'?100:122);
   for(const p of layers.filter(p=>p.id==='countertop-front-edge'))g.drawImage(p.im,x,y,w,h);
 }
 function backdrop(g){if(ready)g.drawImage(base,...SERVE,0,0,640,480);else{g.fillStyle='#e8dfce';g.fillRect(0,0,640,480)}}
 function paint(){if(dead||!ready)return;const v=cam.view;ctx.clearRect(0,0,W,H);ctx.save();ctx.scale(W/v[2],H/v[3]);ctx.translate(-v[0],-v[1]);ctx.drawImage(base,0,0);if(table)ctx.drawImage(table,0,240,640,480);ctx.restore()}
 function refresh(){for(const [id,b] of Object.entries(buttons)){b.disabled=!ready||id!==active;b.setAttribute('aria-pressed',String(id===active));b.classList.toggle('pc-primary',id===active)}status.textContent=ready?(mode==='wide'?(showLabels?'Chọn trạm đang hoạt động · giữ tiến trình':'Gặp khách'):LABELS[mode]):'Đang nạp cảnh…';label.textContent=mode==='wide'?'Nhà bếp':LABELS[mode];controls.hidden=!showLabels||mode!=='wide';exportBtn.hidden=mode!=='wide';exportBtn.disabled=!ready;paint()}
 function stop(){epoch++;cancelAnimationFrame(raf);raf=0}
 function snap(zone){stop();mode=zone;cam.set(zone);refresh()}
 function move(zone,done){stop();if(!ready||dead){done?.();return}const token=epoch,from=cam.view;mode=zone;refresh();if(matchMedia('(prefers-reduced-motion: reduce)').matches){cam.set(zone);paint();done?.();return}const start=performance.now();function tick(now){if(dead||epoch!==token)return;const t=clamp((now-start)/420,0,1);cam.sample(from,zone,t);paint();if(t<1)raf=requestAnimationFrame(tick);else{raf=0;done?.()}}raf=requestAnimationFrame(tick)}
 c.addEventListener('click',e=>{if(mode!=='wide'||!ready||!showLabels)return;const r=c.getBoundingClientRect(),p=viewPoint(cam.view,(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height);const [x,y]=p;const inZone=active==='guest'?x<590&&y>345:active==='prep'?x>=490&&x<710&&y>=210&&y<=490:x>=710&&y>=210&&y<=540;if(inZone)onZone(active)});
 (async()=>{try{const scene=root.PW_FURNITURE_SCENE,props=root.PW_FOOD_MOTION_PROPS,q=(root.PW_FURNITURE_DATA||[]).find(v=>v.id==='counter-001');if(!scene||!props||!q||q.masterSha256!=='693e0c2deb14d36d4ccbbd8cae03a0d698c79d6f9630ce072790ecdc8f090b3f'||q.parts.length!==7)throw Error('Thiếu bộ raster quầy / tường / sàn');
  const [wall,floor,parts,propsLoaded]=await Promise.all([decode(scene.wall?.src),decode(scene['floor-continuation']?.src),Promise.all(q.parts.map(async p=>({id:p.layerId,im:await decode(p.src)}))),Promise.all(['bowl','wok','steamer'].map(async id=>{const im=await decode(props[id].src);return[id,{im,box:alphaBounds(im)}]}))]);if(dead)return;sceneImages={wall,floor};layers=parts;propImages=Object.fromEntries(propsLoaded);ready=true;paintBase();onReady();refresh()}catch(e){if(!dead){status.textContent='Không nạp được cảnh';onError(e)}}})();
 return {wrap,canvas:c,backdrop,paint,move,snap,stop,setTable(value){table=value;paint()},setActive(zone,id){const changed=active!==zone||(id&&recipe!==id);active=zone;if(id&&recipe!==id){recipe=id;paintBase();onReady()}if(changed)refresh()},setInteractive(v){if(showLabels!==v){showLabels=v;refresh()}},get ready(){return ready},get view(){return cam.view},get zone(){return mode},dispose(){dead=true;stop();wrap.remove()}};
}
root.PWKitchenScene={mount,createCamera,viewPoint,ZONES,SERVE};
})(window);
