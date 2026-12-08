(()=>{
 const chunks=window.PW_HSK03B_FIX_CHUNKS||[];
 if(chunks.length!==2||chunks.some(x=>typeof x!=='string')){console.error('HSK03B layer repair data missing');return;}
 const fixes=JSON.parse(chunks.join(''));
 delete window.PW_HSK03B_FIX_CHUNKS;
 window.PW_HSK03B_FIX=(assets,preview=false)=>{
  for(const a of assets){
   if(!['hsk03-album-open','hsk03-album-closed'].includes(a.id))continue;
   let patched=0;
   a.parts=a.parts.map(p=>{
    const fix=fixes[p.file];if(!fix||(!preview&&!p.previewOnly))return p;
    patched++;return {...p,...fix,previewOnly:true,layerRevision:2};
   });
   if(patched)a.limit='Master riêng tư giữ nguyên · Layer v2 đã sửa mặt giấy, góc ảnh và ruột album; chưa rig lật trang.';
  }
  return assets;
 };
})();
