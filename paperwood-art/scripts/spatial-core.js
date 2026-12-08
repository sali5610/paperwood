/* Paperwood SP00: candidate 2.5D spatial contract. World units nominal cm. No sprite skew. */
(function(root){'use strict';
const n=Number.isFinite, vec=(p,k)=>Array.isArray(p)&&p.length===k&&p.every(n), eps=1e-6;
const C={id:'P01-candidate',pixelsPerCm:3.4,depthRatio:.25,verticalRatio:Math.sqrt(1-.25**2)};
const project=(c,xyz)=>point(c,[0,0],...xyz);
function point(c,o,x,z,h=0){return [o[0]+x*c.pixelsPerCm,o[1]+(z*c.depthRatio-h*c.verticalRatio)*c.pixelsPerCm]}
function resolve(c,s,v,p,placed=[]){const fail=reason=>({ok:false,reason,id:v?.id,surface:s?.id});
 if(!c||!s||!v||!vec(p,2)||!n(c.pixelsPerCm)||c.pixelsPerCm<=0||!n(c.depthRatio)||c.depthRatio<=0||c.depthRatio>1||!n(c.verticalRatio))return fail('missing-or-invalid-metadata');
 if(s.status!=='candidate-registered')return fail('surface-unverified');
 if(v.status!=='candidate-compatible'||s.camera!==c.id||v.camera!==c.id)return fail('incompatible-view');
 if(!s.contacts?.includes(v.contact))return fail('contact-type');
 if(!vec(s.origin,2)||!vec(s.worldOrigin,3)||!vec(s.extent,2)||!vec(v.footprint,2)||!vec(v.anchor,2)||!n(v.nominalWidthCm)||!n(v.nativeWidth)||!n(v.heightCm)||!n(s.clearanceCm)||!n(s.heightCm))return fail('invalid-metadata');
 const [w,d]=v.footprint,[W,D]=s.extent,[x,z]=p;if([w,d,W,D,v.nominalWidthCm,v.nativeWidth,v.heightCm,s.clearanceCm].some(x=>x<=0))return fail('invalid-dimensions');
 if(x-w/2 < -eps||z-d/2 < -eps||x+w/2>W+eps||z+d/2>D+eps)return fail('footprint-outside');
 if(v.heightCm>s.clearanceCm+eps)return fail('clearance');
 const body=v.bodyFootprint||v.footprint;if(!vec(body,2)||body.some((q,i)=>q<v.footprint[i]))return fail('invalid-body-envelope');
 if(placed.some(q=>q.ok&&q.surface===s.id&&Math.abs(x-q.position[0])<(body[0]+(q.bodyFootprint||q.footprint)[0])/2-eps&&Math.abs(z-q.position[1])<(body[1]+(q.bodyFootprint||q.footprint)[1])/2-eps))return fail('occupied');
 const registered=project(c,s.worldOrigin);if(Math.hypot(registered[0]-s.origin[0],registered[1]-s.origin[1])>.5||Math.abs(s.worldOrigin[2]-s.heightCm)>eps)return fail('inconsistent-projection');
 const anchor=project(c,[s.worldOrigin[0]+x,s.worldOrigin[1]+z,s.worldOrigin[2]]),scale=v.nominalWidthCm*c.pixelsPerCm/v.nativeWidth;
 return {ok:true,id:v.id,surface:s.id,position:p,contact:anchor,footprint:v.footprint,bodyFootprint:body,heightCm:s.heightCm,draw:[anchor[0]-v.anchor[0]*scale,anchor[1]-v.anchor[1]*scale,scale],depth:z};
}
function compose(slots,placed){const seen=new Set(),out=[];for(const slot of slots){if(slot.kind==='raster')out.push(slot);else if(slot.kind==='surface'){if(seen.has(slot.id))throw Error('duplicate surface slot '+slot.id);seen.add(slot.id);for(const p of placed.filter(q=>q.ok&&q.surface===slot.id).sort((a,b)=>a.depth-b.depth||a.id.localeCompare(b.id)))out.push({kind:'raster',id:p.instanceId||p.id,asset:p.id,draw:p.draw,group:p.surface})}else throw Error('unknown draw slot')}
 if(placed.some(p=>p.ok&&!seen.has(p.surface)))throw Error('unbound surface');return out;}
root.PWSpatial={camera:C,point,project,resolve,compose};})(typeof module==='object'?module.exports:window);
