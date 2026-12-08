/* Paperwood HSK01 Rig Final 06: source-registered candidate motion; no master changes. */
(function(root){'use strict';
 const ease=v=>Math.max(0,Math.min(1,v));
 function render(canvas,m,images,value){
  const ctx=canvas.getContext('2d'),[w,h]=m.size,p=m.padding;canvas.width=w+2*p;canvas.height=h+2*p;ctx.clearRect(0,0,canvas.width,canvas.height);ctx.translate(p,p);
  const q=ease(Number(value)||0),draw=(n,x=0,y=0)=>ctx.drawImage(images[n],x,y),neutral=()=>Object.keys(m.layers).forEach(n=>draw(n));
  const turn=(n,a,x,y)=>{ctx.save();ctx.translate(x,y);ctx.rotate(a*Math.PI/180);ctx.translate(-x,-y);draw(n);ctx.restore();};
  if(q===0){neutral();return;}
  switch(m.kind){
   case 'ink':draw('neck-mouth');draw('bottle');draw('tray');draw('cap',0,-m.lift*q);break;
   case 'backpack':draw('inferred-front-and-opening');draw('body');ctx.save();ctx.translate(0,m.pivot[1]);ctx.scale(1,Math.cos(m.maxAngle*q*Math.PI/180));ctx.translate(0,-m.pivot[1]);draw('flap-and-upper-straps');ctx.restore();break;
   case 'book':draw('inferred-next-right-sheet');draw('binding-and-left-pages');ctx.save();ctx.translate(m.pivot[0],0);ctx.scale(Math.cos(m.maxAngle*q*Math.PI/180),1);ctx.translate(-m.pivot[0],0);draw('turning-right-page');ctx.restore();break;
   case 'scrolls':draw('inferred-paper-behind-tails');draw('rolls-and-tied-knot');turn('ribbon-left',-5*q,...m.pivots[0]);turn('ribbon-right',5*q,...m.pivots[1]);break;
   default:{draw('body-underlap');draw('body-and-rear-hair');ctx.save();ctx.translate(...m.pivot);ctx.rotate(m.range[1]*q*Math.PI/180);ctx.translate(-m.pivot[0],-m.pivot[1]);draw('head-underlap');draw('head');ctx.restore();}
  }
 }
 function sample(t,reduce=false){return reduce?0:(1-Math.cos(t*Math.PI))/2;}
 root.PWRig06={render,sample};
})(window);
