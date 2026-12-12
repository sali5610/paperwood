/* Paperwood Landscape Integration v0.10: registered side returns and connected hillside + shared cooking focus, owner-approved static Terrain03 + existing approved rasters. */
(function(g){'use strict';
const VERSION='0.12.0',W=2480,H=1770, clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
const kit={sky:'land-sky-001',far:'land-far-mountains-001',mid:'land-mid-hills-001',fore:'land-foreground-001',water:'water-surface-001',yard:'terrain-courtyard-001',slope:'terrain-slope-001',cliff:'terrain-cliff-001',stairs:'terrain-stairs-001',low:'terrain-bank-low-001',high:'terrain-bank-high-001',tree:'general-tree-001',tree2:'general-tree-002',table:'table-001',kettle:'general-market-home-kettle-001',cup:'general-market-home-cup-001',wok:'general-market-home-wok-001',steamer:'general-market-home-steamer-001',ledger:'ledger',actor:'actor',roof:'roof-001',column:'general-column-001',wall:'general-wall-001',beam:'general-beam-002',floor:'general-floor-001',window:'general-window-001',door:'general-door-003',tree3:'general-tree-003',tree4:'general-tree-004',roof8:'roof-008',roof10:'roof-010',awning:'general-awning-004',rail:'general-railing-002',cliffA:'terrain03-cliff-west',cliffB:'terrain03-cliff-east',integrated:'terrain03-landing-stair-integrated',deep:'terrain03-landing-deep',diag:'terrain03-stair-diagonal',short:'terrain03-stair-short',slopeLong:'terrain03-slope-long',bankRocks:'terrain03-bank-rocks',bankRecess:'terrain03-bank-recess',slopeLow:'terrain03-slope-low',slopeHigh:'terrain03-slope-high',stall:'terrain03-market-stall',woodRail:'terrain03-rail'};
const clouds=Array.from({length:3},(_,i)=>'land-cloud-00'+(i+1)), ripples=Array.from({length:17},(_,i)=>'water-ripple-'+String(i+1).padStart(3,'0'));
// World coordinates are registered projected pixel anchors, z is independent relative elevation. No metric claims.
const points=[["bend-b", 110, 1090, 90], ["bank", 530, 1485, 0], ["market-east", 850, 1500, 0], ["market-west", 165, 1490, 0], ["lower-square", 350, 1490, 0], ["kitchen", 610, 1455, 0], ["foot-b", 380, 1490, 0], ["b1", 330, 1435, 20], ["b2", 260, 1370, 40], ["b3", 155, 1270, 60], ["b4", 55, 1165, 80], ["top-b", 183, 1015, 100], ["low-west", 240, 1008, 100], ["low-center", 475, 1000, 100], ["low-east", 630, 990, 100], ["market-door", 245, 985, 100], ["mid-square", 505, 976, 100], ["stair-approach", 575, 957, 100], ["foot", 610, 927, 100], ["step1", 653, 879, 120], ["step2", 697, 835, 140], ["step3", 747, 790, 160], ["step4", 805, 735, 180], ["top", 909, 655, 200], ["upper-center", 480, 628, 200], ["upper-west", 220, 630, 200], ["study", 340, 615, 200], ["upper-east", 838, 632, 200], ["home-door", 760, 606, 200], ["upper-square", 565, 620, 200]];
points.push(...[["market-lane",827,1025,100],["turn",1095,1002,100],["gate",1200,955,100],["gate-exit",1200,870,100],["pass",1400,870,100],["orchard",1570,907,100],["lotus",1790,1000,100],["village2",2030,1025,100],["garden",2270,960,100],["mill",1910,1048,100],["wharf",1690,1020,100]]);
const nodes=points.map(([id,x,sy,z])=>({id,x,y:sy+z,z})),by=Object.fromEntries(nodes.map(n=>[n.id,n]));const edges=[["bank", "market-east"], ["bank", "market-west"], ["bank", "lower-square"], ["bank", "kitchen"], ["market-west", "lower-square"], ["lower-square", "foot-b"], ["market-west", "foot-b"], ["foot-b", "b1"], ["b1", "b2"], ["b2", "b3"], ["b3", "b4"], ["b4", "bend-b"], ["bend-b", "top-b"], ["top-b", "low-west"], ["low-west", "low-center"], ["low-center", "low-east"], ["low-west", "market-door"], ["low-center", "mid-square"], ["mid-square", "low-east"], ["low-east", "stair-approach"], ["stair-approach", "foot"], ["foot", "step1"], ["step1", "step2"], ["step2", "step3"], ["step3", "step4"], ["step4", "top"], ["top", "upper-east"], ["upper-center", "upper-west"], ["upper-west", "study"], ["upper-center", "study"], ["upper-center", "upper-east"], ["upper-east", "home-door"], ["upper-center", "upper-square"], ["upper-square", "upper-east"]].map(([a,b])=>[a,b,by[a].z===by[b].z?'level':'stairs']);
edges.push(...[["low-east","market-lane"],["market-lane","turn"],["turn","gate"],["gate","gate-exit"],["gate-exit","pass"],["pass","orchard"],["orchard","lotus"],["lotus","village2"],["village2","garden"],["village2","mill"],["mill","wharf"]].map(([a,b])=>[a,b,'level']));
const project=n=>[n.x,n.y-n.z];
const stations={kitchen:{id:'kitchen',label:'Bếp',x:610,y:1390,approach:'kitchen',anchorAsset:kit.kettle,kind:'shared-cooking-engine'},study:{id:'study',label:'Bàn học',x:340,y:565,approach:'study',anchorAsset:kit.ledger,kind:'hanzi'}};
// Terrain is registered before architecture. Unchanged raster aspect ratios. Side slopes overlap the main hillside, not floating islands.
const statics=[
 // Side terrain overlaps from back to front with native proportions; no giant texture slab.
 // Backing strips are behind all exposed cliff faces and close the accidental sky gaps.
 ['west-back-01',kit.slope,-1000,390,1350,4,-40],
 ['east-back-01',kit.slope,660,390,1350,4,-39],
 ['west-back-02',kit.slope,-1000,595,1350,4,-38],
 ['east-back-02',kit.slope,660,595,1350,4,-37],
 ['west-back-03',kit.slope,-1000,800,1350,4,-36],
 ['east-back-03',kit.slope,660,800,1350,4,-35],
 ['west-back-04',kit.slope,-1000,1005,1350,4,-34],
 ['east-back-04',kit.slope,660,1005,1350,4,-33],
 ['west-back-05',kit.slope,-1000,1210,1350,4,-32],
 ['east-back-05',kit.slope,660,1210,1350,4,-31],
 ['west-ridge',kit.slope,-790,420,1030,4,-24],
 ['east-ridge',kit.slope,780,430,1050,4,-23],
 ['west-upper-back',kit.slopeHigh,-740,480,860,4,-22],
 ['east-upper-back',kit.slopeLong,810,460,900,4,-21],
 ['west-cliff',kit.cliffA,-820,660,990,4,-20],
 ['east-cliff',kit.cliffB,850,660,940,4,-19],
 ['west-mid-slope',kit.slopeLow,-860,790,1020,4,-18],
 ['east-mid-slope',kit.slopeHigh,820,820,960,4,-17],
 ['west-middle',kit.cliffB,-850,980,1030,4,-16],
 ['east-middle',kit.cliffA,850,1010,940,4,-15],
 ['west-low-slope',kit.slopeLong,-820,1090,980,4,-14],
 ['east-low-slope',kit.slopeLow,800,1120,1000,4,-13],
 ['west-low',kit.cliffA,-760,1320,920,4,-12],
 ['east-low',kit.cliffB,850,1320,940,4,-11],
 ['west-bank',kit.low,-790,1480,990,5,-10],
 ['east-bank',kit.low,800,1480,1000,5,-9.5],
 ['back-hillside',kit.slope,-115,410,1230,4,-9.25],
 ['upper-backing',kit.yard,-155,390,1310,4,-9],
 ['upper-cliff',kit.cliffA,-135,610,1300,4,0],
 ['upper-landing',kit.deep,-100,470,1200,4,1],
 ['middle-backing',kit.yard,-160,805,1320,4,2],
 ['middle-cliff',kit.cliffB,-145,1030,1300,4,3],
 ['lower-bank',kit.low,-150,1495,1300,5,4],
 ['lower-landing',kit.deep,-125,1350,1250,4,5],
 ['left-rocks',kit.bankRocks,-145,1525,510,5,6],
 ['right-rocks',kit.bankRecess,670,1520,480,5,7],
 ['middle-landing-stair',kit.integrated,-70,850,1110,4,8],
 ['upper-stairs',kit.diag,480,630,540,4,9],
 ['east-fill',kit.slope,825,435,2340,4,9.8],
 ...[385,535,685,835,985].map((y,i)=>['east-hill-'+i,kit.slope,1370,y,1840,4,10+i]),
 ['lotus-bank',kit.low,1420,1290,1510,5,17.5],
 ['lotus-meadow',kit.slopeLong,1380,890,1490,4,16],
 
 ['garden-base',kit.deep,1440,737,1440,4,18],
 ['sen-square',kit.deep,908,765,2260,4,19],
 ['pass-floor',kit.deep,650,902,850,4,20]
];
const objects=[
 ...[
 ['sen-edge','land03-broadleaf-tree',2420,1120,230],
 ['pass-bamboo','land03-bamboo',1065,820,195],
 
 ['west-wall','land03-stone-wall',1000,941,231],
 ['east-wall','land03-stone-wall',1400,947,230],
 ['pass-arch','general-arch-002',1200,955,300],
 ['pass-pines',kit.tree2,1370,790,185],
 
 ['pass-grass','land03-grass-cluster',1310,1046,86],
 ['far-paddy','land03-rice-paddy',1830,713,575],
 ['grove','land03-orange-tree',1480,814,167],
 ['sen-home', 'lw-house-upper-home',1665,838,331],
 ['sen-willow','land03-willow',1870,873,204],
 ['sen-farm','land03-straw-hut',2280,835,213],
 ['sen-garden','land03-vegetable-trellis',2140,914,344],
 ['sen-bamboo','land03-bamboo',2455,912,228],
 ['sen-pond','land03-lotus-pond',1750,1340,565],
 ['sen-mill','land03-waterwheel',2010,1346,204],
 ['sen-shore','land03-golden-reeds',1530,1350,105],

 ['sen-flowers','land03-white-flowers',2350,1060,118]
 ].map(([id,asset,x,y,w])=>({id,asset,x,y,w,depth:y,tier:100,occluder:true})),
 {id:'west-bamboo',asset:'land03-bamboo',x:-95,y:715,w:226,depth:715,tier:200},
 {id:'west-outcrop',asset:'land03-rock-cluster',x:90,y:827,w:205,depth:827,tier:100},
 {id:'west-grass',asset:'land03-grass-cluster',x:178,y:834,w:74,depth:834,tier:100},
 {id:'east-outcrop',asset:'land03-rock-cluster',x:946,y:1210,w:265,depth:1210,tier:0},
 {id:'east-bloom',asset:'land03-white-flowers',x:841,y:1217,w:90,depth:1217,tier:0},
 {id:'bank-reeds',asset:'land03-golden-reeds',x:92,y:1575,w:130,depth:1575,tier:0},
 {id:'upper-tree',asset:kit.tree4,x:70,y:600,w:305,depth:600,tier:200},
 {id:'study-table',asset:kit.table,x:340,y:610,w:172,depth:610,tier:200,station:'study'},
 {id:'study-book',asset:kit.ledger,x:340,y:527,w:80,depth:610.1,tier:200,station:'study'},
 {id:'upper-tree2',asset:kit.tree3,x:552,y:605,w:140,depth:605,tier:200},
 {id:'upper-right-tree',asset:kit.tree,x:1090,y:570,w:250,depth:560,tier:200,occluder:true},
 {id:'middle-left-tree',asset:kit.tree,x:-20,y:995,w:270,depth:995,tier:100,occluder:true},
 {id:'mid-tree',asset:kit.tree3,x:480,y:959,w:156,depth:959,tier:100,occluder:true},
 {id:'right-tree',asset:kit.tree4,x:1100,y:1300,w:250,depth:1300,tier:100},
 {id:'market-stall',asset:kit.stall,x:835,y:980,w:250,depth:980,tier:100,occluder:true},
 {id:'upper-rail',asset:kit.woodRail,x:530,y:640,w:150,depth:640,tier:200,occluder:true},
 {id:'middle-rail',asset:kit.woodRail,x:660,y:997,w:185,depth:997,tier:100,occluder:true},
 {id:'kitchen-table',asset:kit.table,x:610,y:1442,w:205,depth:1442,tier:0,station:'kitchen'},
 {id:'kitchen-kettle',asset:kit.kettle,x:560,y:1344,w:62,depth:1442.1,tier:0,station:'kitchen'},
 {id:'kitchen-cup',asset:kit.cup,x:635,y:1344,w:40,depth:1442.2,tier:0,station:'kitchen'},
 {id:'kitchen-steamer',asset:kit.steamer,x:688,y:1344,w:67,depth:1442.3,tier:0,station:'kitchen'},
 {id:'lower-tree',asset:kit.tree4,x:-10,y:1480,w:235,depth:1480,tier:0},
 {id:'lower-pine',asset:kit.tree2,x:995,y:1510,w:300,depth:1510,tier:0}
];
const buildings=[
 ['school',356,625,380,200],['upper-home',764,598,332,200],
 ['middle-home',259,970,416,100],['kitchen-bay',631,1455,488,0]
].map(([id,x,y,w,tier])=>({id,asset:'lw-house-'+id,x,y,w,tier,depth:y-50,occluder:true,view:'shallow-right',pivot:[.5,1]}));
const manifest={version:VERSION,id:'living-world',bounds:[W,H],camera:{xx:1,xy:0,yx:0,yy:1,zx:0,zy:-1},nodes,edges,stations,statics,objects:[...objects,...buildings],art:'owner-approved static Terrain03 + approved Landscape 01/02 V2 and props; provisional scene registration',limitations:['graph-only traversal','three elevation tiers; side-return registration and terrain joins provisional','riverbank contains baked water','no full walk rig','existing cooking engine mounted without duplication; study is local quiz only','ledger detached-alpha view mask; source unchanged','water backing is a covered raster, not a certified seamless tile; houses are static visual assemblies, not collision volumes']};
async function mount(host,base=''){if(host.dataset.ready)return;host.dataset.ready='loading';const root=host.attachShadow({mode:'open'});root.innerHTML=`<style>
:host{display:block;color:#493f31;font:14px system-ui}*{box-sizing:border-box}button{font:inherit;min-height:44px;padding:8px 12px;border:1px solid #c8b89a;border-radius:8px;background:#fbf5e5;color:#493f31;cursor:pointer}button:focus-visible,canvas:focus-visible{outline:3px solid #c28a46;outline-offset:2px}button[aria-pressed=true]{background:#52674d;color:white}button:disabled{opacity:.5;cursor:default}.shell{max-width:1200px;margin:auto}h3{font:25px Georgia;margin:0 0 5px}.muted{font-size:12px;color:#746654;line-height:1.5}.toolbar,.dest{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:9px 0}.dest button{flex:1}.view{position:relative;max-width:940px;margin-inline:auto;border-radius:9px;overflow:hidden;background:#dce6db}.view canvas{display:block;width:100%;height:clamp(480px,80dvh,840px);touch-action:none;cursor:grab}.status{min-height:36px;padding:7px 0}.inspector{padding:8px 0}.inspector label{display:inline-flex;align-items:center;gap:5px;padding:6px 10px 6px 0}.inspector input{width:17px;height:17px}.focus{margin:0;border:0;width:100%;max-width:none;height:100%;max-height:none;height:100dvh;background:#f4ead6;color:#493f31;padding:max(14px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left));overflow:auto}.focus::backdrop{background:#39362f}.focus-inner{max-width:920px;min-height:calc(100% - 8px);margin:auto;display:flex;flex-direction:column;gap:14px}.fhead{display:flex;justify-content:space-between;gap:12px;align-items:center}.fhead h2{font:26px Georgia;margin:0}.fstage{flex:1;min-height:180px;display:flex;align-items:center;justify-content:center;background:#e8ddc5;border-radius:10px;padding:12px;overflow:hidden}.fstage canvas{width:100%;height:clamp(180px,35dvh,390px);object-fit:contain}.quiz{display:grid;gap:10px}.choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.choice{min-width:0;display:grid;gap:6px;justify-items:center;padding:10px 5px;min-height:80px}.choice img{width:100%;height:clamp(55px,13dvh,120px);object-fit:contain}.glyph{font-size:52px;line-height:1.2}.prompt{font-size:19px;font-weight:600}.answer{min-height:22px;font-size:14px}.correct{color:#385a3d}.wrong{color:#963d2d}.progress{height:6px;background:#d5c9ae;border-radius:99px;overflow:hidden}.progress>div{height:100%;background:#607653}.footnote{font-size:12px;color:#746654}.station-chip{position:absolute;display:none}@media(max-width:600px){.view canvas{height:clamp(480px,76dvh,760px)}.toolbar button{flex:1;white-space:nowrap;padding:8px 6px}.dest button{min-width:90px}.choices{gap:5px}.choice{font-size:12px}.fhead h2{font-size:23px}}
.review{margin:0;padding:0;border:none;width:100vw;height:100dvh;max-width:none;max-height:none;overflow:hidden;background:#dce6db}.review .view,.review .view canvas{height:100%;width:100%;max-width:none;border-radius:0}.review nav{position:absolute;left:50%;transform:translateX(-50%);bottom:max(16px,env(safe-area-inset-bottom));display:flex;gap:5px;white-space:nowrap}.review button{background:#322d25ed;color:#fff8df;border:0;min-height:44px;padding:0 13px;border-radius:22px}.review .leave{position:absolute;right:12px;top:max(14px,env(safe-area-inset-top));width:44px;font-size:22px}.review.clean nav,.review.clean .leave{display:none}</style><div class="shell"><h3>Living World · V12 · Làng chợ & Làng Sen</h3><div class="muted">Từ sân giữa, đi qua chợ và cổng ngói tới Làng Sen. Chạm cổng để sang làng bên.</div><div class="toolbar"><button class="expand">⛶ Toàn màn hình</button><button data-a="overview">Toàn cảnh</button><button data-a="explore">Khám phá</button><button data-a="follow" aria-pressed="false">Theo nhân vật</button><button data-a="minus" aria-label="Thu nhỏ">−</button><button data-a="plus" aria-label="Phóng to">+</button></div><div class="view"><canvas tabindex="0" aria-label="Cảnh bờ sông. Kéo hai trục, pinch zoom, chạm bếp hoặc bàn học để vào focus."></canvas></div><div class="status" role="status">Đang nạp artwork…</div><div class="dest"><button data-go="village2">Làng 2 · Làng Sen</button><button data-go="gate">Cổng làng</button><button data-go="wharf">Ngắm ao sen</button><button data-go="bank">Bờ sông</button><button data-go="upper-center">Sân cao</button><button data-go="low-center">Sân giữa</button><button data-go="market-west">Xóm ven sông</button><button data-focus="kitchen">Bếp</button><button data-focus="study">Bàn học</button></div><div class="muted">Chạm vật thể để tiến tới, zoom cận và vào mini-game. Kéo tự do X/Y. Nhân vật đi trên đường đã đăng ký.</div><details class="inspector"><summary>Inspector &amp; export</summary><div class="layer-controls"></div><label><input type="checkbox" data-guide>Đường đi / cao độ</label><label><input type="checkbox" data-motion checked>Mây, gợn nước</label><button data-a="png">Xuất PNG</button> <button data-a="json">Xuất scene JSON</button> <button data-a="reset">Reset vị trí</button></details></div><dialog class="focus" aria-label="Focus mode"><div class="focus-inner"><div class="fhead"><h2></h2><button data-close aria-label="Thoát focus">Quay lại</button></div><div class="progress"><div></div></div><div class="fstage"><canvas></canvas></div><div class="quiz"></div><div class="footnote">Bài nhận biết chữ trong pilot; chưa nối tiến trình Hẻm Hanzi.</div></div></dialog><dialog class="review" aria-label="Xem toàn màn hình"><nav><button data-walk="low-center">Làng chợ</button><button data-walk="gate">Cổng</button><button data-walk="village2">Làng Sen</button><button class="hidebar" title="Chạm cảnh để hiện lại">Ẩn</button></nav><button class="leave" aria-label="Đóng">×</button></dialog>`;
const c=root.querySelector('.view canvas'),ctx=c.getContext('2d'),status=root.querySelector('.status'),dialog=root.querySelector('dialog'),fCanvas=root.querySelector('.fstage canvas'),quiz=root.querySelector('.quiz');let im={};const entries=[...(g.PW_GENERAL_GATES||[]),...(g.PW_HOUSES||[]),...(g.PW_TERRAIN03||[]),...(g.PW_LANDSCAPE_01||[]),...(g.PW_LANDSCAPE_03||[]),...(g.PW_LANDSCAPE_02||[]),...(g.PW_GENERAL_TREES||[]),...(g.PW_GENERAL_MARKET_HOME||[]),...(g.PW_GENERAL_COLUMNS||[]),...(g.PW_GENERAL_WALLS||[]),...(g.PW_GENERAL_BEAMS||[]),...(g.PW_GENERAL_FLOORS||[]),...(g.PW_GENERAL_WINDOWS||[]),...(g.PW_GENERAL_DOORS||[]),...(g.PW_GENERAL_ROOFS||[]),...(g.PW_GENERAL_AWNINGS||[]),...(g.PW_GENERAL_RAILINGS||[])];let src=Object.fromEntries(entries.map(a=>[a.id,a.parts?.[0]?.src]));for(const id of [kit.table,kit.roof])src[id]=(g.PWHD09_DATA||[]).find(a=>a.id===id)?.part?.src;Object.assign(src,g.PW_SEN_HD);src.actor=base+'hanzi-pilot/boy.webp';src.ledger=base+'hanzi-pilot/ledger-v3.webp';const needs=new Set([...statics.map(r=>r[1]),...buildings.map(o=>o.asset),...objects.map(o=>o.asset),...Object.values(kit),...clouds,...ripples]);try{await Promise.all([...needs].map(async id=>{if(!src[id])throw Error('Thiếu preview '+id);const img=new Image();img.src=src[id];await img.decode();im[id]=img}));// The old pilot ledger has a detached fragment at its right edge; remove only disconnected alpha components in this view, never rewrite source.
const clean=document.createElement('canvas'),orig=im.ledger;clean.width=orig.naturalWidth;clean.height=orig.naturalHeight;const cg=clean.getContext('2d',{willReadFrequently:true});cg.drawImage(orig,0,0);const pix=cg.getImageData(0,0,clean.width,clean.height),cw=clean.width,ch=clean.height,seen=new Uint8Array(cw*ch);let largest=[];for(let i=0;i<seen.length;i++){if(seen[i]||pix.data[i*4+3]<96)continue;let queue=[i];seen[i]=1;for(let j=0;j<queue.length;j++){const k=queue[j],x=k%cw;for(const v of [x>0?k-1:-1,x<cw-1?k+1:-1,k-cw,k+cw])if(v>=0&&v<seen.length&&!seen[v]&&pix.data[v*4+3]>=96){seen[v]=1;queue.push(v)}}if(queue.length>largest.length)largest=queue}const keep=new Uint8Array(seen.length);for(const k of largest){const x=k%cw,y=Math.floor(k/cw);for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(x+dx>=0&&x+dx<cw&&y+dy>=0&&y+dy<ch)keep[(y+dy)*cw+x+dx]=1}for(let i=0;i<keep.length;i++)if(!keep[i])pix.data[i*4+3]=0;cg.putImageData(pix,0,0);const derived=new Image();derived.src=clean.toDataURL();await derived.decode();im.ledger=derived;
if(!g.PWLivingWorld||!g.dijkstra)throw Error('Thiếu camera/pathfinding')}catch(e){status.textContent=e.message;host.dataset.ready='error';return}
const nav=g.PWLivingWorld.graph(nodes,edges),hidden=new Set();const groupNames=['','Trời & mây','Núi xa','Đồi trung cảnh','Terrain & nhân vật','Sông & bờ sông','Tiền cảnh'];let w=1,h=1,cam=null,follow=false,guides=false,motion=true,mode='overview',phase='world',current='bank',actor={...by.bank},route=[],seg=null,targetFocus=null,snapshot=null,transition=null,raf=0,last=0,clock=0,visible=true,disposed=false,focusId=null;const reduce=g.matchMedia('(prefers-reduced-motion: reduce)').matches,progress={kitchen:0,study:0};let lastFeedback='';
function say(s){status.textContent=s||'Cao độ '+Math.round(actor.z)+' · '+(mode==='overview'?'Toàn cảnh':mode==='follow'?'Theo nhân vật':'Khám phá')}
function getRows(){const rows=[];const add=(id,asset,group,space,x,y,width,opts={})=>{const img=im[asset];rows.push({id,asset,group,space,x,y,w:width,h:width*img.naturalHeight/img.naturalWidth,...opts})};
 // viewport-wide atmosphere with independent layers and bounded overscan; world background y follows camera slowly.
 add('sky',kit.sky,1,'sky',0,0,0);add('water',kit.water,5,'water',0,0,0);clouds.forEach((id,i)=>add('cloud-'+i,id,1,'cloud',[-.22,.38,.86][i],[.05,.15,.08][i],[.46,.28,.4][i],{parallax:.08+i*.02,phase:i*2.4}));add('far',kit.far,2,'ridge',0,0,0,{parallax:.16,base:365});add('mid',kit.mid,3,'ridge',0,0,0,{parallax:.36,base:390});
 // River surface first as backing; don't move the baked bank water.
 ripples.forEach((id,i)=>add('ripple-'+i,id,5,'world',((i*217+90)%1550)-100,1570+(i%4)*27,35+(i%5)*12,{drift:true,phase:i*.73}));
 for(const [id,asset,x,y,width,group,depth] of statics)add(id,asset,group,'world',x,y,width,{depth});
 const [ax,ay]=project(actor);const ordered=[...objects,...buildings].map(o=>({...o,sort:o.depth}));ordered.push({id:'actor',asset:kit.actor,x:ax,y:ay,w:52,sort:ay,tier:actor.z});ordered.sort((a,b)=>a.sort-b.sort);for(const o of ordered){const i=im[o.asset],hh=o.h||o.w*i.naturalHeight/i.naturalWidth;add(o.id,o.asset,4,'world',o.x-o.w/2,o.y-hh,o.w,{h:hh,station:o.station,occluder:o.occluder,planar:o.planar})}add('foreground',kit.fore,6,'foreground',0,0,0);return rows;
}
function horizon(){return clamp(cam.screen(0,420)[1],h*.28,h*.45)}
function screenRect(r,t=clock){const img=im[r.asset];if(r.space==='sky'){const iw=img.naturalWidth-8,ih=img.naturalHeight-8,f=Math.max(w/iw,h*.68/ih)*1.04;return [(w-iw*f)/2,0,iw*f,ih*f]}
 if(r.space==='ridge'){const rw=Math.max(w*1.65,W*cam.scale*1.08,h*.18*img.naturalWidth/img.naturalHeight),rh=rw*img.naturalHeight/img.naturalWidth,dx=clamp((W/2-cam.x)*cam.scale*r.parallax,-(rw-w)/2,(rw-w)/2),base=horizon()-(r.group===2?rh*.12:0);return [(w-rw)/2+dx,base-rh,rw,rh]}
 if(r.space==='water'){const top=clamp(cam.screen(0,1470)[1],-h,h),iw=img.naturalWidth-8,ih=img.naturalHeight-8,scale=Math.max(w/iw,(h-top)/ih)*1.03,ww=iw*scale,hh=ih*scale,dx=clamp((W/2-cam.x)*cam.scale*.4,-(ww-w)/2,(ww-w)/2);return [(w-ww)/2+dx,top,ww,hh]}
 if(r.space==='foreground'){const rw=Math.max(w*1.15,W*cam.scale*1.14),rh=rw*img.naturalHeight/img.naturalWidth,dx=clamp((W/2-cam.x)*cam.scale*1.05,-(rw-w)/2,(rw-w)/2);return [(w-rw)/2+dx,h-rh*.72,rw,rh]}
 if(r.space==='cloud'){const rw=Math.max(95,w*r.w),rh=rw*img.naturalHeight/img.naturalWidth,drift=motion&&!reduce?Math.sin(t*.13+r.phase)*w*.07:0;return [w*r.x+clamp((W/2-cam.x)*cam.scale*r.parallax,-w*.18,w*.18)+drift,h*r.y,rw,rh]}
 const dx=r.drift&&motion&&!reduce?Math.sin(t*.85+r.phase)*13:0;const q=cam.screen(r.x+dx,r.y);return [q[0],q[1],r.w*cam.scale,r.h*cam.scale]}
function draw(out=c,debug=guides,ui=true,t=clock){if(!cam)return;const p=out.getContext('2d');p.imageSmoothingQuality="medium";p.setTransform(out.width/w,0,0,out.height/h,0,0);p.clearRect(0,0,w,h);const rows=getRows();for(const r of rows){if(hidden.has(r.group))continue;const rect=screenRect(r,t);p.save();if(r.drift){p.globalAlpha=motion&&!reduce?.5+.35*Math.sin(t*1.3+r.phase):.8; // clip ripple to exposed water area; bank silhouettes paint later
 const [a,b]=cam.screen(-100,1540);p.beginPath();p.rect(a,b,(W+200)*cam.scale,260*cam.scale);p.clip()}if(r.space==='water'||r.space==='sky'){const img=im[r.asset];p.drawImage(img,4,4,img.naturalWidth-8,img.naturalHeight-8,...rect)}else p.drawImage(im[r.asset],...rect);p.restore()}
 if(debug){p.save();p.strokeStyle='#f7ebc9';p.lineWidth=2;for(const [a,b] of edges){p.beginPath();p.moveTo(...cam.screen(...project(by[a])));p.lineTo(...cam.screen(...project(by[b])));p.stroke()}p.font='11px system-ui';for(const n of nodes){const [x,y]=cam.screen(...project(n));p.fillStyle='#315c4d';p.beginPath();p.arc(x,y,3,0,7);p.fill();p.fillStyle='#fff5d8';p.fillText(n.id+' '+n.z,x+5,y-4)}p.restore()}
 if(ui&&debug&&!hidden.has(4)&&phase!=='zoom'){p.save();p.font='600 12px system-ui';p.textAlign='center';for(const s of Object.values(stations)){const [x,y]=cam.screen(s.x,s.y-110);if(x<10||x>w-10||y<10||y>h-10)continue;const label=s.label+(progress[s.id]>=3?' ✓':'');const bw=p.measureText(label).width+24;p.fillStyle='#fff5dd';p.strokeStyle='#9b7951';p.beginPath();p.roundRect(x-bw/2,y-15,bw,29,7);p.fill();p.stroke();p.fillStyle='#5a432c';p.fillText(label,x,y+4)}p.restore()}}
function resize(){const rect=c.getBoundingClientRect();if(rect.width<2||rect.height<2)return;const old=cam?.snapshot();w=rect.width;h=rect.height;const dpr=Math.min(3,g.devicePixelRatio||1);c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);cam=g.PWLivingWorld.camera(w,h,[W,H]);if(old){cam.zoom(old.scale);cam.center(old.x,old.y)}else {cam.fit();if(w<600){cam.zoom(w/1080);cam.center(530,H/2);mode="explore"}}draw()}
const review=root.querySelector('.review'),view=c.parentElement,slot=document.createComment('canvas');view.before(slot);
let priorOverflow;
function frameActor(){const [x,y]=project(actor);cam.zoom(Math.min(w/795,h/1190));cam.center(x,y-100+130*clamp((x-1450)/280,0,1));draw()}
function walkTo(id){
 if(phase!=='world'||targetFocus)return;
 follow=true;mode='follow';root.querySelector('[data-a=follow]').setAttribute('aria-pressed','true');
 if(seg){const rest=nav.route(seg.to.id,id);if(rest.length)route=rest.slice(1)}
 else{route=[];go(id)}
 frameActor();ensure()
}
root.querySelector('.expand').onclick=()=>{if(review.open)return;priorOverflow=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';review.prepend(view);review.showModal();resize();frameActor()};
review.querySelectorAll('[data-walk]').forEach(b=>b.onclick=()=>walkTo(b.dataset.walk));
review.querySelector('.hidebar').onclick=()=>review.classList.add('clean');
review.querySelector('.leave').onclick=()=>review.classList.contains('clean')?review.classList.remove('clean'):review.close();
review.addEventListener('click',e=>{if(review.classList.contains('clean')&&e.target===c){review.classList.remove('clean');e.stopPropagation()}},true);
review.onclose=()=>{review.classList.remove('clean');slot.after(view);document.documentElement.style.overflow=priorOverflow;resize()};
const ro=new ResizeObserver(resize);ro.observe(c);resize();function ensure(){if(!raf&&!disposed&&visible)raf=requestAnimationFrame(tick)}
function go(id,focus=null){if(phase!=='world'||seg||route.length||!by[id])return false;const path=nav.route(current,id);if(!path.length){say('Không có đường đi');return false}if(!focus&&path.some(n=>by[n].x>=1095)){follow=true;mode='follow';root.querySelector('[data-a=follow]').setAttribute('aria-pressed','true')}
if(focus){snapshot={camera:cam.snapshot(),mode,follow,actor:{...actor},current};targetFocus=focus;follow=true;mode='follow'}route=path.slice(1);if(!route.length&&targetFocus){startZoom(targetFocus);return true}say('Đang đi…');ensure();return true}
function startZoom(id){phase='zoom';focusId=id;targetFocus=null;const s=stations[id],from=cam.snapshot();transition={t:0,from,to:{x:s.x,y:s.y-35,scale:Math.min(cam.max,Math.max(cam.scale,cam.min*2.7))}};ensure()}
// Preserve exact graph endpoints. Camera tracks continuous travel, independent of footfall.
function travel(s){
 const a=s.from,b=s.to,t=s.t;
 const distance=Math.hypot(b.x-a.x,project(b)[1]-project(a)[1]);
 const count=Math.max(1,Math.round(distance/32));
 const f=t*count%1, steps=motion&&!reduce&&a.z!==b.z;
 const u=steps?t+(f*f*(3-2*f)-f)/count:t;
 for(const k of ['x','y','z'])actor[k]=mix(a[k],b[k],u);
 if(steps)actor.y-=3*Math.sin(Math.PI*f)**2;
 return project({x:mix(a.x,b.x,t),y:mix(a.y,b.y,t),z:mix(a.z,b.z,t)});
}
function tick(ts){raf=0;if(disposed||!visible||!host.isConnected)return;const dt=last?Math.min(.05,(ts-last)/1000):0;last=ts;if(phase==='world'){if(motion&&!reduce)clock+=dt;if(!seg&&route.length){const next=route.shift();seg={from:{...actor},to:by[next],t:0,sec:Math.max(.12,Math.hypot(actor.x-by[next].x,actor.y-by[next].y,actor.z-by[next].z)/(actor.z===by[next].z?450:235))}}if(seg){seg.t=clamp(seg.t+(reduce?1:dt/seg.sec),0,1);const tracking=travel(seg);if(follow){cam.zoom(mix(cam.scale,Math.max(cam.scale,Math.min(w/760,h/1050)),reduce?1:1-Math.exp(-dt*7)));const [x,y]=tracking;cam.center(x,y-100+130*clamp((x-1450)/280,0,1))}if(seg.t>=1){actor={...seg.to};current=actor.id;seg=null;if(!route.length){say();if(targetFocus)startZoom(targetFocus)}}}}
 if(phase==='zoom'&&transition){transition.t=clamp(transition.t+(reduce?1:dt/.48),0,1);const u=transition.t*transition.t*(3-2*transition.t),a=transition.from,b=transition.to;cam.zoom(mix(a.scale,b.scale,u));cam.center(mix(a.x,b.x,u),mix(a.y,b.y,u));if(transition.t>=1){transition=null;openFocus(focusId)}}if(phase!=='focus')draw();if(phase==='zoom'||seg||route.length||(phase==='world'&&motion&&!reduce))ensure();else last=0}
function enter(id){if(!stations[id]||hidden.has(4))return false;return go(stations[id].approach,id)}
function stopFollow(){follow=false;mode='explore';root.querySelector('[data-a=follow]').setAttribute('aria-pressed','false')}
function restore(){if(!snapshot)return;if(g.PWFocusCooking?.active)g.PWFocusCooking.close(false);route=[];seg=null;transition=null;targetFocus=null;actor={...snapshot.actor};current=snapshot.current;mode=snapshot.mode;follow=snapshot.follow;cam.zoom(snapshot.camera.scale);cam.center(snapshot.camera.x,snapshot.camera.y);root.querySelector('[data-a=follow]').setAttribute('aria-pressed',String(follow));snapshot=null;focusId=null;phase='world';if(dialog.open)dialog.close();say();draw();ensure();c.focus({preventScroll:true})}
const studyQs=[{prompt:'Chữ nào có nghĩa là núi?',correct:'山',options:['水','山','木']},{prompt:'Chữ nào có nghĩa là nước?',correct:'水',options:['水','人','山']},{prompt:'Chữ nào có nghĩa là cây?',correct:'木',options:['山','水','木']}];
function focusRender(){if(!dialog.open)return;const id=focusId,qs=studyQs,step=progress[id],q=qs[step];dialog.querySelector('h2').textContent='Bàn học · Nhận biết chữ';dialog.querySelector('.progress>div').style.width=(step/3*100)+'%';const r=fCanvas.getBoundingClientRect(),dpr=Math.min(3,g.devicePixelRatio||1);fCanvas.width=Math.round(Math.max(1,r.width)*dpr);fCanvas.height=Math.round(Math.max(1,r.height)*dpr);const p=fCanvas.getContext('2d'),fw=fCanvas.width,fh=fCanvas.height;const asset=kit.ledger;const art=im[asset],scale=Math.min(fw*.64/art.naturalWidth,fh*.79/art.naturalHeight);p.drawImage(art,(fw-art.naturalWidth*scale)/2,(fh-art.naturalHeight*scale)/2,art.naturalWidth*scale,art.naturalHeight*scale);
 quiz.replaceChildren();const prompt=document.createElement('div');prompt.className='prompt';prompt.textContent=q?q.prompt:'Hoàn thành 3/3';quiz.append(prompt);const choices=document.createElement('div');choices.className='choices';quiz.append(choices);if(q)for(const option of q.options){const b=document.createElement('button');b.className='choice';const glyph=document.createElement('span');glyph.className='glyph';glyph.textContent=option;b.append(glyph);b.onclick=()=>{if(option===q.correct){progress[id]++;lastFeedback='Đúng!';focusRender()}else{lastFeedback='Chưa đúng, thử lại.';feedback.textContent=lastFeedback;feedback.className='answer wrong'}};choices.append(b)}else{const b=document.createElement('button');b.textContent='Luyện lại';b.onclick=()=>{progress[id]=0;lastFeedback='';focusRender()};choices.append(b)}const feedback=document.createElement('div');feedback.className='answer '+(lastFeedback.startsWith('Đúng')?'correct':'');feedback.setAttribute('role','status');feedback.textContent=lastFeedback;quiz.append(feedback)}
function openFocus(id){phase='focus';focusId=id;lastFeedback='';last=0;
 if(id==='kitchen'){try{if(!g.PWFocusCooking)throw Error('Chưa nạp kết nối game nấu ăn');g.PWFocusCooking.open(()=>restore());return}catch(e){dialog.showModal();dialog.querySelector('h2').textContent='Bếp chưa khả dụng';dialog.querySelector('.progress').hidden=true;dialog.querySelector('.fstage').hidden=true;quiz.textContent='Không mở được game nấu ăn: '+e.message;dialog.querySelector('[data-close]').focus();return}}
 dialog.querySelector('.progress').hidden=false;dialog.querySelector('.fstage').hidden=false;dialog.showModal();focusRender();dialog.querySelector('[data-close]').focus({preventScroll:true})}

root.querySelector('[data-close]').onclick=restore;dialog.addEventListener('cancel',e=>{e.preventDefault();restore()});dialog.addEventListener('close',()=>{if(snapshot)restore()});g.addEventListener('resize',()=>{if(dialog.open&&focusId==='study')focusRender()});
const actions={overview(){if(phase!=='world'||targetFocus)return;stopFollow();mode='overview';cam.fit();draw();say()},explore(){if(phase!=='world'||targetFocus)return;stopFollow();cam.zoom(Math.max(cam.min*1.6,Math.min(cam.max,Math.max(w/850,h/1500))));cam.center(w<600?actor.x:W/2,w<600?1030:H/2);draw();say()},follow(){if(phase!=='world'||targetFocus)return;follow=!follow;mode=follow?'follow':'explore';root.querySelector('[data-a=follow]').setAttribute('aria-pressed',String(follow));if(follow){cam.zoom(Math.max(cam.scale,cam.min*1.7));const p=project(actor);cam.center(p[0],p[1]-100)}draw();say()},minus(){if(phase!=='world'||targetFocus)return;stopFollow();cam.zoom(cam.scale/1.25);draw()},plus(){if(phase!=='world'||targetFocus)return;stopFollow();cam.zoom(cam.scale*1.25);draw()},png(){const out=document.createElement('canvas');out.width=c.width;out.height=c.height;draw(out,false,false,clock);download(out.toDataURL('image/png'),'paperwood-landscape-integration.png')},json(){download('data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify({...manifest,cameraState:cam.snapshot(),actor,current,progress,hidden:[...hidden],time:clock,rows:getRows()},null,2)),'paperwood-landscape-integration.json')},reset(){if(snapshot)restore();seg=null;route=[];actor={...by.bank};current='bank';hidden.clear();root.querySelectorAll('.layer-controls input').forEach(x=>x.checked=true);actions.overview();say()}};
function download(url,name){const a=document.createElement('a');a.href=url;a.download=name;a.click()}
root.querySelectorAll('[data-a]').forEach(b=>b.onclick=actions[b.dataset.a]);root.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));root.querySelectorAll('[data-focus]').forEach(b=>b.onclick=()=>enter(b.dataset.focus));root.querySelector('[data-guide]').onchange=e=>{guides=e.target.checked;draw()};root.querySelector('[data-motion]').onchange=e=>{motion=e.target.checked;draw();ensure()};for(let i=1;i<=6;i++){const l=document.createElement('label'),box=document.createElement('input');box.type='checkbox';box.checked=true;box.onchange=()=>{box.checked?hidden.delete(i):hidden.add(i);draw()};l.append(box,groupNames[i]);root.querySelector('.layer-controls').append(l)}
// Tap uses the actual registered raster bounds and alpha hit mask; station label is an accessible shortcut.
const alpha={};for(const id of [...new Set([kit.table,kit.kettle,kit.cup,kit.ledger,kit.actor,kit.tree,kit.tree2,kit.tree3,kit.tree4,...buildings.filter(o=>o.occluder).map(o=>o.asset),...objects.map(o=>o.asset)])]){const a=document.createElement('canvas'),i=im[id];a.width=i.naturalWidth;a.height=i.naturalHeight;const x=a.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);alpha[id]={w:a.width,h:a.height,data:x.getImageData(0,0,a.width,a.height).data}}
function hit(x,y){if(hidden.has(4))return null;
const [gx,gy]=cam.world(x,y);if(Math.abs(gx-1200)<95&&gy>736&&gy<=955)return 'cross';if(guides)for(const s of Object.values(stations)){const [sx,sy]=cam.screen(s.x,s.y-110);if(Math.abs(x-sx)<33&&Math.abs(y-sy)<14)return s.id}for(const r of getRows().slice().reverse()){if(!r.station&&!r.occluder&&!objects.some(o=>o.id===r.id)&&r.id!=='actor')continue;const [sx,sy,sw,sh]=screenRect(r);if(x<sx||x>sx+sw||y<sy||y>sy+sh)continue;const a=alpha[r.asset];if(!a)continue;const ix=clamp(Math.floor((x-sx)/sw*a.w),0,a.w-1),iy=clamp(Math.floor((y-sy)/sh*a.h),0,a.h-1);if(a.data[(iy*a.w+ix)*4+3]>80)return r.id==='pass-arch'?'cross':r.station||null}return null}
const pointers=new Map();let start=null,moved=false,multi=false;function xy(e){const r=c.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}function metric(){const [a,b]=[...pointers.values()];return b?{x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,d:Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))}:null}function interactive(){return phase==='world'&&!targetFocus}
c.addEventListener('pointerdown',e=>{if(!interactive()||(e.pointerType==='mouse'&&e.button!==0))return;const p=xy(e);if(!pointers.size){start=p;moved=false;multi=false}pointers.set(e.pointerId,p);if(pointers.size>1)multi=true;c.setPointerCapture(e.pointerId)});c.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId)||!interactive())return;const old=pointers.get(e.pointerId),b=metric(),p=xy(e);pointers.set(e.pointerId,p);if(multi||Math.hypot(p[0]-start[0],p[1]-start[1])>6)moved=true;if(!moved)return;stopFollow();const a=metric();if(a&&b){cam.zoom(cam.scale*a.d/b.d,b.x,b.y);cam.pan(a.x-b.x,a.y-b.y)}else cam.pan(p[0]-old[0],p[1]-old[1]);draw()});function end(e,cancel){if(!pointers.has(e.pointerId))return;const p=xy(e);pointers.delete(e.pointerId);if(!review.classList.contains("clean")&&!cancel&&!pointers.size&&!moved&&!multi&&interactive()){const station=hit(...p);if(station){if(station==='cross')walkTo(actor.x>1200||current==='gate-exit'?'low-center':'village2');else enter(station);return}const n=nodes.map(n=>({n,d:Math.hypot(...cam.screen(...project(n)).map((v,i)=>v-p[i]))})).sort((a,b)=>a.d-b.d)[0];if(n.d<Math.max(22,cam.scale*42))go(n.n.id)}if(!pointers.size)start=null}c.addEventListener('pointerup',e=>end(e,false));c.addEventListener('pointercancel',e=>end(e,true));c.addEventListener('lostpointercapture',e=>end(e,true));c.addEventListener('wheel',e=>{if(!interactive())return;e.preventDefault();stopFollow();cam.zoom(cam.scale*Math.exp(-e.deltaY*.002),...xy(e));draw()},{passive:false});c.addEventListener('keydown',e=>{if(!interactive())return;const dirs={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]};if(dirs[e.key]){e.preventDefault();stopFollow();cam.pan(...dirs[e.key]);draw()}});
const panel=host.closest('details');function visibility(){visible=(!panel||panel.open)&&!host.closest('[hidden]');if(!visible){if(snapshot)restore();cancelAnimationFrame(raf);raf=0;last=0}else{resize();ensure()}}panel?.addEventListener('toggle',visibility);g.addEventListener('pw-view-change',visibility);g.addEventListener('pagehide',e=>{if(!e.persisted){disposed=true;cancelAnimationFrame(raf);ro.disconnect()}});host.pwLandscape={manifest,go,enter,hit,render:draw,rows:getRows,get state(){return {phase,current,actor:{...actor},camera:cam.snapshot(),progress:{...progress},moving:!!seg||!!route.length,mode,hidden:[...hidden],clock}},restore};host.dataset.ready='1';say();draw();ensure();}
g.PWLivingWorldCurrent={VERSION,manifest,mount};function boot(){const h=document.getElementById('pw-living-world-mount'),p=document.getElementById('pw-living-world');if(!h||!p)return;const open=()=>{if(p.open&&!h.dataset.ready)mount(h)};p.addEventListener('toggle',open);open()}document.readyState==='loading'?document.addEventListener('DOMContentLoaded',boot):boot();
})(window);
