/* Paperwood: registered tail-tip motion and independent ball, no full-body rig claim. */
(function(global){
 'use strict';
 const surfaces=new WeakMap();
 function draw(g,images,rig,t,reduce=false){
  if(!rig||!rig.files||!rig.size)return false;
  const {files,axis,anchor,amp,tailBox,ground,displayHeight,contentHeight,size}=rig;
  const body=images[files.body],tail=images[files.tail];
  if(!body||!tail)return false;
  const [w,h]=size; const s=displayHeight/contentHeight;
  const x=240-w*s/2,y=304-ground*s;
  const cycle=rig.state==='lie'?4.8:rig.state==='sit'?3.4:rig.state==='stretch'?2.8:2.0;
  const phase=reduce?0:2*Math.PI*t/cycle;
  const extent=axis==='x'?anchor-tailBox[0]:anchor-tailBox[1];
  const motion=axis==='x'?-(.5-.5*Math.cos(phase)):Math.sin(phase);
  let surface=surfaces.get(rig);if(!surface){surface=document.createElement('canvas');surface.width=w;surface.height=h;surfaces.set(rig,surface)}
  const c=surface.getContext('2d');c.clearRect(0,0,w,h);c.imageSmoothingEnabled=false;
  // Integer, contiguous 1-pixel strips: no double-painted seam. The final 5 pixels at the cut stay fixed.
  const amount=p=>Math.round(amp*motion*Math.pow(Math.max(0,(anchor-p-5)/Math.max(1,extent-5)),1.6));
  if(axis==='x')for(let i=tailBox[0];i<tailBox[2];i++)c.drawImage(tail,i,0,1,h,i,amount(i),1,h);
  else for(let i=tailBox[1];i<tailBox[3];i++)c.drawImage(tail,0,i,w,1,amount(i),i,w,1);
  c.drawImage(body,0,0);
  if(files.ball){
   const ball=images[files.ball],fx=images[files.fx],paw=images[files.paw];if(!ball||!fx||!paw)return false;
   const hit=reduce?0:Math.pow(Math.max(0,Math.sin(phase)),2);
   const [pl,pt,pr,pb]=rig.pawBox;
   for(let j=pl;j<pr;j++){const d=Math.round(rig.pawAmp*hit*Math.pow(Math.max(0,(j-rig.pawAnchor-4)/Math.max(1,pr-rig.pawAnchor-4)),1.5));c.drawImage(paw,j,0,1,h,j,d,1,h);}
   const [l,b,r,d]=rig.ballBox, cx=(l+r)/2,cy=(b+d)/2,rad=(r-l)/2;
   const travel=reduce?0:rig.ballTravel*(.5-.5*Math.cos(phase));
   c.save();c.translate(cx+travel,cy);c.rotate(travel/Math.max(1,rad));c.drawImage(ball,-cx,-cy);c.restore();
   c.save();c.globalAlpha=reduce?1:Math.pow(Math.max(0,Math.cos(phase)),5);c.drawImage(fx,0,0);c.restore();
  }
  g.drawImage(surface,x,y,w*s,h*s);return true;
 }
 global.PW_CAT_ACTIVITY={draw};
})(window);