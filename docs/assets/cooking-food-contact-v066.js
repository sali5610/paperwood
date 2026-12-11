(()=>{
'use strict';
const D=window.PW_FOOD_01_DATA,A=window.PW_FOOD_MOTION_PROPS;if(!D||!A)return;
const G=window.PW_COOKING_GAP_MOTION||Object.fromEntries((window.PW_COOKING_GAP_V1||[]).map(a=>[a.id.replace('cooking-gap-',''),a.parts[0]]));
const P={...D,...A,...G},W=520,H=340;
const rigKeys=['rolling-pin','hand-left-grip','hand-right-grip','bao-filled-wrapper','bao-rim-raised','bao-partial-pleat','bao-near-closed','bao-sealed'];
if(rigKeys.some(k=>!G[k]))throw Error('Thiếu asset Cooking Gap V1');
const cfgs={filling:{name:'Trộn nhân',steps:['Nguyên liệu','Cho vào tô','Trộn đều','Nhân hoàn thành'],initial:3},dough:{name:'Nhào và cán bột',steps:['Bột mì','Bột đã nhào','Nhào bột','Cán vỏ'],initial:1},jiaozi:{name:'Gói và luộc sủi cảo',steps:['Vỏ bánh','Đưa nhân vào','Đặt nhân','Gấp kín','Thả vào nước','Luộc chín','Gắp ra'],initial:3},bao:{name:'Gói và hấp bánh bao',steps:['Vỏ bánh','Đưa nhân vào','Đặt nhân','Gấp kín','Đặt vào xửng','Đậy nắp','Hấp chín','Mở nắp','Lấy bánh ra'],initial:3}};
const label={pork:'Thịt băm',cabbage:'Cải thảo',mix:'Nhân trộn',bowl:'Tô · phía sau',bowlFront:'Tô · vành trước',spatula:'Xẻng gỗ',dough:'Bột / vỏ',wrapper:'Vỏ / bánh',front:'Mép vỏ che nhân',filling:'Nhân bánh',wok:'Chảo · phía sau',wokFront:'Chảo · vành trước',water:'Mặt nước (hiệu ứng)',ripple:'Gợn nước (hiệu ứng)',food:'Bánh',steamer:'Xửng · phía sau',steamerFront:'Xửng · vành trước',lid:'Nắp xửng',steam:'Hơi nước'};
const clamp=(x,l=0,h=1)=>Math.max(l,Math.min(h,x)),mix=(a,b,u)=>a+(b-a)*u,ease=u=>{u=clamp(u);return u*u*(3-2*u)},part=(u,l,h)=>ease((u-l)/(h-l));
const S=(id,k,x,y,w,h,opt={})=>({type:'sprite',id,k,x,y,w,h:h??w*P[k].nativeH/P[k].nativeW,...opt});
const F=(id,k,x,y,w,h,opt={})=>({...S(id,k,x,y,w,h,opt),type:'front'});
const E=(id,type,props)=>({id,type,...props});
const size=(k,w)=>w*P[k].nativeH/P[k].nativeW;
/* Cooking-specific registered state renderer. No topology morph, no translucent cookware. */
function vessel(id,k,x,y,w){return [S(id,k,x,y,w),F(id+'Front',k,x,y,w)]}
function arc(u,x0,y0,x1,y1,lift){const high=Math.min(y0,y1)-lift;if(u<.30)return [x0,mix(y0,high,ease(u/.30))];if(u<.70)return [mix(x0,x1,ease((u-.30)/.40)),high];return [x1,mix(high,y1,ease((u-.70)/.30))]}
function transport(row,u){return {...row,airborne:u>=.30&&u<=.70}}
function ordered(rows){return [...rows.filter(r=>!r.airborne&&r.id!=='lid'),...rows.filter(r=>r.airborne&&r.id!=='lid'),...rows.filter(r=>r.id==='lid')]}

const BASE=302;
function filling(t,opts={}){
 const [b,f]=vessel('bowl','bowl',260,BASE,250),[lb,lf]=vessel('leftBowl','bowl',65,BASE,112),[rb,rf]=vessel('rightBowl','bowl',455,BASE,112);
 const r=[lb,rb,b], w=79, y0=263, y1=218;const tip=opts.stirTip||[310,188],tool=S('spatula','spatula',...tip,112,undefined,{anchor:[.20,.78]});
 // The same complete portion travels from a source bowl into the mixing bowl. Source vessels remain visible.
 if(t<1){const u=part(t,0,.5),v=part(t,.5,1),a=arc(u,65,y0,223,y1,95),d=arc(v,455,y0,297,y1,95);r.push(transport(S('pork','pork-minced',...a,w),u),transport(S('cabbage','napa-chopped',...d,w),v));}
 else if(t<3){const dx=opts.stirTip?clamp((tip[0]-260)*.24,-16,16):0,dy=opts.stirTip?clamp((tip[1]-188)*.17,-5,5):0;r.push(S('pork','pork-minced',223+dx,y1+dy,w),S('cabbage','napa-chopped',297+dx*.7,y1+dy,w));}
 else r.push(S('mix','filling',260,y1,132));
 // A complete approved rigid spatula. It rests against the bowl until directly dragged.
 // Its blade is constrained to the interior opening and behind the foreground rim.
 return ordered([...r,tool,lf,rf,f]);
}
function dough(t,variant,opts={}){
 const wrapper=variant==='bao'?'bao-wrapper':'jiaozi-wrapper';
 if(t>=3&&!opts.roll)return [S('dough',wrapper,260,BASE,244,124)];
 if(t<1)return [S('dough','flour',260,BASE,194)];
 // One complete dough sprite, fixed bottom contact. Pressing spreads the footprint.
 const u=ease(t-2),strain=t<2?.075*Math.sin(2*Math.PI*(t-1))**2:0;
 const width=mix(194,244,u)*(1+strain),height=mix(size('dough',194),124,u)/(1+strain);
 const rows=[t>=3?S('dough',wrapper,260,BASE,244,124):S('dough','dough',260,BASE,width,height)];
 if(opts.roll){const pinY=clamp(opts.rollY??(190+75*Math.sin(Math.PI*clamp(t-2))),174,278),pinW=322,grip=pinW*.432;
 // Complete rigid pin; bottom edge touches the registered dough footprint. Two complete grip silhouettes; no articulated fingers claimed.
 rows.push(S('rollingPin','rolling-pin',260,pinY,pinW,undefined,{anchor:[.5,.5]}));
 rows.push(S('leftGrip','hand-left-grip',260-grip,pinY,88,undefined,{anchor:[.82,.55]}),S('rightGrip','hand-right-grip',260+grip,pinY,88,undefined,{anchor:[.18,.55]}));}
 return rows;
}
// Complete original wrapper partitioned at its center, with a fixed hinge.
// This is a flat paper-fold projection, not a volumetric dough or pleat simulation.
function foldRows(wrapper,filling,u){
 const [x,y,w,h]=bounds(wrapper),hinge=y+Math.floor(P[wrapper.k].h/2)/P[wrapper.k].h*h;
 const near=Math.max(h-(hinge-y),.01),project=Math.cos(Math.PI*clamp(u));
 const flapH=Math.max(1,Math.abs(project)*near),flapY=project>=0?hinge:hinge-flapH;
 const far={...wrapper,id:'wrapper',type:'wrapperFar',anchor:[0,0],x,y,w,h:hinge-y};
 const flap={...wrapper,id:'foldFlap',type:'wrapperNear',anchor:[0,0],x,y:flapY,w,h:flapH,flipped:project<0};
 // Front flap is always the nearer surface; filling becomes occluded by the real alpha mask.
 return u<=.00001?[far,flap,filling]:[far,filling,flap];
}
function prep(t,kind,opts={}){const wrap=kind==='bao'?'bao-wrapper':'jiaozi-wrapper',raw=kind==='bao'?'bao-raw':'jiaozi-raw';const [b,f]=vessel('sourceBowl','bowl',429,BASE,144),wrapper=S('wrapper',wrap,205,BASE,244,124),rw=kind==='bao'?222:252;
 if(kind==='bao'&&opts.gather&&t>2){
 // Whole authored states with filling baked once. Common bottom registration, width decreases as the rim closes; no duplicate filling layer.
 const u=clamp(t-2),i=Math.min(4,Math.floor(u*5)),k=['bao-filled-wrapper','bao-rim-raised','bao-partial-pleat','bao-near-closed','bao-sealed'][i];
 const w=[232,208,185,160,146][i],h=[126,139,141,134,128][i];
 return [b,f,S('wrapper',k,205,BASE,w,h,{anchor:[.5,.98]})];
 }
 if(t>=3)return [b,f,S('wrapper',raw,205,kind==='bao'?BASE:244,kind==='bao'?146:188)];
 const source=[429,252],dest=[205,kind==='jiaozi'?235:251],u=ease(t-1),p=t<=1?source:t>=2?dest:arc(u,...source,...dest,70);const row=S('filling','filling',...p,kind==='jiaozi'?66:78);if(opts.dragCenter){const box=bounds(row);row.x=opts.dragCenter[0]+row.x-box[0]-box[2]/2;row.y=opts.dragCenter[1]+row.y-box[1]-box[3]/2;}
 // Source rim only covers the portion while it is still inside the source bowl. No duplicated layer.
 if(kind==='jiaozi'&&t>=2){const folding=clamp(t-2);return [b,f,...foldRows(wrapper,row,folding)]}
 return ordered([b,wrapper,transport(row,opts.dragCenter?.length?0.5:t>1&&t<2?u:0),f]);
}
function jiaozi(t,opts={}){if(!opts.heat)return prep(Math.min(3,t),'jiaozi',opts);const raw='jiaozi-raw',cooked='jiaozi-boiled',x=355,y=BASE,w=306,[b,f]=vessel('wok','wok',x,y,w),water=E('water','water',{x,y,w,h:b.h}),rip=E('ripple','ripple',{x,y,w,h:b.h,phase:t}),start=[91,246],land=[355,259], [sb,sf]=vessel('sourceBowl','bowl',91,BASE,148);let food;
 if(t<4){const u=ease(t-3);food=transport(S('food',raw,...arc(u,...start,...land,89),112),u)}
 else if(t<5){food=S('food',raw,...land,112)}
 else{const u=ease(t-5);food=transport(S('food',cooked,...arc(u,...land,...start,89),112),u)}
 return ordered([sb,b,water,rip,food,sf,f]);
}
function bao(t,opts={}){if(!opts.heat)return prep(Math.min(3,t),'bao',opts);const raw='bao-raw',cooked='bao-steamed',x=411,y=BASE,w=206,[b,f]=vessel('steamer','steamer',x,y,w),[sb,sf]=vessel('sourceBowl','bowl',254,BASE,98),start=[254,264],land=[411,264],lidRest=[102,BASE],lidSeat=[411,264],lw=204;let food,lid;
 if(t<4){food=transport(S('food',raw,...arc(ease(t-3),...start,...land,78),76),ease(t-3));lid=lidRest}
 else if(t<5){food=S('food',raw,...land,76);const u=ease(t-4);lid=u<.3?[102,mix(BASE,135,u/.3)]:u<.7?[mix(102,411,(u-.3)/.4),135]:[411,mix(135,264,(u-.7)/.3)]}
 else if(t<6){food=S('food',raw,...land,76);lid=lidSeat}
 else if(t<7){food=S('food',cooked,...land,76);const u=ease(t-6);lid=u<.3?[411,mix(264,135,u/.3)]:u<.7?[mix(411,102,(u-.3)/.4),135]:[102,mix(135,BASE,(u-.7)/.3)]}
 else{food=transport(S('food',cooked,...arc(ease(t-7),...land,...start,78),76),ease(t-7));lid=lidRest}
 return ordered([sb,b,food,sf,f,S('lid','lid',...lid,lw)]);
}
function plan(key,t,variant='jiaozi',opts={}){t=clamp(t,0,key==='bao'?8:cfgs[key].steps.length-1);if(opts.serving)return vessel('bowl','bowl',260,284,314);return key==='filling'?filling(t,opts):key==='dough'?dough(t,variant,opts):key==='jiaozi'?jiaozi(t,opts):bao(t,opts)}
const imgs={},frontCache={},backCache={},wrapperCache={};let loading;
function init(){return loading??=Promise.all(Object.entries(P).map(([k,p])=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>{imgs[k]=im;ok()};im.onerror=()=>no(Error(k));im.src=p.src})));}
function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
const rims={wok:[[.105,.39],[.14,.58,.30,.65,.50,.65],[.70,.65,.86,.58,.895,.39]],steamer:[[.035,.24],[.06,.37,.27,.47,.50,.47],[.73,.47,.94,.37,.965,.24]],bowl:[[.035,.21],[.08,.32,.28,.39,.50,.39],[.72,.39,.92,.32,.965,.21]]};
function frontImage(k){if(frontCache[k])return frontCache[k];const im=imgs[k],c=canvas(im.width,im.height),z=c.getContext('2d'),bck=canvas(im.width,im.height),bz=bck.getContext('2d'),mask=canvas(im.width,im.height),mz=mask.getContext('2d'),[a,b,d]=rims[k];mz.save();mz.scale(c.width,c.height);mz.beginPath();mz.moveTo(0,a[1]);mz.lineTo(...a);mz.bezierCurveTo(...b);mz.bezierCurveTo(...d);mz.lineTo(1,d[5]);mz.lineTo(1,1);mz.lineTo(0,1);mz.closePath();mz.fill();mz.restore();z.drawImage(im,0,0);let f=z.getImageData(0,0,c.width,c.height),g=z.getImageData(0,0,c.width,c.height),m=mz.getImageData(0,0,c.width,c.height).data;for(let i=3;i<f.data.length;i+=4){if(m[i]>=128)g.data[i]=0;else f.data[i]=0}z.putImageData(f,0,0);bz.putImageData(g,0,0);backCache[k]=bck;return frontCache[k]=c}
function backImage(k){frontImage(k);return backCache[k]}
function wrapperParts(k){if(wrapperCache[k])return wrapperCache[k];const im=imgs[k],split=Math.floor(im.height/2);const far=canvas(im.width,split),near=canvas(im.width,im.height-split);far.getContext('2d').drawImage(im,0,0,im.width,split,0,0,im.width,split);near.getContext('2d').drawImage(im,0,split,im.width,im.height-split,0,0,im.width,im.height-split);return wrapperCache[k]={far,near};}
function rowImage(r){if(r.type==='wrapperFar')return wrapperParts(r.k).far;if(r.type==='wrapperNear')return wrapperParts(r.k).near;return r.type==='front'?frontImage(r.k):rims[r.k]?backImage(r.k):imgs[r.k];}

