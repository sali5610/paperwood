import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const input=process.argv[2]
assert(input,'Pass the actual map JSON, not a fallback example')
const {nodes,edges,scenes,terraces,foundations,levelRuns=[]}=JSON.parse(readFileSync(input))
const by=new Map(nodes.map(n=>[n.id,n]))
assert(nodes.length===by.size && scenes.length>0,'Unique anchors and at least one group required')
const adj=new Map(nodes.map(n=>[n.id,new Set()]))
for(const [a,b,k] of edges){
 const u=by.get(a),v=by.get(b)
 assert(u&&v&&a!==b,'Bad edge '+a+' '+b)
 assert(['level','bridge','ramp','stairs'].includes(k),'Unknown edge '+k)
 assert.equal(Math.abs(u.z-v.z),['level','bridge'].includes(k)?0:100,'Elevation mismatch '+a+' '+b)
 adj.get(a).add(b);adj.get(b).add(a)
}
let offset=0,previous,order=[]
for(const [i,s] of scenes.entries()){
 const local=name=>/^[jhg]\d+$/.test(name)?name:(i+1)+'/'+name
 const ids=s.route.map(p=>local(p[0]))
 if(i)assert.equal(previous,ids[0],'Broken village seam')
 previous=ids.at(-1)
 const stops=ids.filter(id=>/^[hg]\d+$/.test(id))
 assert.deepEqual(stops.map(id=>id[0]),['h','h','h','g'],'Expected three lesson houses and review gate in group '+(i+1))
 order.push(...stops)
 const floors=new Set()
 for(const chain of [s.route,s.branch||[]]){
 let last
 for(const [name,x,y,z,k='level'] of chain){
 const id=local(name),n=by.get(id)
 assert(n&&x>=0&&x<=s.width,'Missing or out of bounds '+id)
 assert.deepEqual([n.x,n.y-n.z,n.z],[offset+x,y,z],'Contact mismatch '+id)
 if(last)assert(edges.some(([a,b,t])=>a===last&&b===id&&t===k),'Broken path '+last+' '+id)
 last=id;floors.add(z)
 }}
 assert.deepEqual([...floors].sort((a,b)=>a-b),[0,100,200],'Missing walkable tier '+s.name)
 offset+=s.width
}
assert.equal(new Set(order).size,order.length,'Repeated stop')
for(let i=2;i<order.length;i++){
 const trio=order.slice(i-2,i+1)
 assert(new Set(trio.map(id=>by.get(id).z)).size>1,'Three consecutive stops on one level '+trio)
}
const visited=new Set([order[0]])
for(const id of visited)for(const next of adj.get(id))visited.add(next)
assert.equal(visited.size,by.size,'Disconnected graph')
for(const run of levelRuns){
 const first=by.get(run[0])
 for(const [i,id] of run.entries()){
 const p=by.get(id)
 assert(p&&p.z===first.z&&p.y===first.y,'Unnecessary elevation change '+id)
 if(i)assert(adj.get(run[i-1]).has(id),'Detour '+id)
 }}
for(const z of [0,100,200]){
 let end=0
 for(const t of terraces.filter(t=>t.z===z).sort((a,b)=>a.crest[0][0]-b.crest[0][0])){
 assert(t.crest[0][0]<=end,'Gap in scenery tier '+z+' at '+end)
 end=Math.max(end,t.crest.at(-1)[0])
 }
 assert(end>=offset,'Truncated scenery tier '+z)
}
function at(ps,x){
 for(let j=1;j<ps.length;j++){
 const [a,b]=ps[j-1],[c,d]=ps[j]
 if(x>=a&&x<=c&&c>a)return b+(x-a)*(d-b)/(c-a)
 }
 return NaN
}
for(const id of order){
 const f=foundations.find(p=>p.id===id)
 assert(f&&f.w>0&&f.z===by.get(id).z,'Missing foundation '+id)
 for(let j=0;j<=Math.ceil(f.w);j++){
 const x=f.x+f.w*(j/Math.ceil(f.w)-.5)
 assert(terraces.some(t=>t.z===f.z&&at(t.rear,x)<=f.y-4&&at(t.crest,x)>=f.y+4),'Unsupported '+id+' at '+x)
 }}
console.log(scenes.length+' groups, '+order.length+' stops, '+edges.length+' edges, continuous terrain and foundation samples OK')
