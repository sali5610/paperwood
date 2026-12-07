/* Paperwood Rig v4. Raster derivatives only; approved source files remain unchanged. */
const PW_RIMS={
 'wok-001.png':[[.105,.39],[.14,.58,.30,.65,.50,.65],[.70,.65,.86,.58,.895,.39]],
 'steamer-001-body.png':[[.035,.24],[.06,.37,.27,.47,.50,.47],[.73,.47,.94,.37,.965,.24]],
 'bowl-001.png':[[.035,.21],[.08,.32,.28,.39,.50,.39],[.72,.39,.92,.32,.965,.21]],
 'teacup-001.png':[[.025,.15],[.08,.23,.28,.28,.50,.28],[.72,.28,.92,.23,.975,.15]],
 'basket-001.png':[[.02,.57],[.12,.62,.30,.64,.50,.64],[.70,.64,.88,.62,.98,.57]],
 'potted-plant-001.png':[[.255,.605],[.28,.622,.38,.632,.50,.632],[.62,.632,.72,.622,.755,.605]]
};
function pwCanvas(i){const c=document.createElement('canvas');c.width=i.width;c.height=i.height;return c;}
function pwLayer(i,trace,mode='front'){const c=pwCanvas(i),z=c.getContext('2d');z.drawImage(i,0,0);z.globalCompositeOperation=mode==='front'?'destination-in':'destination-out';z.beginPath();z.save();z.scale(c.width,c.height);trace(z);z.restore();z.fillStyle='#000';z.fill();return c;}
function pwRimTrace(key){return z=>{const [a,b,c]=PW_RIMS[key];z.moveTo(0,a[1]);z.lineTo(...a);z.bezierCurveTo(...b);z.bezierCurveTo(...c);z.lineTo(1,c[5]);z.lineTo(1,1);z.lineTo(0,1);z.closePath();}}
function pwPoly(points){return z=>{z.moveTo(...points[0]);points.slice(1).forEach(p=>z.lineTo(...p));z.closePath()}}
function pwClamp(x){return Math.max(0,Math.min(1,x))}
function pwSmooth(x){x=pwClamp(x);return x*x*(3-2*x)}
/* Separate stems from rim/soil by local material color and geometry. Fill hidden soil/rim pixels from neighboring pot texture, never move the rim with the foliage. */
function pwPlantParts(i){
 const w=i.width,h=i.height,c=pwCanvas(i),ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(i,0,0);const src=ctx.getImageData(0,0,w,h),a=src.data;
 const fol=pwCanvas(i),pot=pwCanvas(i),fd=fol.getContext('2d').createImageData(w,h),pd=pot.getContext('2d').createImageData(w,h),f=fd.data,p=pd.data;
 const stem=(k)=>1-pwSmooth((a[k]-a[k+1]-18)/10);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const k=(y*w+x)*4,xx=(x+.5)/w,yy=(y+.5)/h,alpha=a[k+3];if(alpha<7)continue;
   const inPotX=xx>=.248&&xx<=.765,dx=(xx-.506)/.258,top=.607-.035*Math.sqrt(Math.max(0,1-dx*dx)),overlap=yy>=.55&&inPotX;
   let s=yy<.55?1:yy<.632?(overlap?stem(k):1):0;
   if(overlap&&yy>=.57&&(xx<.405||xx>.625))s=0;
   if(yy>.628&&yy<.632)s*=pwClamp((.632-yy)/.004);
   if(s>0){f[k]=a[k];f[k+1]=a[k+1];f[k+2]=a[k+2];f[k+3]=Math.round(alpha*s);}
   if(yy>=.632){p.set(a.subarray(k,k+4),k);continue;}
   if(!overlap)continue;
   if(s<.02){p.set(a.subarray(k,k+4),k);continue;}
   if(yy<top)continue;
   // Reconstruct only pixels behind stems within the actual pot silhouette; sample row-local ceramic/soil.
   let L=-1,R=-1;for(let j=1;j<Math.ceil(w*.32);j++){
      if(L<0&&x-j>=Math.floor(w*.25)){let n=(y*w+x-j)*4;if(a[n+3]>180&&stem(n)<.05)L=n;}
      if(R<0&&x+j<=Math.floor(w*.76)){let n=(y*w+x+j)*4;if(a[n+3]>180&&stem(n)<.05)R=n;}
      if(L>=0&&R>=0)break;
   }
   if(L<0)L=R;if(R<0)R=L;if(L<0)continue;
   const t=L===R?0:(k-L)/(R-L);for(let q=0;q<4;q++)p[k+q]=Math.round(a[L+q]*(1-t)+a[R+q]*t);
 }
 const clean=new Uint8ClampedArray(f);for(let y=Math.floor(.55*h);y<Math.ceil(.632*h);y++)for(let x=Math.floor(.248*w);x<Math.ceil(.765*w);x++){const k=(y*w+x)*4;if(f[k+3]===0)continue;let count=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const n=((y+dy)*w+x+dx)*4;if(f[n+3]>48)count++;}if(count<2)clean[k+3]=0;}fd.data.set(clean);
 fol.getContext('2d').putImageData(fd,0,0);pot.getContext('2d').putImageData(pd,0,0);
 return {foliage:fol,pot,front:pwLayer(pot,pwRimTrace('potted-plant-001.png')),back:pwLayer(pot,pwRimTrace('potted-plant-001.png'),'back')};
}
function pwPrepare(im){const z={};for(const k of Object.keys(PW_RIMS)){if(!im[k]||k==='potted-plant-001.png')continue;z[k+'::front']=pwLayer(im[k],pwRimTrace(k));z[k+'::back']=pwLayer(im[k],pwRimTrace(k),'back');}
 if(im['potted-plant-001.png']){const p=pwPlantParts(im['potted-plant-001.png']);z.foliage=p.foliage;z.pot=p.pot;z['potted-plant-001.png::front']=p.front;z['potted-plant-001.png::back']=p.back;}
 if(im['basket-001-full-reference.png'])z.basketContents=pwLayer(im['basket-001-full-reference.png'],pwPoly([[.139,.497],[.17,.456],[.218,.425],[.273,.404],[.254,.365],[.241,.326],[.29,.303],[.394,.31],[.409,.279],[.459,.266],[.615,.266],[.67,.28],[.704,.325],[.714,.39],[.771,.387],[.829,.405],[.864,.429],[.875,.479],[.873,.544],[.81,.565],[.68,.585],[.36,.596],[.19,.568],[.139,.55]]));
 if(im['book-stack-001-open.png'])z.page=pwLayer(im['book-stack-001-open.png'],pwPoly([[.557,.174],[.601,.104],[.675,.056],[.776,.036],[.872,.037],[.884,.061],[.818,.37],[.792,.58],[.778,.714],[.685,.681],[.598,.674],[.535,.698],[.489,.734],[.468,.704],[.499,.54]]));
 if(im['scallion-001.png']){const a=im['scallion-001.png'];z.scallionWhole=pwLayer(a,pwPoly([[0,0],[1,0],[1,.39],[.79,.44],[.62,.51],[.42,.60],[.39,.67],[.27,.78],[.03,.77],[0,.7]]));z.scallionPieces=pwLayer(a,pwPoly([[.42,.62],[.61,.58],[.63,.50],[.80,.50],[.80,.56],[.97,.56],[.99,.79],[.72,.80],[.72,.98],[.40,.98]]));}
 return z;
}
const PW_PARTS={
 'potted-plant-001':[['foliage','Lá và thân (không dính chậu)'],['pot','Chậu + lòng đất'],['potted-plant-001.png::back','Chậu sau'],['potted-plant-001.png::front','Mép chậu trước']],
 'wok-001':[['wok-001.png::back','Lòng chảo / thân sau'],['wok-001.png::front','Thành chảo trước']],
 'steamer-001':[['steamer-001-body.png::back','Lòng xửng / thân sau'],['steamer-001-body.png::front','Thành xửng trước']],
 'bowl-001':[['bowl-001.png::back','Lòng tô / thân sau'],['bowl-001.png::front','Thành tô trước']],
 'teacup-001':[['teacup-001.png::back','Lòng tách / thân sau'],['teacup-001.png::front','Thành tách trước']],
 'basket-001':[['basket-001.png::back','Thân giỏ sau'],['basketContents','Gói đồ riêng'],['basket-001.png::front','Thành giỏ trước']],
 'book-stack-001':[['page','Trang lật riêng']],
 'scallion-001':[['scallionWhole','Hành trước khi cắt'],['scallionPieces','Hành đã cắt']]
};
/* Update inspector and animation from exactly the same registered derived layers. Old faulty foliage/pot are never displayed, downloaded or animated. */
async function pwUpgradePack(p){const needed=new Set([...Object.keys(PW_RIMS),'book-stack-001-open.png','basket-001-full-reference.png','scallion-001.png']);const im={};await Promise.all(p.assets.flatMap(a=>a.parts).filter(q=>needed.has(q.file)&&!q.derived).map(q=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{im[q.file]=i;ok()};i.onerror=()=>no(Error('Không đọc được '+q.file));i.src=q.src})));const z=pwPrepare(im);
 for(const a of p.assets){a.parts=a.parts.filter(q=>!q.derived&&!(a.id==='potted-plant-001'&&/-(foliage|pot)\.png$/.test(q.file)));for(const [k,name] of PW_PARTS[a.id]||[]){const c=z[k];if(c)a.parts.push({file:a.id+'-rig-v4-'+k.replace(/[^a-zA-Z0-9]+/g,'-')+'.png',name,w:c.width,h:c.height,src:c.toDataURL('image/png'),derived:true,rigKey:k});}if(a.id==='potted-plant-001'){a.pivot='Gốc thân / 0.50, 0.628';a.limit='Rig v4: lá, chậu, lòng đất và mép trước tách độc lập.';}if(a.id==='scallion-001'){a.motion='chop';a.demoFiles=['cutting-board-001.png','scallion-001.png','cleaver-001.png'];}if(a.motion==='pot'){a.demoFiles=[...new Set([...(a.demoFiles||[]),'teacup-001.png','teacup-001-liquid-full.png'])];}if(a.motion==='plant')a.demoFiles=['potted-plant-001.png','potted-plant-001-drop-2.png'];if(a.motion==='book'||a.motion==='pot'||a.motion==='chop')a.limit='Rig v4: animation demo có layer riêng; chưa tích hợp gameplay.';}
 return p;
}
function pwDraw(g,im,z,motion,t,reduce=false){
 const cycle=n=>(t%n)/n,p=(1-Math.cos(t*2))/2,s=Math.sin(t*3);const draw=(i,X,Y,w,r=0,o=1,px=.5,py=.5)=>{if(!i||o<=0)return;const h=w*i.height/i.width;g.save();g.translate(X,Y);g.rotate(r);g.globalAlpha=Math.min(1,o);g.drawImage(i,-px*w,-py*h,w,h);g.restore()};const d=(f,...args)=>draw(im[f],...args),layer=(f,...args)=>draw(z[f],...args),back=(f,...args)=>draw(z[f+'::back']||im[f],...args),front=(f,...args)=>draw(z[f+'::front'],...args);
 const steam=(x,y,o=1)=>{for(let j=0;j<2;j++){const q=(t*.55+j*.5)%1;d('steam-001.png',x+(j?12:-10)+Math.sin(q*5)*5,y-q*65,22+q*12,Math.sin(q*3)*.08,o*Math.sin(Math.PI*q));}};
 const cupLiquid=(x,bottom,w,fill)=>{const f='teacup-001.png',i=im[f],li=im['teacup-001-liquid-full.png'];if(!i)return;const h=w*i.height/i.width;back(f,x,bottom,w,0,1,.5,1);if(li&&fill>.001){g.save();g.beginPath();g.ellipse(x,bottom-h+h*.16,w*.45,h*.12,0,0,Math.PI*2);g.clip();draw(li,x,bottom+h*.16*(1-fill),w,0,1,.5,1);g.restore();}front(f,x,bottom,w,0,1,.5,1);};
 const ribbon=(x,y,tx,ty,o=1)=>{if(o<=0)return;g.save();g.globalAlpha=o;g.strokeStyle='#a66e36';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-6,y+(ty-y)*.45,tx,ty);g.stroke();g.strokeStyle='#d4a15a';g.lineWidth=1.2;g.stroke();g.restore()};
 switch(motion){
 case 'plant':{const f='potted-plant-001.png',X=240,Y=190,w=265,px=.5,py=.628,i=z.foliage;back(f,X,Y,w,0,1,px,py);if(i){const h=w*i.height/i.width,root=py*i.height;g.save();g.translate(X-w*px,Y-h*py);for(let row=0;row<Math.ceil(root);row+=2){const hh=Math.min(2,i.height-row),weight=Math.pow(Math.max(0,1-row/root),1.6);g.drawImage(i,0,row,i.width,hh,s*5*weight,row*h/i.height,w,hh*h/i.height+.18);}g.restore();}front(f,X,Y,w,0,1,px,py);const q=cycle(4);if(q>.15&&q<.7)for(let j=0;j<3;j++){const f=(t*.9+j*.33)%1;d('potted-plant-001-drop-2.png',X-16+j*16,53+f*130,10,0,Math.sin(Math.PI*f));}return true;}
 case 'wok':{const f='wok-001.png';back(f,240,280,360,0,1,.5,1);d('greens-001.png',205+s*26,196-p*15,77,s*.16);d('carrot-001.png',258-s*22,204-p*22,55,s*.22);d('spatula-001.png',278,163,152,s*.17,1,.5,.5);front(f,240,280,360,0,1,.5,1);steam(245,160,.65);return true;}
 case 'steamer':{const f='steamer-001-body.png',q=cycle(5),o=q<.2?pwSmooth(q/.2):q<.7?1:1-pwSmooth((q-.7)/.23),lift=82*o;back(f,240,286,290,0,1,.5,1);d('greens-001.png',240,182,75,-.12,1);front(f,240,286,290,0,1,.5,1);steam(240,160,o);d('steamer-001-lid.png',240,203-lift,290,0,1,.5,1);return true;}
 case 'bowl':{const f='bowl-001.png',q=cycle(4),fill=pwSmooth((q-.12)/.35);back(f,240,286,250,0,1,.5,1);d('greens-001.png',218,171-125*(1-fill),71,-.13,fill>0?1:0);d('carrot-001.png',263,174-125*(1-fill),49,.1,fill>0?1:0);front(f,240,286,250,0,1,.5,1);return true;}
 case 'basket':{const f='basket-001.png',q=cycle(5),v=q<.15?0:q<.4?pwSmooth((q-.15)/.25):q<.72?1:1-pwSmooth((q-.72)/.23);back(f,240,290,240,0,1,.5,1);layer('basketContents',240,300-105*(1-v),240,0,v>0?1:0,.5,1);front(f,240,290,240,0,1,.5,1);return true;}
 case 'cup':{const q=cycle(5),fill=pwSmooth((q-.15)/.45);cupLiquid(240,265,220,fill);if(q>.15&&q<.6)ribbon(240,67,240,102,Math.min(1,(q-.15)*15,(.6-q)*15));return true;}
 case 'pot':{const q=cycle(7),lift=q<.23?Math.sin(Math.PI*q/.23)*38:0,tilt=q>.28&&q<.76?Math.sin(Math.PI*(q-.28)/.48)*.65:0,fill=pwSmooth((q-.34)/.33),X=303,Y=122,w=230,i=im['teapot-001-rig-body.png'];cupLiquid(189,312,147,fill);if(i){const h=w*i.height/i.width,r=-tilt,dx=-.455*w,dy=-.37*h,mx=X+dx*Math.cos(r)-dy*Math.sin(r),my=Y+dx*Math.sin(r)+dy*Math.cos(r);if(tilt>.2)ribbon(mx,my,189,193,Math.min(1,(tilt-.2)*5));g.save();g.translate(X,Y);g.rotate(r);draw(i,0,0,w);d('teapot-001-rig-lid.png',-3,-h*.38-lift,w*.46,0,1,.5,1);g.restore();}return true;}
 case 'book':{const q=cycle(5),theta=Math.PI*pwSmooth((q-.23)/.38),i=im['book-stack-001-open.png'];if(!i)return false;const w=324,h=w*i.height/i.width,x=78,y=50;g.drawImage(i,x,y,w,h);if(z.page&&q>.23&&q<.61){const k=Math.cos(theta),a=Math.sin(theta),sx=x+.557*w,sy=y+.174*h,sl=-.13*w/h;g.save();g.translate(sx,sy);g.transform(k,-a*.16,sl*(1-k),1+a*.16*sl,0,0);g.drawImage(z.page,x-sx,y-sy,w,h);g.restore();}return true;}
 case 'chop':{const q=cycle(5),cut=Math.min(4,Math.floor(q*6)),bounce=.5-.5*Math.cos(t*2*Math.PI*1.2),f='cutting-board-001.png';d(f,240,310,248,0,1,.5,1);const whole=z.scallionWhole,pieces=z.scallionPieces;if(whole){g.save();g.beginPath();g.rect(158+cut*12,155,145-cut*12,112);g.clip();draw(whole,234,215,145,0,1);g.restore();}if(pieces&&cut){g.save();g.beginPath();g.rect(158,185,145,85);g.clip();draw(pieces,213,221,137,0,Math.min(1,cut/2));g.restore();}d('cleaver-001.png',246+cut*9,153+bounce*53,204,-.12+.13*bounce,1,.5,.5);return true;}
 case 'lantern':{const f='lantern-001.png',r=s*.09;d(f,240,25,126,r,1,.5,0);d('lantern-001-lit.png',240,25,126,r,p,.5,0);return true;}
 case 'sway':d('steam-001.png',240,195-p*45,95,s*.06,.45+.5*p);return true;
 default:return false;
 }
}