function bounds(r){let a=r.anchor??(r.type==='morph'||r.type==='flap'?[mix(D[r.a].pivot[0],D[r.b].pivot[0],r.u),mix(D[r.a].pivot[1],D[r.b].pivot[1],r.u)]:r.type==='sprite'&&D[r.k]?.pivot?D[r.k].pivot:[.5,1]);return [r.x-r.w*a[0],r.y-r.h*a[1],r.w,r.h]}
function effect(z,r){let x=r.x-r.w/2,y=r.y-r.h,w=r.w,h=r.h;z.save();z.translate(x,y);z.scale(w,h);z.beginPath();z.ellipse(.5,.369,.363,.216,0,0,Math.PI*2);z.clip();if(r.type==='water'){z.fillStyle='rgba(157,178,166,.75)';z.fillRect(0,0,1,1);z.fillStyle='rgba(220,224,206,.20)';z.beginPath();z.moveTo(.15,.28);z.lineTo(.58,.18);z.lineTo(.8,.40);z.lineTo(.43,.48);z.closePath();z.fill()}else{z.strokeStyle='rgba(239,239,220,.58)';z.lineWidth=.009;for(let i=0;i<4;i++){let v=(r.phase*.78+i*.27)%1;z.globalAlpha=(r.alpha??1)*Math.sin(Math.PI*v)*.8;z.beginPath();z.ellipse(.24+.17*i,.39+(i%2)*.06,.014+.038*v,.009+.013*v,0,0,Math.PI*2);z.stroke()}}z.restore()}
function render(z,key,t,variant,visible={},opts={}){z.clearRect(0,0,W,H);const rows=plan(key,t,variant,opts),flap=rows.find(r=>r.type==='flap');for(const r of rows){if(visible[r.id]===false)continue;z.save();z.globalAlpha=r.alpha??1;if(r.type==='water'||r.type==='ripple')effect(z,r);else{let [x,y,w,h]=bounds(r);if(r.rotation){z.translate(r.x,r.y);z.rotate(r.rotation);z.translate(-r.x,-r.y)}if(r.type==='flap'){z.beginPath();z.rect(x,r.clipY,w,Math.max(0,y+h-r.clipY));z.clip()}else if(r.id==='wrapper'&&flap){z.beginPath();z.rect(x,y,w,Math.max(0,flap.clipY-y));z.clip()}let im=rowImage(r);if(r.flipped){z.translate(x,y+h);z.scale(1,-1);z.drawImage(im,0,0,w,h)}else z.drawImage(im,x,y,w,h)}z.restore()}}
const hitCache=new Map();
function hit(key,t,variant,p,allowed,opts={}){
 const rows=plan(key,t,variant,opts);const allow=new Set(allowed);const samples=[[0,0],[-4,0],[4,0],[0,-4],[0,4]];
 function pixel(row,x,y){if(['water','ripple'].includes(row.type))return false;const [l,top,w,h]=bounds(row);const u=(x-l)/w,v=(y-top)/h;if(u<0||u>=1||v<0||v>=1)return false;const im=rowImage(row);if(!im)return false;let a=hitCache.get(im);if(!a){const c=canvas(im.width,im.height),g=c.getContext('2d');g.drawImage(im,0,0);a=g.getImageData(0,0,c.width,c.height);hitCache.set(im,a)}return a.data[(Math.min(a.height-1,Math.floor((row.flipped?1-v:v)*a.height))*a.width+Math.floor(u*a.width))*4+3]>64;}
 for(const [dx,dy] of samples){const r=rows.slice().reverse().find(q=>pixel(q,p[0]+dx,p[1]+dy));if(r&&(allow.has(r.id)||(r.type==='front'&&allow.has(r.id.replace(/Front$/,'')))))return true;}return false;
}
window.PWCookingFoodV3={configs:cfgs,plan,render,init,bounds,hit,wrapperParts};
})();
