/* Paperwood: registered raster draw-list; no master mutation. */
window.PWHouseholdRig={async create(g){
const imgs={};await Promise.all(g.layers.map(async l=>{let i=new Image();i.src=g.rasterData[l.role];await i.decode();if(i.naturalWidth!==l.size[0]||i.naturalHeight!==l.size[1])throw Error('Raster size '+l.role);imgs[l.role]=i}));
const [w,h]=g.size,[pl,pt,pr,pb]=g.pad;const canvas=document.createElement('canvas');canvas.width=w+pl+pr;canvas.height=h+pt+pb;const ctx=canvas.getContext('2d',{willReadFrequently:true});const liquid=document.createElement('canvas');liquid.width=w;liquid.height=h;const lc=liquid.getContext('2d');const hidden=new Set;let state={};for(const a of g.actions)state[a.id]=0;
function list(s=state){const a=g.actions[0],t=s[a.id]||0;let result=[];
 if(a.type==='sweep'){const angle=t*a.angle*Math.PI/180;result=g.layers.map(l=>({role:l.role,op:l.role==='bristles'?'flex':'rigid',pivot:a.pivot,angle,flex:a.flex*t,pinY:a.pinY}));}
 else if(a.type==='pickup'){result=[{role:'master',op:'rigid',pivot:a.pivot,angle:t*a.angle*Math.PI/180,y:-a.lift*t}];}
 else if(a.type==='fill'){result=[{role:'rear-interior',op:'rigid'},{role:'water-surface',op:'water',show:t>0,fill:t,mask:'aperture-mask'},{role:'front-rim-wall',op:'rigid'}];if(g.actions.length>1){const b=g.actions[1],v=s[b.id]||0,theta=v*b.angle*Math.PI/180,k=Math.cos(theta)-b.depthRatio*Math.sin(theta),sx=(b.hinges[1][0]-b.hinges[0][0])/(b.sourceHinges[1][0]-b.sourceHinges[0][0]);result.push({role:'handle',op:'hinge',pivot:b.sourceHinges[0],anchor:b.hinges[0],sx,sy:sx*(Math.abs(k)<.025?(k<0?-.025:.025):k),theta})}}
 return result;
}
function render(patch={}){for(const a of g.actions)if(patch[a.id]!=null){let v=Number(patch[a.id]);if(!Number.isFinite(v))throw Error('invalid state');state[a.id]=Math.max(a.range[0],Math.min(a.range[1],v))}ctx.clearRect(0,0,canvas.width,canvas.height);
for(const q of list()){if(q.show===false||hidden.has(q.role))continue;const im=imgs[q.role];ctx.save();ctx.translate(pl,pt);
 if(q.op==='water'){if(!hidden.has(q.mask)){let a=g.actions[0],y=a.lowY+(a.highY-a.lowY)*q.fill,scale=.90+.1*q.fill;lc.clearRect(0,0,w,h);lc.globalCompositeOperation='source-over';lc.drawImage(im,a.centerX-im.width*scale/2,y-im.height/2,im.width*scale,im.height);lc.globalCompositeOperation='destination-in';lc.drawImage(imgs[q.mask],0,0);lc.globalCompositeOperation='source-over';ctx.drawImage(liquid,0,0)}}
 else if(q.op==='hinge'){ctx.translate(...q.anchor);ctx.scale(q.sx,q.sy);ctx.drawImage(im,-q.pivot[0],-q.pivot[1]);}
 else{const [x,y]=q.pivot||[0,0];ctx.translate(x,y+(q.y||0));ctx.rotate(q.angle||0);if(q.op==='flex'){for(let j=q.pinY;j<im.height;j++){let f=(j-q.pinY)/Math.max(1,im.height-q.pinY-1),dx=Math.round(q.flex*f*f);ctx.drawImage(im,0,j,im.width,1,-x+dx,j-y,im.width,1);}}else ctx.drawImage(im,-x,-y);}
 ctx.restore();
}return canvas}
function reset(){hidden.clear();state={};for(const a of g.actions)state[a.id]=0;return render()}
function setHidden(role,on){if(!imgs[role])throw Error('Unknown layer');on?hidden.add(role):hidden.delete(role);return render()}
render();return {canvas,list,render,setHidden,reset,getState:()=>({...state}),exportPNG:()=>canvas.toDataURL('image/png')};}};
