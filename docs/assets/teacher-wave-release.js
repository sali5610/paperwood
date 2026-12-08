/* Asset Lab adapter for the owner-approved local-bend clip. Native originals remain private. */
(function(root){
 'use strict';
 const actionId='teacher-wave-4a', api=root.PWTeacherWaveCandidate, roles=api.roles, [W,H]=api.size;
 function merge(assets){
  const data=root.PW_TEACHER_WAVE_PARTS||[];
  if(data.length!==roles.length||roles.some(r=>data.filter(p=>p.role===r).length!==1))return assets;
  return assets.map(a=>{
   if(a.id!=='hsk01-teacher')return a;
   const names=new Set(data.map(p=>p.file)), previous=new Map(a.parts.map(p=>[p.file,p]));
   const parts=data.map(p=>{const q=previous.get(p.file);return q&&!q.previewOnly&&q.w===W&&q.h===H?{...q,role:p.role,teacherWaveLayer:true}:p;});
   const limit='Tay chào 4A đã duyệt motion; biến dạng cục bộ cổ tay/cẳng tay, không phải rig toàn thân.';
   return {...a,parts:[...a.parts.filter(p=>!names.has(p.file)),...parts],actions:[...(a.actions||[]).filter(c=>c.id!==actionId),{id:actionId,label:'Chào · rig 4A',files:parts.map(p=>p.file),teacherWave:true}],teacherWave:{actionId,files:Object.fromEntries(parts.map(p=>[p.role,p.file])),registration:[W,H],duration:1.8,cuff:[299,264],wrist:[302,229],controls:{forearm:[-2,4],wrist:[-3,9]}},limit:(a.limit||'').includes(limit)?a.limit:[a.limit,limit].filter(Boolean).join(' · ')};
  });
 }
 function load(src){return new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>no(new Error('Không đọc được layer tay chào'));i.src=src;});}
 async function mount({asset,stage,active,schedule,onError}){
  let raf=0,playing=false;
  try{
   if(!asset.teacherWave||!stage)throw new Error('Thiếu dữ liệu rig 4A');
   const parts=roles.map(r=>{const p=asset.parts.find(p=>p.file===asset.teacherWave.files[r]);if(!p)throw new Error('Thiếu layer '+r);return p;});
   const decoded=await Promise.all(parts.map(p=>load(p.src)));
   if(!active())return;
   const canonical={};
   decoded.forEach((im,k)=>{if(im.naturalWidth!==parts[k].w||im.naturalHeight!==parts[k].h)throw new Error('Sai kích thước layer '+roles[k]);const c=document.createElement('canvas');c.width=W;c.height=H;c.naturalWidth=W;c.naturalHeight=H;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,0,0,W,H);canonical[roles[k]]=c;});
   const rig=api.prepare(canonical), canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;canvas.style.cssText='display:block;width:auto;height:min(45dvh,340px);max-width:100%;object-fit:contain;margin:0 auto';
   const ctx=canvas.getContext('2d'), wrapper=document.createElement('div');wrapper.style.cssText='width:100%;max-width:100%;padding:8px;box-sizing:border-box;display:grid;gap:8px';
   const controls=document.createElement('div');controls.style.cssText='width:100%;display:grid;gap:8px';
   const makeRange=(label,min,max)=>{const l=document.createElement('label');l.style.cssText='display:grid;gap:4px;font-size:12px';const text=document.createElement('span');text.textContent=label;const input=document.createElement('input');input.type='range';input.min=min;input.max=max;input.step='1';input.value='0';input.style.width='100%';l.append(text,input);controls.append(l);return {input,text,label};};
   const f=makeRange('Cẳng tay',-2,4), w=makeRange('Cổ tay',-3,9);
   const buttons=document.createElement('div');buttons.style.cssText='display:flex;flex-wrap:wrap;gap:8px';
   const play=document.createElement('button'),reset=document.createElement('button');play.type=reset.type='button';play.textContent='Phát';reset.textContent='Về pose gốc';buttons.append(play,reset);controls.append(buttons);wrapper.append(canvas,controls);stage.dataset.teacherWaveMounted='1';stage.style.height='auto';stage.style.minHeight='210px';stage.replaceChildren(wrapper);
   const paint=(a,b)=>{api.draw(ctx,rig,a,b);f.text.textContent=f.label+' · '+Math.round(a)+'°';w.text.textContent=w.label+' · '+Math.round(b)+'°';};
   const halt=()=>{playing=false;cancelAnimationFrame(raf);play.textContent='Phát';};
   const manual=()=>{halt();paint(+f.input.value,+w.input.value);};
   f.input.oninput=w.input.oninput=manual;
   reset.onclick=()=>{halt();f.input.value=w.input.value=0;paint(0,0);};
   function start(){halt();if(!active())return;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced){paint(0,0);return;}playing=true;play.textContent='Dừng';const start=performance.now();function tick(now){if(!playing||!active()){halt();return;}const [a,b]=api.sample((now-start)/1000,false);paint(a,b);raf=requestAnimationFrame(tick);schedule?.(raf);}raf=requestAnimationFrame(tick);schedule?.(raf);}
   play.onclick=()=>playing?halt():start();paint(0,0);start();
  }catch(e){if(active())onError?.(e);}
 }
 root.PWTeacherWaveRelease={merge,mount,actionId};
})(window);
