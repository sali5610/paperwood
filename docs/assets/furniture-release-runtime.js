/* Furniture Retrofit V2–V4. Static modular geometry; approved masters unchanged. */
(() => {
'use strict';
const prefix='furniture:';
const labels={
 'hsk01-teacher-desk-clean-candidate':'Bàn giáo viên · trống',
 'hsk03-work-chair-side-candidate':'Ghế làm việc · góc ngang',
 'hsk03-work-desk-endview-candidate':'Bàn làm việc · đầu bàn ngắn'
};
const desk='hsk03-work-desk-endview-candidate',chair='hsk03-work-chair-side-candidate',teacher='hsk01-teacher-desk-clean-candidate';
const source=(window.PW_FURNITURE_DATA||[]);const extras=window.PW_FURNITURE_SCENE||{};
function merge(assets, preview=true){
 const next=assets.slice();
 for(const g of source){
  if(!g?.id||!Array.isArray(g.parts)||!g.parts.length||new Set(g.parts.map(p=>p.layerId)).size!==g.parts.length)continue;
  const i=next.findIndex(x=>x.id===g.id), old=next[i];
  if(i<0&&!g.new)continue;
  const base=old||{id:g.id,name:labels[g.id]||g.id,batch:g.id.startsWith('hsk01')?'HSK-01':'HSK-03',topic:'furniture',family:g.id.includes('chair')?'chair':'table',lessons:[g.id.startsWith('hsk01')?1:3],contexts:g.id.startsWith('hsk01')?['classroom']:['home','classroom'],parts:[g.master],pivot:[.5,1],motion:null,actions:[],demoFiles:[],approval:'Đã duyệt visual · Furniture V2–V4'};
  const previous=base.parts||[];
  const parts=g.parts.map(p=>{const n=previous.find(q=>q.rigKey===p.rigKey&&!q.previewOnly&&q.masterSha256===p.masterSha256&&q.w===p.nativeSize[0]&&q.h===p.nativeSize[1]);return !preview&&n?n:p;});
  const item={...base,parts:[...previous.filter(p=>!String(p.rigKey||'').startsWith(prefix)),...parts],furnitureRig:{schema:'paperwood-furniture-v1',masterSha256:g.masterSha256,nativeSize:g.nativeSize,drawOrder:parts.map(p=>p.file),layerIds:parts.map(p=>p.layerId),canvas:'registered full canvas',static:true,hiddenGeometry:'inferred from source raster',projection:'scene-specific, master unchanged'},limit:(base.limit||'').replace(/ · Furniture V2–V4:.*$/,'')+' · Furniture V2–V4: layer đã duyệt; dùng Lắp lớp để kiểm tra che khuất, xuất PNG. Vùng khuất suy dựng; chưa xác nhận phối cảnh vật lý/thiết bị thật.'};
  if(i>=0)next[i]=item;else next.push(item);
 }
 const legacy=next.findIndex(x=>x.id==='hsk01-teacher-desk');
 if(legacy>=0&&next.some(x=>x.id===teacher)){const x=next[legacy];next[legacy]={...x,furnitureReplacement:teacher,limit:(x.limit||'').replace(/ · Bản ghép lịch sử:.*$/,'')+' · Bản ghép lịch sử: bàn, ghế, phụ kiện dính raster. Không dùng để lắp cảnh; dùng bàn giáo viên trống đã duyệt.'};}
 return next;
}
function rowsFor(asset,x=0,y=0,w=asset.furnitureRig.nativeSize[0],project=false){return asset.furnitureRig.drawOrder.map(f=>{const p=asset.parts.find(v=>v.file===f);if(!p)throw Error('Thiếu layer '+f);return {p,x,y,w,project:project?p.layerId:null};});}
function setupScene(all,kind){
 const get=id=>{const a=all.find(v=>v.id===id);if(!a?.furnitureRig)throw Error('Thiếu nội thất '+id);return a};
 const prop=(key,x,y,w)=>{const p=extras[key];if(!p)throw Error('Thiếu ảnh '+key);return {p:{...p,file:'scene:'+key,layerId:key},x,y,w}};
 const base=[prop('wall',0,0,1000),prop('floor-continuation',0,590,1000)];
 const ch=get(chair);
 if(kind==='work'){throw Error('Cảnh làm việc đã loại: sai phối cảnh HSK1.');
 const d=rowsFor(get(desk),270,290,450,true);
 return {size:[1000,820],rows:[...base,...d.slice(0,2),...rowsFor(ch,129,389,240),prop('typing-body',180,150,336),...d.slice(2),prop('laptop',350,330,167),prop('typing-forearms',180,150,336)]};}
 return {size:[1000,820],rows:[...base,...rowsFor(ch,460,390,185),...rowsFor(get(teacher),340,470,550),prop('book-stack',400,430,66),prop('plant',780,425,55),prop('teacher',160,213,148)]};
}
function draw(canvas,size,rows,images,active){
 canvas.width=size[0];canvas.height=size[1];const ctx=canvas.getContext('2d');
 rows.forEach((r,i)=>{if(!active[i])return;const im=images[i];const h=r.w*im.naturalHeight/im.naturalWidth;ctx.save();ctx.translate(r.x,r.y);
 if(r.project){const s=r.w/946; if(r.project.startsWith('far-leg'))ctx.translate(0,106*s);else if(r.project==='tabletop')ctx.transform(1,0,0,.65,0,.35*310*s);else if(['side-edge','side-apron'].includes(r.project)){const k=106/314;ctx.transform(1,k,0,1,0,-k*629*s);}}
 ctx.drawImage(im,0,0,r.w,h);ctx.restore();});return canvas;
}
async function decode(rows){return Promise.all(rows.map(async r=>{const im=new Image();im.src=r.p.src;await im.decode();return im}));}
function mountInspector({asset,detail,stage,all,stopMotion}){
 if(!asset.furnitureRig)return;
 const sec=document.createElement('section');sec.className='section';const title=document.createElement('div');title.className='eyebrow';title.textContent='Furniture · lớp phối cảnh';sec.append(title);
 const actions=document.createElement('div');actions.className='actions';sec.append(actions);
 const btn=(text,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;actions.append(b);return b};
 const controls=document.createElement('div');controls.style.cssText='display:flex;gap:6px;flex-wrap:wrap;max-height:220px;overflow:auto';sec.append(controls);
 const status=document.createElement('small');status.setAttribute('aria-live','polite');sec.append(status);
 let epoch=0,renderState=null;
 const start=async kind=>{stopMotion?.();const current=++epoch;renderState=null;controls.replaceChildren();status.textContent='Đang nạp lớp…';try{
 const scene=kind==='asset'?{size:asset.furnitureRig.nativeSize,rows:rowsFor(asset)}:setupScene(all,kind);const images=await decode(scene.rows);if(current!==epoch||!sec.isConnected)return;const active=scene.rows.map(()=>true);const c=document.createElement('canvas');c.style.cssText='width:100%;height:auto;object-fit:contain;max-height:360px;';stage.replaceChildren(c);const redraw=()=>draw(c,scene.size,scene.rows,images,active);redraw();renderState={canvas:c,scene,images,active};
 scene.rows.forEach((r,i)=>{const l=document.createElement('label');l.style.cssText='display:flex;align-items:center;gap:3px;font-size:12px;max-width:100%;overflow-wrap:anywhere';const ck=document.createElement('input');ck.type='checkbox';ck.checked=true;ck.onchange=()=>{active[i]=ck.checked;redraw()};l.append(ck,r.p.layerId||r.p.file);controls.append(l)});status.textContent=scene.rows.length+' lớp · '+(kind==='asset'?'tọa độ master':'bố cục thử nghiệm, góc chiếu hiệu chỉnh');
 }catch(e){if(current===epoch)status.textContent=e.message}};
 btn('Lắp lớp',()=>start('asset'));btn('Cảnh lớp học',()=>start('classroom'));
 btn('Xuất PNG ghép',()=>{if(!renderState||!renderState.canvas.isConnected){status.textContent='Mở Lắp lớp hoặc cảnh trước khi xuất.';return}const {scene,images,active}=renderState;const c=draw(document.createElement('canvas'),scene.size,scene.rows,images,active);const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download=asset.id+'-assembly.png';a.click();});
 stage.after(sec);
 return {start,getState:()=>renderState,draw};
}
window.PWFurnitureRelease={merge,rowsFor,setupScene,draw,decode,mountInspector};
})();