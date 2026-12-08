(function(){
  'use strict';
  window.PWHD09={merge(assets,isPreview){
    const byId=new Map((window.PWHD09_DATA||[]).map(q=>[q.id,q]));
    return assets.map(x=>{
      const q=byId.get(x.id); if(!q)return x;
      let changed=false;
      const parts=x.parts.map(p=>{
        if(p.file!==q.partFile||p.derived||(!isPreview&&!p.previewOnly))return p;
        changed=true;
        return {...p,...q.part,name:p.name,previewOnly:true};
      });
      return changed?{...x,parts}:x;
    });
  }};
})();