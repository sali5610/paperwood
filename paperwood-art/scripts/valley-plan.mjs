// Paperwood: planning coordinates only. No rendered scenery, game state or unlock logic.
// Each authored point = [id, local x, projected foot y, elevation, incoming path type].
// The composition can vary freely inside a scene. A boundary is a point shared once,
// with art overlap on either side, not an interchangeable piece of terrain.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
export const scenes=[
 {name:'Phố Gặp Gỡ',width:940,composition:'A rising zigzag around the market. The upper courtyard doubles back to the central gate.',
 route:[['start',0,920,0],['h1',178,890,0],['foot',420,855,0],['square',246,595,100,'stairs'],['h2',440,590,100],['high',614,304,200,'stairs'],['h3',758,312,200],['bend',855,470,100,'ramp'],['g1',894,516,100],['j12',940,516,100]],
 branch:[['h2',440,590,100],['lane',572,565,100],['rock',712,541,100],['entry',773,507,100],['turn2',794,446,100],['porch',836,443,100],['bend',855,470,100]]},
 {name:'Làng Sen',width:1160,composition:'Follow the pond rim, drop to a low causeway then climb the rice terraces. Leave at the high saddle.',
 route:[['j12',0,516,100],['h4',125,521,100],['pool',282,866,0,'ramp'],['h5',447,883,0],['ford',652,883,0,'bridge'],['mill',776,645,100,'stairs'],['h6',925,338,200,'ramp'],['g2',1070,311,200],['j23',1160,311,200]]},
 {name:'Thị Trấn Đồi Tre',width:860,composition:'Enter above the valley. Traverse an upper bridge and descend in two unequal flights through bamboo.',
 route:[['j23',0,311,200],['h7',135,315,200],['span',378,315,200,'bridge'],['turn',529,581,100,'stairs'],['h8',340,617,100],['foot',637,889,0,'ramp'],['h9',716,884,0],['g3',793,875,0],['j34',860,875,0]]},
 {name:'Phố Chợ Ven Sông',width:1200,composition:'Long low quay. Two paths split around a raised courtyard and meet again at the town wall.',
 route:[['j34',0,875,0],['h10',225,885,0],['fork',415,850,0],['h11',552,560,100,'stairs'],['h12',749,306,200,'ramp'],['merge',988,557,100,'stairs'],['g4',1103,589,100],['j45',1200,589,100]],
 branch:[['fork',415,850,0],['quay',783,838,0],['merge',988,557,100,'ramp']]},
 {name:'Phố Viễn Du',width:1060,composition:'The main terrace runs into a garden. A descending loop returns from the river before the final ascent.',
 route:[['j45',0,589,100],['h13',152,570,100],['orchard',248,611,100],['h14',415,875,0,'stairs'],['return',602,593,100,'ramp'],['h15',817,342,200,'stairs'],['g5',973,314,200],['end',1060,314,200]],
 branch:[['orchard',248,611,100],['return',602,593,100]]}
];
export const nodes=[],edges=[],joins=[];
let offset=0;
for(const [index,s] of scenes.entries()){
 const prefix=(index+1)+'/', ids=new Set(), floors=new Set();
 for(const chain of [s.route,s.branch||[]]){
  let previous;
  for(const [name,x,y,z,kind='level'] of chain){
   assert(x>=0&&x<=s.width);
   const id=/^[jgh]\d+$/.test(name)?name:prefix+name;
   const n={id,x:x+offset,y:y+z,z};
   const old=nodes.find(p=>p.id===id);
   if(old){assert.deepEqual(old,n);if(id.startsWith('j'))joins.push(id)}
   else nodes.push(n);
   if(previous){
    const dz=Math.abs(previous.z-z);
    assert.equal(dz,['ramp','stairs'].includes(kind)?100:0);
    edges.push([previous.id,id,kind])
   }
   previous=n;ids.add(id);floors.add(z)
  }
 }
 assert.deepEqual([...floors].sort((a,b)=>a-b),[0,100,200]);
 for(let i=1;i<=3;i++)assert(ids.has('h'+(index*3+i)));
 assert(ids.has('g'+(index+1)));
 offset+=s.width;
}
assert.deepEqual(joins,['j12','j23','j34','j45']);
const window={};const ctx={window};ctx.globalThis=window;
for(const p of ['vendor/dijkstra-1.0.3.js','living-world-core.js']){
 runInNewContext(readFileSync(new URL('../../docs/assets/'+p,import.meta.url),'utf8'),ctx);
 if(ctx.dijkstra)window.dijkstra=ctx.dijkstra;
}
const nav=window.PWLivingWorld.graph(nodes,edges);
for(const a of nodes)for(const b of nodes)if(a!==b){
 const route=nav.route(a.id,b.id);
 assert(route[0]===a.id&&route.at(-1)===b.id,a.id+' -> '+b.id);
}
for(const [a,b] of [['1/start','5/end'],['5/end','1/start']]){
 const route=nav.route(a,b);
 for(const id of [...joins,'g1','g2','g3','g4','g5'])assert(route.includes(id))
}
console.log(nodes.length,'anchors,',edges.length,'paths,',nodes.length*(nodes.length-1),'directed routes checked');

for(const [from,to] of [['h2','g1'],['g1','h2'],['h2','h4'],['h4','h2']]){
 const route=nav.route(from,to);
 assert(route.includes('1/lane')&&route.every(id=>nav.by[id].z===100));
 assert(!route.includes('h3'));
}
assert(nav.route('h2','h3').includes('1/high'));
