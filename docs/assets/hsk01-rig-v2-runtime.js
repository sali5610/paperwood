/* HSK 01 registered raster preview rig v2. All master files remain immutable. */
(()=>{
'use strict';
const fit=(i,w,h)=>Math.min(w/i.width,h/i.height), smooth=x=>x*x*(3-2*x);
function merge(assets){
 const upgrades=window.PW_HSK01_V2||{};
 return assets.map(a=>{
  const r=upgrades[a.id];if(!r)return a;
  // Cached/imported pack may have original PNGs. Preserve them; only replace obsolete preview layers.
  const parts=[...a.parts.filter(p=>!p.hskRigLayer),...r.parts];
  return {...a,...r,parts,rigVersion:2};
 });
}
function draw(g,im,x,t,reduce){
 const files=x.demoFiles||[],imgs=files.map(f=>im[f]);if(!imgs.length||imgs.some(i=>!i))return false;
 const m=x.motion;const phase=reduce?0:Math.sin(t*2.6),lift=reduce?0:smooth((1-Math.cos(t*2.1))/2);
 g.save();
 if(m==='hsk-shelf'){
  const [shelf,books,open,plant]=imgs,k=fit(shelf,290,274),w=shelf.width*k,h=shelf.height*k,X=240-w/2,Y=313-h;
  g.drawImage(shelf,X,Y,w,h);
  const put=(i,cx,bottom,maxW,maxH,dy=0)=>{const q=fit(i,w*maxW,h*maxH),iw=i.width*q,ih=i.height*q;g.drawImage(i,X+w*cx-iw/2,Y+h*bottom-ih+dy,iw,ih);};
  if(x.hskRig?.shelfHD06){put(books,.33,.352,.30,.23,-lift*7);put(open,.67,.352,.30,.23);put(plant,.32,.625,.27,.22);put(books,.68,.625,.30,.22);put(open,.43,.900,.45,.22);}else{put(books,.34,.282,.32,.155,-lift*7);put(open,.66,.282,.32,.16);put(plant,.31,.49,.25,.17);put(books,.67,.70,.34,.16);put(open,.36,.89,.42,.16);}
 }else if(m==='hsk-hinge'){
  const i=imgs[0],s=fit(i,190,252),w=i.width*s,h=i.height*s,left=x.hskRig.joint[0]===0;
  // Original oblique art remains unchanged. Hinge axis is a constant outer edge.
  const f=reduce?1:.24+.76*(1+Math.cos(t*1.7))/2;g.translate(240,313-h);g.scale(f,1);g.drawImage(i,left?0:-w,0,w,h);
 }else{
  const i=imgs[0],s=fit(i,350,260),w=i.width,h=i.height;g.translate(240-w*s/2,313-h*s);g.scale(s,s);
  const J=x.hskRig.joint||[.5,1],px=J[0]*w,py=J[1]*h;
  const at=(n,dx=0,dy=0)=>g.drawImage(imgs[n],dx,dy,w,h);
  const rotate=(x,y,a,f)=>{g.save();g.translate(x,y);g.rotate(a);g.translate(-x,-y);f();g.restore();};
  if(m==='hsk-wave'){
   at(0);rotate(px,py,phase*(x.hskRig.maxAngle||.08),()=>at(1));
  }else if(m==='hsk-sign'){
   // Two attachment points form a horizontal axis. Do not rotate the support or ropes in plane.
   g.save();g.translate(0,py);g.scale(1,1-.12*lift);g.translate(0,-py);at(1);g.restore();at(0);
  }else if(m==='hsk-lantern'){
   const tj=x.hskRig.tasselJoint,tx=tj[0]*w,ty=tj[1]*h;
   rotate(px,py,phase*.11,()=>{at(1);rotate(tx,ty,reduce?0:Math.sin(t*2.6-.55)*.15,()=>at(2));});at(0);
  }else if(m==='hsk-plant'){
   at(0);rotate(px,py,phase*.045,()=>at(1));at(2);
  }else if(m==='hsk-chalk'){
   at(0);at(1);at(2,0,-lift*h*.15);at(3);
  }else if(m==='hsk-desk'){
   at(0);at(1);at(2,0,-lift*h*.085);at(3);
  }else{g.restore();return false;}
 }
 g.restore();return true;
}
window.PW_HSK_RIG_V2={merge,draw};
})();