/* Approved 4B–4D local-bend actions; the original pose masters remain private. */
(function(root){'use strict';
 const api=root.PWNpcWaveCandidate,roles=['body','forearm','hand'];
 const actionId='npc-wave-4b4d';
 function merge(assets){if(!api)return assets;const data=root.PW_NPC_WAVE_DATA||[];return assets.map(a=>{
 const q=data.find(x=>x.id===a.id);if(!q||roles.some(r=>q.parts.filter(p=>p.role===r).length!==1))return a;
 const names=new Set(q.parts.map(p=>p.file)),old=new Map(a.parts.map(p=>[p.file,p]));const parts=q.parts.map(p=>{const v=old.get(p.file);return v&&!v.previewOnly&&v.w===q.canvas[0]&&v.h===q.canvas[1]?{...v,role:p.role,npcWaveLayer:true}:p;});
 const {parts:unused,...config}=q;const limit='Tay chào 4B–4D đã duyệt; biến dạng cục bộ, chưa rig toàn thân.';
 return {...a,parts:[...a.parts.filter(p=>!names.has(p.file)),...parts],actions:[...(a.actions||[]).filter(c=>c.id!==actionId),{id:actionId,label:'Chào · rig 4B–4D',files:parts.map(p=>p.file),npcWave:true}],npcWave:{...config,actionId,files:Object.fromEntries(parts.map(p=>[p.role,p.file]))},limit:(a.limit||'').includes(limit)?a.limit:[a.limit,limit].filter(Boolean).join(' · ')};
 });}
 async function mount({asset,stage,active,schedule,onError}){let raf=0,playing=false;try{
 const q=asset.npcWave;if(!q||!stage)throw Error('Thiếu rig 4B–4D');const parts=roles.map(r=>{const p=asset.parts.find(p=>p.file===q.files[r]);if(!p)throw Error('Thiếu layer '+r);return p;});
 const rig=await api.prepare(q,parts.map(p=>p.src));if(!active())return;
 const canvas=document.createElement('canvas');[canvas.width,canvas.height]=q.canvas;canvas.style.cssText='display:block;width:auto;height:min(45dvh,340px);max-width:100%;object-fit:contain;margin:0 auto';
 const wrap=document.createElement('div');wrap.style.cssText='width:100%;max-width:100%;padding:8px;box-sizing:border-box;display:grid;gap:8px';wrap.append(canvas);
 function range(label,lim){const l=document.createElement('label'),s=document.createElement('span'),i=document.createElement('input');l.style.cssText='display:grid;gap:4px;font-size:12px';i.type='range';i.min=-lim;i.max=lim;i.step=1;i.value=0;i.style.width='100%';l.append(s,i);wrap.append(l);return {i,s,label};}
 const f=range('Cẳng tay',q.range[0]),w=range('Cổ tay',q.range[1]);const buttons=document.createElement('div');buttons.style.cssText='display:flex;gap:8px;flex-wrap:wrap';const play=document.createElement('button'),reset=document.createElement('button');play.type=reset.type='button';reset.textContent='Về pose gốc';buttons.append(play,reset);wrap.append(buttons);stage.style.height='auto';stage.style.minHeight='210px';stage.replaceChildren(wrap);
 const paint=(a,b)=>{const [x,y]=api.draw(canvas,rig,a,b);f.s.textContent=f.label+' · '+x+'°';w.s.textContent=w.label+' · '+y+'°';f.i.value=x;w.i.value=y;};
 const halt=()=>{playing=false;cancelAnimationFrame(raf);play.textContent='Phát';};f.i.oninput=w.i.oninput=()=>{halt();paint(+f.i.value,+w.i.value);};reset.onclick=()=>{halt();paint(0,0);};
 function start(){halt();if(!active())return;if(matchMedia('(prefers-reduced-motion: reduce)').matches){paint(0,0);return;}playing=true;play.textContent='Dừng';const start=performance.now();function tick(now){if(!playing||!active()){halt();return;}paint(...api.sample(q,(now-start)/1000,false));raf=requestAnimationFrame(tick);schedule?.(raf);}raf=requestAnimationFrame(tick);schedule?.(raf);}
 play.onclick=()=>playing?halt():start();paint(0,0);start();
 }catch(e){if(active())onError?.(e instanceof Error?e:Error('Không đọc được layer 4B–4D'));}}
 root.PWNpcWaveRelease={merge,mount,actionId};
})(window);
