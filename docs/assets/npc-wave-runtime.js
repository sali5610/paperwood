(function(root){'use strict';
 const mk=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 async function prepare(q,parts){const [W,H]=q.canvas;const images=await Promise.all(parts.map(src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})));const body=mk(W,H),arm=mk(W,H);for(let j=0;j<3;j++){const ctx=(j===0?body:arm).getContext('2d');ctx.imageSmoothingEnabled=false;ctx.drawImage(images[j],0,0,W,H);}return {q,body,arm};}
 function draw(canvas,rig,f,v){const {q,body,arm}=rig,[W,H]=q.canvas;const [F,V]=q.range;f=Math.round(Math.max(-F,Math.min(F,f)));v=Math.round(Math.max(-V,Math.min(V,v)));const g=canvas.getContext('2d');g.clearRect(0,0,W,H);g.imageSmoothingEnabled=false;g.drawImage(body,0,0);for(let y=0;y<q.cuff;y++){const d=Math.round(q.side*(Math.tan(f*Math.PI/180)*Math.max(0,q.cuff-y)+Math.tan(v*Math.PI/180)*Math.max(0,q.wrist-y)));g.drawImage(arm,0,y,W,1,d,y,W,1);}return [f,v];}
 function sample(q,t,reduced){if(reduced)return [0,0];const p=t*2*Math.PI/1.8;return [Math.round(q.range[0]*Math.sin(p)),Math.round(q.range[1]*Math.sin(p-.35))];}
 root.PWNpcWaveCandidate={prepare,draw,sample};})(window);
