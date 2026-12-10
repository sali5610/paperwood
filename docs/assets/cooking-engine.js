/* Paperwood Interaction Engine v0.1 — isolated candidate, existing public raster/rig only. */
(function(root){'use strict';
const ING=['greens','mushroom','carrot'];
const recipes={vegetables:{id:'vegetables',name:'Rau xào nấm',ingredients:ING,preferredFirst:'mushroom'}};
function createSession(){let phase='greet',asked=false,order=null,result=null;return {
 get state(){return {phase,asked,order,result}},
 ask(){if(phase!=='greet')return false;asked=true;return true},
 accept(){if(phase!=='greet')return false;order=recipes.vegetables;phase='cook';return true},
 handoff(snapshot){if(phase!=='cook'||!order||!snapshot||snapshot.busy||snapshot.hidden||!snapshot.stirred)return false;const exact=a=>Array.isArray(a)&&a.length===ING.length&&new Set(a).size===ING.length&&ING.every(k=>a.includes(k));if(!exact(snapshot.loaded)||!exact(snapshot.served))return false;result={preferred:snapshot.loaded[0]===order.preferredFirst,asked};phase='serve';return true},
 finish(){if(phase!=='serve')return false;phase='done';return true},
 restart(){phase='greet';asked=false;order=null;result=null}
 }}
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}
function mount(panel){if(panel.dataset.mounted)return;panel.dataset.mounted='1';const host=panel.querySelector('.pw-cook-game');const session=createSession();let frame=null,check=0,ready=false,disposed=false,rig=null,raf=0,waveToken=0,frameEpoch=0,meals=0;
 try{const n=Number(localStorage.getItem('pw.cook.meals.v1'));meals=Number.isSafeInteger(n)&&n>=0?n:0}catch{}
 const head=el('div','pc-head'),title=el('div','pc-title','Một bữa cơm nhỏ'),meta=el('div','pc-meta');head.append(title,meta);
 const stages=el('div','pc-stages');const labels=['Gặp khách','Nấu ăn','Mời ăn','Kết thúc'];const chips=labels.map(t=>el('span','',t));stages.append(...chips);
 const room=el('div','pc-room'),portrait=el('canvas','pc-npc');portrait.setAttribute('aria-label','Bạn học, rig chào đã duyệt');const dialogue=el('div','pc-dialogue'),name=el('div','pc-name','Bạn học'),speech=el('div','pc-speech'),dish=el('canvas','pc-dish');dish.width=400;dish.height=300;dish.hidden=true;dish.setAttribute('aria-label','Tô nguyên liệu vừa bày từ game');dialogue.append(name,speech,dish);room.append(portrait,dialogue);
 const actions=el('div','pc-actions'),info=el('p','pc-info'),error=el('p','pc-error');error.setAttribute('role','status');speech.setAttribute('aria-live','polite');const station=el('div','pc-station');station.hidden=true;
 host.replaceChildren(head,stages,room,station,actions,info,error);
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 function stopWave(){waveToken++;cancelAnimationFrame(raf);if(rig)root.PWNpcWaveCandidate.draw(portrait,rig,0,0)}
 function wave(){stopWave();if(!rig||reduced()||!panel.open||session.state.phase==='cook')return;const token=waveToken,start=performance.now();function tick(now){if(disposed||!panel.open||token!==waveToken)return;const t=(now-start)/1000;if(t>=1.8){stopWave();return}root.PWNpcWaveCandidate.draw(portrait,rig,...root.PWNpcWaveCandidate.sample(rig.q,t,false));raf=requestAnimationFrame(tick)}raf=requestAnimationFrame(tick)}
 function action(text,fn,primary=false){const b=el('button',primary?'pc-primary':'',text);b.type='button';b.addEventListener('click',fn);actions.append(b);return b}
 function snapshot(){try{if(!ready||!frame?.contentWindow?.audit)return null;const a=frame.contentWindow.audit;return {loaded:a.loaded,served:a.served,stirred:a.stirred,busy:!!a.active||!!a.drag,hidden:a.hidden.size,canvas:a.canvas}}catch{return null}}
 function clearFrame(){frameEpoch++;clearInterval(check);check=0;ready=false;if(frame){frame.remove();frame=null}station.replaceChildren()}
 function resize(){try{const main=frame?.contentDocument?.querySelector('main');if(main&&frame)frame.style.height=Math.ceil(main.getBoundingClientRect().bottom+18)+'px'}catch{}}
 function openStation(){if(frame)return;const epoch=++frameEpoch;frame=el('iframe','pc-frame');frame.title='Cận cảnh thao tác rau xào nấm';frame.src='sp04-cooking-preview.html?v=6ef0e726';station.append(frame);const deadline=Date.now()+15000;const probe=()=>{if(epoch!==frameEpoch||!frame)return;try{ready=frame.contentDocument.body.dataset.ready==='1'&&!!frame.contentWindow.audit}catch{}if(ready){if(panel.open)resize();error.textContent=''}else if(Date.now()>deadline){clearInterval(check);check=0;error.textContent='Không nạp được trạm nấu. Chọn thử lại.';render();return}if(panel.open)sync()};frame.addEventListener('load',probe);check=setInterval(probe,150);probe()}
 let serveButton=null;
 function sync(){if(session.state.phase!=='cook'||!serveButton)return;const s=snapshot();serveButton.disabled=!s||s.busy||s.hidden||!s.stirred||s.served.length!==3;info.textContent=!s?'Đang nạp trạm nấu…':s.busy?'Đang thao tác…':s.hidden?'Hiện lại các layer trước khi mang món ra.':s.served.length===3?'Tô đã đủ ba nhóm nguyên liệu. Đem ra mời khách.':s.stirred?'Bày từng nguyên liệu vào tô ('+s.served.length+'/3).':s.loaded.length===3?'Đủ nguyên liệu. Đảo trong chảo.':'Cho nguyên liệu vào chảo ('+s.loaded.length+'/3).'}
 function offer(){const s=snapshot();if(!s||!session.handoff(s))return;const g=dish.getContext('2d');g.clearRect(0,0,dish.width,dish.height);g.drawImage(s.canvas,0,180,375,275,0,0,400,293);clearFrame();render();wave()}
 function finish(){if(!session.finish())return;meals++;try{localStorage.setItem('pw.cook.meals.v1',String(meals))}catch{}render();wave()}
 function restart(){clearFrame();session.restart();error.textContent='';dish.getContext('2d').clearRect(0,0,400,300);render();wave()}
 function render(){const s=session.state;meta.textContent='Bữa đã phục vụ: '+meals;chips.forEach((c,i)=>{c.classList.toggle('current',i===['greet','cook','serve','done'].indexOf(s.phase))});actions.replaceChildren();serveButton=null;room.hidden=s.phase==='cook';station.hidden=s.phase!=='cook';dish.hidden=!['serve','done'].includes(s.phase);info.textContent='';
 if(s.phase==='greet'){speech.textContent=s.asked?'Mình thích nấm. Cho nấm vào chảo trước nhé, rồi thêm rau và cà rốt.':'Hôm nay mình muốn ăn rau xào nấm. Cậu làm cùng mình nhé?';if(!s.asked)action('Hỏi khẩu vị',()=>{session.ask();render();wave()});action('Vào bếp',()=>{session.accept();stopWave();render()},true);info.textContent='Không giới hạn thời gian. Cứ thong thả.'}
 if(s.phase==='cook'){openStation();serveButton=action('Mang món ra',offer,true);action('Bắt đầu lại',restart);if(!ready&&error.textContent)action('Thử nạp lại',()=>{clearFrame();error.textContent='';render()});sync()}
 if(s.phase==='serve'){speech.textContent=s.result.preferred?'Cậu cho nấm vào trước đúng ý mình rồi! Cảm ơn nhé.':'Đủ rau, nấm và cà rốt rồi. Lần tới mình muốn cho nấm vào trước nhé.';action('Mời bạn dùng món',finish,true);info.textContent='Phản ứng dựa trên thứ tự nạp thực tế; chưa mô phỏng ăn hay độ chín.'}
 if(s.phase==='done'){speech.textContent='Cảm ơn cậu đã chuẩn bị bữa này. Hôm khác mình lại nấu cùng nhau nhé.';action('Nấu thêm một bữa',restart,true);info.textContent='Đã lưu số bữa phục vụ trên thiết bị này.'}}
 async function prepare(){try{const q=(root.PW_NPC_WAVE_DATA||[]).find(x=>x.id==='hsk01-girl');if(!q||!root.PWNpcWaveCandidate)throw Error('Thiếu rig chào NPC');[portrait.width,portrait.height]=q.canvas;rig=await root.PWNpcWaveCandidate.prepare(q,['body','forearm','hand'].map(role=>q.parts.find(p=>p.role===role).src));if(disposed)return;stopWave();wave()}catch(e){error.textContent='Không tải được nhân vật: '+e.message}}
 panel.addEventListener('toggle',()=>{if(!panel.open){stopWave()}else if(session.state.phase==='cook'){resize();sync()}else wave()});window.addEventListener('resize',resize);window.addEventListener('pagehide',e=>{stopWave();if(!e.persisted){disposed=true;clearFrame()}});render();prepare();panel.pwSession=session;
}
root.PaperwoodCooking={createSession,mount,recipes};
function boot(){const p=document.getElementById('pw-cooking-game');if(!p)return;const start=()=>{if(p.open)mount(p)};p.addEventListener('toggle',start);start()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})(window);
