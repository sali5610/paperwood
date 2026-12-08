(function(root){
// One common skeletal hierarchy. All displayed parts are raster cutouts; no whole-body pose swaps.
const W=640,H=560,GROUND=500;
const keys=['front-far','rear-far','front-near','rear-near'];
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>t*t*(3-2*t);
function pose(t){t=smooth(Math.max(0,Math.min(1,t)));let a=mix(-28,0,t)*Math.PI/180, cx=mix(280,305,t),cy=mix(369,400,t);let p=(x,y)=>[cx+x*Math.cos(a)-y*Math.sin(a),cy+x*Math.sin(a)+y*Math.cos(a)];return {t,a,cx,cy,p}}
function solve(root,foot,l1,l2,side){let [dx,dy]=[foot[0]-root[0],foot[1]-root[1]],d=Math.hypot(dx,dy),v=[dx/d,dy/d],reach=Math.min(d,l1+l2-0.001),x=(l1*l1-l2*l2+reach*reach)/(2*reach),y=Math.sqrt(Math.max(0,l1*l1-x*x));return {joint:[root[0]+v[0]*x-v[1]*y*side,root[1]+v[1]*x+v[0]*y*side],reach:d<=l1+l2,dist:d}}
function getRig(t){const q=pose(t),{p}=q;let legs={};for(let k of keys){let front=k.startsWith('front'),far=k.endsWith('far');let root=p(front?78:-82,front?mix(far?5:18,far?-4:4,q.t):(far?5:18));root[0]+=far?-10:10;root[1]+=far?1:5;let phase=far?Math.max(0,Math.min(1,(t-.10)/.42)):Math.max(0,Math.min(1,(t-.30)/.45));let step=front?smooth(phase):0;let foot=[front?mix(far?366:397,far?450:479,step):(far?205:242),(far?474:490)-(front?12*Math.sin(Math.PI*phase):0)];let l1=front?65:70,l2=front?83:75;let j=solve(root,foot,l1,l2,front?1:-1);legs[k]={root,foot,joint:j.joint,l1,l2,reach:j.reach,dist:j.dist}}return {...q,legs}}
function drawCat(canvas,images,t,hidden=new Set()){canvas.width=W;canvas.height=H;let c=canvas.getContext('2d'),q=getRig(t),{p,a}=q;let drawn=[];
function part(id,x,y,w,h,ax=.5,ay=.5,rot=0,flip=false){if(hidden.has(id))return;let im=images[id];c.save();c.translate(x,y);c.rotate(rot);if(flip)c.scale(-1,1);c.drawImage(im,-w*ax,-h*ay,w,h);c.restore();drawn.push(id)}
function segment(id,r,e,anchorY,endY,width){let im=images[id],len=Math.hypot(e[0]-r[0],e[1]-r[1]);let h=len/(endY-anchorY);part(id,r[0],r[1],width,h,.5,anchorY,Math.atan2(-(e[0]-r[0]),e[1]-r[1]));}
function leg(k){let l=q.legs[k],front=k.startsWith('front'),far=k.endsWith('far');let w=front?52:78;segment('upper-'+k,l.root,l.joint,.21,.82,w);segment('shank-'+k,l.joint,l.foot,.14,.97,front?40:43);part('paw-'+k,l.foot[0],l.foot[1],front?48:51,22,.52,.52)}
let tail=p(-106,35);part('tail',...tail,103,173,.86,.91,mix(-.15,-.95,q.t),true);
leg('rear-far');leg('front-far');let bag=p(-78,-52);part('bag',...bag,108,111,.5,.5,a+.05);
part('torso',q.cx,q.cy,246,170,.5,.5,a);
leg('rear-near');leg('front-near');let neck=p(88,-54);part('scarf',neck[0]+2,neck[1]+27,123,87,.5,.26,a*.7);part('head',neck[0]+10,neck[1]+9,255,233,.52,.92,mix(-.08,.035,q.t));return {q,drawn}}

// Registered source rasters; inferred paper goes behind visible artwork.
function drawRig(canvas,rig,shoulder,elbow,hidden=new Set()){
 const c=canvas.getContext('2d');const [w,h]=rig.canvas;canvas.width=w;canvas.height=h;
 const [ss,es]=rig.angleScale;shoulder*=ss;elbow*=es;
 const moving=Math.abs(shoulder)+Math.abs(elbow)>1e-8;
 const draw=role=>{if(!hidden.has(role))c.drawImage(rig.images[role],0,0)};
 const pivot=(p,a)=>{c.translate(...p);c.rotate(-a*Math.PI/180);c.translate(-p[0],-p[1])};
 function arm(upper,lower){c.save();pivot(rig.shoulder,shoulder);draw(upper);c.save();pivot(rig.elbow,elbow);draw(lower);c.restore();c.restore()}
 if(moving){draw('body-underlap');arm('upper-underlap','lower-underlap')}
 draw('body');arm('upper','lower');
}

root.PWRig07={drawCat,drawRig};
})(window);
