/* Candidate only: cuff-anchored continuous paper bend, not full skeletal IK. */
(function(root){
 'use strict';
 const W=376,H=847, wrist=229,cuff=264;
 const roles=['body','head','sleeve','forearm','hand'];
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number.isFinite(v)?v:0));
 function prepare(images){
  const mk=()=>Object.assign(document.createElement('canvas'),{width:W,height:H});
  const fixed=mk(),arm=mk();
  for(const r of roles){const i=images[r];if(!i||i.naturalWidth!==W||i.naturalHeight!==H)throw new Error('Layer registration: '+r);}
  for(const r of ['body','head'])fixed.getContext('2d').drawImage(images[r],0,0);
  for(const r of ['sleeve','forearm','hand'])arm.getContext('2d').drawImage(images[r],0,0);
  return {fixed,arm};
 }
 function draw(ctx,rig,forearmDeg=0,wristDeg=0){
  const fa=clamp(forearmDeg,-2,4)*Math.PI/180,wa=clamp(wristDeg,-3,9)*Math.PI/180;
  ctx.clearRect(0,0,W,H);ctx.drawImage(rig.fixed,0,0);ctx.imageSmoothingEnabled=false;
  // Seam-pinned local bend: same continuous displacement for all three arm layers.
  // At and below cuff, every pixel is stationary. No separately warped seam at wrist.
  for(let y=0;y<H;y++){
   const dy=Math.max(0,cuff-y),dw=Math.max(0,wrist-y);
   const dx=Math.round(Math.tan(fa)*dy+Math.tan(wa)*dw);
   ctx.drawImage(rig.arm,0,y,W,1,dx,y,W,1);
  }
 }
 function sample(t,reduce=false){if(reduce)return [0,0];return [1+3*Math.sin(t*2*Math.PI/1.8),3+6*Math.sin(t*2*Math.PI/1.8-.7)];}
 root.PWTeacherWaveCandidate={prepare,draw,sample,roles,size:[W,H]};
})(window);
