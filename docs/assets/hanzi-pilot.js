(()=>{const host=document.getElementById('pw-hanzi-pilot-mount');if(!host||host.shadowRoot)return;const root=host.attachShadow({mode:'open'});root.innerHTML="<style>\n:host{--cream:#f8e9cc;--ink:#3c3023;--red:#943f30;--green:#4a694b}*{box-sizing:border-box}:host{display:block;margin:0;background:#d4c5a6;color:var(--ink);font-family:Georgia,'Times New Roman',serif}button,a{font:inherit;cursor:pointer}button:focus-visible,a:focus-visible{outline:3px solid #d2a24b;outline-offset:3px}.shell{max-width:540px;margin:auto;background:#e6d2a7;min-height:100dvh;position:relative}.top{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;background:#efe0c4;padding:9px 13px;border-bottom:1px solid #a99168;box-shadow:0 2px 8px #3a2b261c}.brand{font-size:24px;font-weight:bold;letter-spacing:.2px}.tag{font:11px system-ui;color:#695341;border:1px solid #b99f7c;border-radius:99px;padding:5px 8px}.scene{position:relative;width:100%;aspect-ratio:941/1672;overflow:hidden;isolation:isolate}.layer{position:absolute;pointer-events:none;display:block;object-fit:fill}.environment{inset:0;width:100%;height:100%;z-index:0}.actor{z-index:2;object-fit:contain;object-position:bottom center}.occluder{z-index:3}.flag{z-index:5}.cat{z-index:5}.lamp{z-index:4;object-fit:contain;transform-origin:50% 4%;filter:brightness(.72) saturate(.8)}.lamp.lit{filter:brightness(1.2) saturate(1.1) drop-shadow(0 0 9px #ffc15caa);animation:sway 5s ease-in-out infinite}@keyframes sway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}@media(prefers-reduced-motion:reduce){.lamp.lit{animation:none}}.plaque{position:absolute;z-index:6;transform:translateX(-50%);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:1px;border:1px solid #98764c;background:#f4e5c7;color:#4b3024;box-shadow:0 2px 0 #865a36,0 4px 9px #261a1b37;border-radius:6px;padding:4px 5px;text-decoration:none;width:32%;min-height:46px;font-weight:700;line-height:1.07;text-align:center;font-size:clamp(12px,3.5vw,18px)}.plaque strong{color:var(--red);font-size:1.03em}.plaque .lesson-name{font:500 .82em system-ui}.dots{display:flex;gap:4px;margin-top:3px}.dot{height:6px;width:6px;border-radius:50%;border:1px solid #a86a55;background:transparent}.dot.full{background:#a64f3e}.dot.partial{background:linear-gradient(90deg,#a64f3e 50%,transparent 50%)}.seal{color:var(--green);font-size:11px}.gate{width:36%;min-height:40px}.gate strong{color:#456044}.gate small{font:10px system-ui;color:#6b5b40}.bottom{position:sticky;bottom:0;z-index:10;display:flex;padding:7px;gap:4px;background:#f3e4c9;border-top:1px solid #ad926e;padding-bottom:max(7px,env(safe-area-inset-bottom));}.bottom button{flex:1;border:0;background:transparent;border-radius:6px;min-height:42px;font-weight:bold;color:#5c4630;font-size:16px}.bottom .current{background:#993f30;color:#fff4de}.sheet{border:0;border-radius:18px 18px 0 0;max-width:540px;width:100%;margin:auto auto 0;padding:20px;background:#fcf3e3;color:#4b3526;box-shadow:0 -8px 60px #38281970}.sheet::backdrop{background:#1c180f55}.sheet h2{margin:0 0 8px}.sheet p{font:14px/1.5 system-ui;margin:0 0 16px;color:#645440}.sheet button,.tools button{border:1px solid #ba9c76;border-radius:8px;padding:10px 12px;background:#f7e7c9;color:#4b3526}.sheet .primary{background:#923d30;color:white;border-color:#923d30}.actions{display:flex;gap:8px;flex-wrap:wrap}.tools{font:12px/1.5 system-ui;padding:12px 14px;background:#f4e7d0}.tools summary{font-weight:600;cursor:pointer}.tools .actions{margin-top:8px}.tools button{font:12px system-ui}.notice{font-size:11px;color:#776044}.sheet-list{list-style:none;padding:0;margin:0 0 16px}.sheet-list li{padding:7px 0;border-bottom:1px solid #e1d1b7;font:13px system-ui}.sheet-list li span{float:right}.state-label{font:11px system-ui;color:#6a573d}.hidden{display:none!important}\n\n/* v2 demo refinements: 4 learning levels, integrated signboards, cat placement, gate states */\n.tools .level-editor{display:grid;gap:10px;margin-top:12px;padding-top:12px;border-top:1px dashed #c7af8a;font:12px/1.4 system-ui}\n.tools .level-row{display:grid;grid-template-columns:72px 1fr auto;gap:8px;align-items:center}\n.tools .level-row output,.tools .level-row select{font:12px system-ui}\n.tools input[type=\"range\"]{width:100%}\n.tools .mini{font-size:11px;color:#7a654a}\n.actor,.flag,.cat{transition:opacity .25s ease, transform .25s ease}\n.hidden{display:block!important;opacity:0;pointer-events:none;transform:translateY(6px) scale(.98)}\n.cat.hidden{transform:translateY(10px) scale(.94)}\n.plaque{background:transparent;border:0;box-shadow:none;padding:0;width:33%;min-height:76px;display:block}\n.plaque::before{content:'';position:absolute;left:50%;top:-8px;width:54px;height:14px;transform:translateX(-50%);background:linear-gradient(#8c6945,#6f4f31);border-radius:999px;box-shadow:inset 0 1px 0 #ccb18b,0 1px 0 #56381f}\n.plaque::after{content:'';position:absolute;left:50%;top:2px;width:2px;height:12px;transform:translateX(-50%);background:#805638;box-shadow:-18px 0 0 #805638,18px 0 0 #805638}\n.plaque-plate{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:74px;padding:10px 10px 8px;background:#f4e4c4;border:2px solid #8e6941;clip-path:polygon(6% 0,94% 0,100% 18%,100% 82%,94% 100%,6% 100%,0 82%,0 18%);box-shadow:0 3px 0 #6f4d31,0 10px 18px #37261d2b;position:relative}\n.plaque-plate::before,.plaque-plate::after{content:'';position:absolute;top:50%;width:11px;height:11px;background:#d6be93;border:1px solid #9d784e;transform:translateY(-50%) rotate(45deg)}\n.plaque-plate::before{left:6px}.plaque-plate::after{right:6px}\n.plaque strong{color:#933e30;font-size:1.12em;letter-spacing:.2px}\n.plaque .lesson-name{font:600 .8em/1.15 system-ui;color:#56442f}\n.plaque.current .plaque-plate{box-shadow:0 3px 0 #6f4d31,0 0 0 2px #f6d78f88 inset,0 0 16px #ffdc8a55,0 12px 22px #37261d33}\n.plaque.done .plaque-plate{background:#f0e2bf}\n.plaque-stars{display:flex;gap:4px;min-height:12px;margin-top:2px}\n.plaque-stars i{width:10px;height:10px;border-radius:50%;border:1px solid #a97a54;background:#e8d4b1;box-shadow:inset 0 1px 0 #fff6e8}\n.plaque-stars i.on{background:#c15340}\n.plaque .current-chip{margin-top:2px;padding:2px 6px;border-radius:999px;background:#8d5d2f;color:#fff7e3;font:700 10px/1 system-ui;letter-spacing:.2px}\n.dots{display:flex;gap:4px;margin-top:2px}.dot{height:6px;width:6px;border-radius:50%;border:1px solid #a86a55;background:transparent}.dot.full{background:#a64f3e}.dot.partial{background:linear-gradient(90deg,#a64f3e 50%,transparent 50%)}\n.flag.lesson3-extra,.flag.lesson3-stand{z-index:2}\n.gate{width:38%;min-height:96px;top:69.2%!important;background:transparent;border:0;box-shadow:none;padding:0}\n.gate-shell{position:relative;display:block;width:100%;height:96px}\n.gate-badge{position:absolute;left:50%;top:6px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;justify-content:center;width:92%;min-height:42px;padding:5px 10px 4px;background:#f1e2bf;border:2px solid #8a693f;clip-path:polygon(6% 0,94% 0,100% 22%,100% 78%,94% 100%,6% 100%,0 78%,0 22%);box-shadow:0 3px 0 #6b4a2c,0 8px 14px #2c1f1824}\n.gate-badge strong{color:#456044;font-size:1.07em}.gate-badge small{font:11px system-ui;color:#6b5b40}\n.gate-doors{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:82%;height:46px;display:flex;gap:3px;pointer-events:none}\n.gate-door{flex:1;border:2px solid #6f4d31;background:linear-gradient(#9a633d,#7e502e);box-shadow:inset 0 0 0 2px #c79660;border-radius:3px 3px 0 0;position:relative;transform-origin:top center;transition:transform .25s ease, opacity .25s ease}\n.gate-door::before{content:'';position:absolute;inset:4px;border:1px solid #d2a56f;border-top-width:2px}\n.gate.closed .gate-door.left{transform:perspective(120px) rotateY(0)}\n.gate.closed .gate-door.right{transform:perspective(120px) rotateY(0)}\n.gate.open .gate-door.left,.gate.complete .gate-door.left{transform:perspective(120px) rotateY(65deg)}\n.gate.open .gate-door.right,.gate.complete .gate-door.right{transform:perspective(120px) rotateY(-65deg)}\n.gate-ribbon,.gate-seal{position:absolute;pointer-events:none;opacity:0;transition:opacity .25s ease, transform .25s ease}\n.gate.open .gate-ribbon,.gate.complete .gate-ribbon{opacity:1}\n.gate-ribbon{left:50%;bottom:8px;transform:translateX(-50%);font-size:18px;color:#8b5d2f;letter-spacing:12px}\n.gate.complete .gate-seal{opacity:1}\n.gate-seal{right:8%;top:0;transform:rotate(9deg);background:#b44b38;color:#fff7ea;border-radius:999px;padding:5px 8px;font:700 10px/1 system-ui;box-shadow:0 2px 0 #7f3024}\n.gate.complete .gate-badge{box-shadow:0 3px 0 #6b4a2c,0 0 0 2px #f4d78488 inset,0 0 18px #f3d58066,0 10px 16px #2c1f1830}\n\n\n.shell{min-height:0;overflow:clip}.top,.bottom{position:relative}.scene{container-type:inline-size}.plaque{font-size:clamp(11px,3.6cqw,18px)}.tools{max-width:540px;margin:auto}.tools .actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.tools button,.tools select,.sheet button{min-height:44px}.tools input{min-width:0}.plaque{min-height:0}.plaque-plate{min-height:0;padding:6px 8px}.plaque .current-chip{display:none}.plaque-stars{display:none}.gate{min-height:0}.gate-shell{height:auto}.gate-badge{position:relative;left:auto;top:auto;transform:none;width:100%;min-height:34px}.gate-doors,.gate-ribbon,.gate-seal{display:none}.gate-barrier{position:absolute;z-index:3;display:flex;pointer-events:none;gap:0;overflow:hidden}.gate-barrier .gate-door{height:100%;flex:1;border-radius:0;background:repeating-linear-gradient(90deg,#9a6946 0%,#9a6946 16%,#855538 16%,#855538 17%,#aa7951 17%,#aa7951 33%);box-shadow:inset 0 0 0 2px #bd9161;transform:none!important}.gate-barrier .gate-door::before{inset:7%;border:1px solid #c19a69}.gate-barrier.open .gate-door{opacity:0}.gate-award{position:absolute;z-index:5;font:700 clamp(10px,3.4cqw,17px) Georgia,serif;display:grid;place-items:center;pointer-events:none;color:#fae7bc;background:#9f4334;border:2px solid #d2aa70;clip-path:polygon(0 0,100% 0,100% 80%,50% 100%,0 80%);text-align:center}.gate-award.hidden{display:none!important}.gate-award:not(.hidden){opacity:1}.flag.lesson3-extra,.flag.lesson3-stand{z-index:4}.cat{z-index:5}.plaque-plate{box-shadow:none}.plaque.current{filter:drop-shadow(0 0 7px #ffd78faa)}.plaque.current .plaque-plate{background:#ffe7b1}.plaque::before{width:26%;height:8px;top:-5px}.plaque::after{height:7px;top:0}.plaque .dots{margin-top:2px}.gate:disabled{cursor:default}.tools button[aria-pressed=true]{background:#465a44;color:white}\n\n/* V3: approved raster plaque; separate stage props, no doubled progress row. */\n.plaque:not(.gate){width:28%;min-height:0;padding:0;filter:none}.plaque:not(.gate)::before,.plaque:not(.gate)::after,.plaque-plate::before,.plaque-plate::after{display:none}.plaque-plate,.plaque.done .plaque-plate,.plaque.current .plaque-plate{box-sizing:border-box;aspect-ratio:206/92;min-height:0;width:100%;padding:7% 10%;gap:2px;border:0;clip-path:none;box-shadow:none;background:transparent url(\"hanzi-pilot/label-v3.webp\") center/100% 100% no-repeat}.plaque.current .plaque-plate{filter:brightness(1.08) drop-shadow(0 0 5px #ffd78f99)}.plaque .lesson-name{font-size:.73em}.plaque .current-chip,.plaque-stars{display:none}.plaque .dots{margin-top:1px;gap:3px}.plaque .dot{width:5px;height:5px}.plaque .seal{font-size:.75em}.layer.wall-prop{z-index:1}.layer.counter-prop{z-index:4;object-fit:contain;object-position:bottom center}.layer.front-actor{z-index:4}.layer.actor{object-fit:contain;object-position:bottom center}.gate{left:53%!important;top:72.4%!important;width:35%;min-height:44px}.gate-shell{height:48px}.gate-badge{top:0;background:transparent url(\"hanzi-pilot/label-v3.webp\") center/100% 100% no-repeat;border:0;box-shadow:none;clip-path:none;min-height:42px}.gate-badge small{font-size:9px}.gate-doors,.gate-ribbon,.gate-seal{display:none!important}.gate-barrier .gate-door{background:repeating-linear-gradient(90deg,#a6764d 0%,#a6764d 16%,#8e6343 16%,#8e6343 18%,#a6764d 18%,#a6764d 33%);box-shadow:none}.gate-barrier.open .gate-door{opacity:0}.gate:disabled{opacity:1}.gate.complete .gate-badge{box-shadow:none}.tools .mini{line-height:1.4}@media(prefers-reduced-motion:reduce){.layer,.gate-door,.gate-award{transition:none!important}}\n</style><details class=\"tools\" open><summary>Chế độ kiểm thử trạng thái (không lưu tiến trình thật)</summary><div class=\"actions\"><button data-preset=\"empty\">Chưa học</button><button data-preset=\"step1\">Mới bắt đầu</button><button data-preset=\"step2\">Đang học</button><button data-preset=\"step3\">Gần xong</button><button data-preset=\"ready\">Đủ điều kiện tổng ôn</button><button data-preset=\"passed\">Đã tổng ôn</button></div><p class=\"notice\">Chỉ đổi dữ liệu giả lập của bản thử. Không kết nối tài khoản, D1 hoặc SRS.</p></details><main class=\"shell\"><header class=\"top\"><span class=\"brand\">Hẻm Hanzi</span><span class=\"tag\">Bản thử v3 · nền trống</span></header><div id=\"scene\" class=\"scene\" aria-label=\"Hẻm học bài 1 đến 3\"><img class=\"layer environment\" id=\"background\" alt=\"Con hẻm giấy cắt với ba lớp học và cổng tổng ôn\"></div><nav class=\"bottom\" aria-label=\"Điều hướng\"><button class=\"current\" data-nav=\"learn\">Dạo hẻm</button><button data-nav=\"review\">Ôn tập</button><button data-nav=\"collection\">Bộ sưu tập</button></nav></main><dialog class=\"sheet\" id=\"sheet\"></dialog>";
const A={"environment": "hanzi-pilot/environment-v3.webp", "desk2": "hanzi-pilot/desk2.webp", "desk2box": [557, 706, 876, 868], "desk3": "hanzi-pilot/desk3.webp", "desk3box": [19, 983, 390, 1092], "teacher": "hanzi-pilot/teacher.webp", "boy": "hanzi-pilot/boy.webp", "girl": "hanzi-pilot/girl.webp", "boytalk": "hanzi-pilot/boytalk.webp", "girltalk": "hanzi-pilot/girltalk.webp", "visitor": "hanzi-pilot/visitor.webp", "lamp": "hanzi-pilot/lamp.webp", "cat": "hanzi-pilot/cat.webp", "flag-cn": "hanzi-pilot/flag-cn.webp", "flag-fr": "hanzi-pilot/flag-fr.webp", "flag-th": "hanzi-pilot/flag-th.webp", "flag-stand": "hanzi-pilot/flag-stand.webp", "desk1-v3": "hanzi-pilot/desk1-v3.webp", "desk2-v3": "hanzi-pilot/desk2-v3.webp", "desk3-v3": "hanzi-pilot/desk3-v3.webp", "board-v3": "hanzi-pilot/board-v3.webp", "globe-v3": "hanzi-pilot/globe-v3.webp", "ledger-v3": "hanzi-pilot/ledger-v3.webp", "brush-v3": "hanzi-pilot/brush-v3.webp", "label-v3": "hanzi-pilot/label-v3.webp"};
const W=941,H=1672; const scene=root.querySelector('#scene');root.querySelector('#background').src=A.environment;

const lessons=[
  {id:1,name:'Chào hỏi',x:234,y:180,cat:[458,486],label:'lớp chào hỏi'},
  {id:2,name:'Giới thiệu tên',x:719,y:424,cat:[492,818],label:'lớp giới thiệu tên'},
  {id:3,name:'Quốc tịch',x:206,y:680,cat:[396,1007],label:'lớp quốc tịch'}
];
const presets={
  empty:{levels:[0,0,0],review:'closed'},
  step1:{levels:[1,0,0],review:'closed'},
  step2:{levels:[4,2,0],review:'closed'},
  step3:{levels:[4,4,3],review:'closed'},
  ready:{levels:[4,4,4],review:'open'},
  passed:{levels:[4,4,4],review:'complete'}
};
let state=structuredClone(presets.step2);let recent=1;
function place(el,x,y,w,h){Object.assign(el.style,{left:(100*x/W)+'%',top:(100*y/H)+'%',width:(100*w/W)+'%',height:(100*h/H)+'%'});return el}
function raster(key,cls,x,y,w,h,lesson=0){const im=document.createElement('img');im.src=A[key];im.alt='';im.className='layer '+cls;im.dataset.lesson=lesson;im.dataset.key=key;place(im,x,y,w,h);scene.append(im);return im}
function levelOf(i){return Math.max(0,Math.min(4,Number(state.levels[i]||0)))}
function done(i){return levelOf(i)>=4}
function started(i){return levelOf(i)>0}
function allDone(){return state.levels.every(v=>v>=4)}
function nearestActiveLesson(){return recent!==null&&levelOf(recent)>0&&levelOf(recent)<4?recent:null}

const item0_0=raster("teacher","actor",104,317,76,186,1);
const item0_1=raster("board-v3","wall-prop",193,303,194,97,1);
const item0_2=raster("girl","actor front-actor",224,397,59,141,1);
const item0_3=raster("boy","actor front-actor",317,397,53,142,1);
const item1_0=raster("boytalk","actor",601,593,90,208,2);
const item1_1=raster("ledger-v3","counter-prop",686,692,78,55,2);
const item1_2=raster("girltalk","actor",762,595,87,207,2);
const item1_3=raster("brush-v3","counter-prop",838,670,28,57,2);
const item2_0=raster("visitor","actor",46,820,62,170,3);
const item2_1=raster("globe-v3","counter-prop",154,869,70,104,3);
const item2_2=raster("flag-cn","counter-prop",254,931,36,25,3);
const item2_3=raster("flag-fr","counter-prop",298,931,36,25,3);
const item2_4=raster("flag-th","counter-prop",342,931,36,25,3);
const item2_5=raster("flag-stand","counter-prop",240,926,29,49,3);
const item2_6=raster("flag-stand","counter-prop",284,926,29,49,3);
const item2_7=raster("flag-stand","counter-prop",328,926,29,49,3);
raster('desk1-v3','occluder',147,439,216,77);
raster('desk2-v3','occluder',603,711,273,107);
raster('desk3-v3','occluder',43,969,341,102);
const cat=raster('cat','actor cat',396,1007,31,45,0);
const lamps=[raster('lamp','lamp',24,281,36,89,1),raster('lamp','lamp',900,541,36,89,2),raster('lamp','lamp',12,799,36,89,3),raster('lamp','lamp',295,1224,40,99,4),raster('lamp','lamp',647,1224,40,99,4)];
const buttons=[];
for(const l of lessons){
  const b=document.createElement('button');
  b.type='button';
  b.className='plaque';
  b.style.left=100*l.x/W+'%';
  b.style.top=100*l.y/H+'%';
  b.dataset.lessonLink=l.id;
  b.onclick=()=>openLesson(l.id);
  scene.append(b);
  buttons.push(b);
}
const gate=document.createElement('button');
gate.type='button';
gate.className='plaque gate';
gate.style.left='56%';
gate.style.top='69.7%';
gate.onclick=()=>openGate();
scene.append(gate);
const barrier=document.createElement('div');barrier.className='gate-barrier';barrier.innerHTML='<span class="gate-door left"></span><span class="gate-door right"></span>';place(barrier,373,1275,245,223);scene.append(barrier);
const award=document.createElement('div');award.className='gate-award hidden';award.textContent='已复习';place(award,308,1354,54,86);scene.append(award);

const lessonSprites=[[{el:item0_0,threshold:1},{el:item0_1,threshold:2},{el:item0_2,threshold:3},{el:item0_3,threshold:4}],[{el:item1_0,threshold:1},{el:item1_1,threshold:2},{el:item1_2,threshold:3},{el:item1_3,threshold:4}],[{el:item2_0,threshold:1},{el:item2_1,threshold:2},{el:item2_2,threshold:3},{el:item2_3,threshold:4},{el:item2_4,threshold:4},{el:item2_5,threshold:3},{el:item2_6,threshold:4},{el:item2_7,threshold:4}]];
function plaqueHtml(i){
  const lv=levelOf(i), l=lessons[i], current=nearestActiveLesson()===i;
  const dots=Array.from({length:4},(_,n)=>`<i class="dot ${n<lv?'full':''}"></i>`).join('');
  const stars=Array.from({length:4},(_,n)=>`<i class="${n<lv?'on':''}"></i>`).join('');
  return `<span class="plaque-plate"><strong>Bài ${l.id}${done(i)?' <span class="seal">✓</span>':''}</strong><span class="lesson-name">${l.name}</span><span class="dots" aria-hidden="true">${dots}</span>${current?'<span class="current-chip">Đang học</span>':''}</span>`;
}
function lessonStatusLabel(i){const lv=levelOf(i); return lv===0?'chưa học':lv===4?'hoàn thành':`đang học mức ${lv}/4`}
function renderGate(){
  const mode=allDone()?(state.review==='complete'?'complete':'open'):'closed';
  gate.className='plaque gate '+mode;barrier.classList.toggle('open',mode==='complete');award.classList.toggle('hidden',mode!=='complete');gate.disabled=mode==='closed';
  gate.innerHTML=`<span class="gate-shell"><span class="gate-badge"><strong>Tổng ôn 1${state.review==='complete'?' ✓':''}</strong><small>${mode==='complete'?'Đã vượt qua':mode==='open'?'Sẵn sàng tổng ôn':'Cửa còn đóng'}</small></span><span class="gate-doors"><span class="gate-door left"></span><span class="gate-door right"></span></span><span class="gate-ribbon" aria-hidden="true">✦ ✦ ✦</span><span class="gate-seal">Đã ôn</span></span>`;
  gate.setAttribute('aria-label',`Tổng ôn 1, ${mode==='closed'?'chưa mở':mode==='open'?'đã mở':'đã hoàn thành'}`);
}
function render(){
  buttons.forEach((b,i)=>{
    b.classList.toggle('current', nearestActiveLesson()===i);
    b.classList.toggle('done', done(i));
    b.innerHTML=plaqueHtml(i);
    b.setAttribute('aria-label',`Bài ${i+1}, ${lessons[i].name}, ${lessonStatusLabel(i)}`);
  });
  lessonSprites.forEach((items,lessonIndex)=>{
    const lv=levelOf(lessonIndex);
    items.forEach(({el,threshold})=>el.classList.toggle('hidden', lv<threshold));
  });
  lamps.forEach(l=>{
    const li=Number(l.dataset.lesson)-1;
    const on=li===3 ? (state.review==='open'||state.review==='complete'||allDone()) : (nearestActiveLesson()===li||done(li));
    l.classList.toggle('lit',on);
  });
  const current=nearestActiveLesson();
  if(current==null){cat.classList.add('hidden')} else {
    const [x,y]=lessons[current].cat; place(cat,x,y,31,45); cat.classList.remove('hidden'); cat.setAttribute('aria-label',`Mèo đang ngồi trước ${lessons[current].label}`)
  }
  renderGate();
  updateControls();
}

const dlg=root.querySelector('#sheet');
const activityNames=['Nhận mặt bộ thủ','Ráp chữ','Nhận mặt chữ','Ráp từ'];
function show(html){dlg.innerHTML=html+'<div class="actions"><button onclick="this.closest(&quot;dialog&quot;).close()">Quay lại hẻm</button></div>';dlg.querySelector('button:last-child').onclick=()=>dlg.close();dlg.showModal()}
function openLesson(n){const i=n-1, lv=levelOf(i), l=lessons[i]; show(`<h2>Bài ${n} · ${l.name}</h2><p>Demo mới dùng 4 mức đang học. Mỗi mức thêm một yếu tố vào cảnh thay vì bung full state ngay.</p><ul class="sheet-list">${activityNames.map((a,idx)=>`<li>${a}<span>${idx<lv?idx===3&&lv===4?'Hoàn thành':'Đã mở':'Chưa mở'}</span></li>`).join('')}</ul><p class="state-label">Trạng thái hiện tại: ${lessonStatusLabel(i)}.</p>`)}
function openGate(){const mode=allDone()?(state.review==='complete'?'complete':'open'):'closed';show(`<h2>Tổng ôn 1</h2><p>${mode==='closed'?'Cổng còn đóng. Hoàn thành đủ Bài 1–3 để mở.':mode==='open'?'Đã đủ điều kiện vào tổng ôn. Cửa sẽ mở khi hoàn thành.':'Tổng ôn đã hoàn thành; cổng mở và có dấu mốc thành tựu.'}</p>`)}

root.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>{state=structuredClone(presets[b.dataset.preset]);recent=state.levels.findIndex(v=>v>0&&v<4);if(recent<0)recent=null;render()});
root.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{if(b.dataset.nav==='learn'){root.querySelector('.top').scrollIntoView({block:'start'});return}show(`<h2>${b.textContent}</h2><p>Màn hình gốc của ứng dụng sẽ tiếp tục được sử dụng khi tích hợp. Bản thử chỉ kiểm tra cảnh Dạo hẻm.</p>`)});
const tools=root.querySelector('.tools');
tools.insertAdjacentHTML('beforeend', `<div class="level-editor"><div class="mini">Chỉnh từng bài để xem đủ 4 mức “đang học”.</div>${lessons.map((l,i)=>`<label class="level-row"> <span>Bài ${l.id}</span><input type="range" min="0" max="4" step="1" value="${state.levels[i]}" data-level="${i}"><output id="lv-${i}">${state.levels[i]}/4</output></label>`).join('')}<label class="level-row"><span>Tổng ôn</span><select id="review-state"><option value="closed">Đóng</option><option value="open">Mở</option><option value="complete">Đã ôn</option></select><span class="mini">cổng</span></label></div>`);
const sliders=[...tools.querySelectorAll('[data-level]')];
const reviewSelect=tools.querySelector('#review-state');
sliders.forEach(sl=>sl.addEventListener('input',e=>{const i=Number(sl.dataset.level);state.levels[i]=Number(sl.value);if(levelOf(i)>0&&levelOf(i)<4)recent=i;else if(recent===i)recent=null;if(!allDone())state.review='closed';else if(state.review!=='complete')state.review='open';render()}));
reviewSelect.addEventListener('change',()=>{state.review=allDone()?reviewSelect.value:'closed';render()});
function updateControls(){sliders.forEach((sl,i)=>{sl.value=String(levelOf(i)); tools.querySelector('#lv-'+i).value=`${levelOf(i)}/4`}); reviewSelect.value=state.review;reviewSelect.disabled=!allDone();root.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',String(JSON.stringify(presets[b.dataset.preset])===JSON.stringify(state))))}
render();

})();
