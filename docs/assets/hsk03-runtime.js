(()=>{const chunks=window.PW_HSK03_CHUNKS||[];if(chunks.length!==9||chunks.some(c=>typeof c!=='string')){console.error('HSK03 preview payload missing');return;}const full=chunks.join('');window.PW_HSK03=JSON.parse(full.slice('window.PW_HSK03='.length,-1));delete window.PW_HSK03_CHUNKS;})();
window.PW_HSK03Draw=function(g,im,x,t,reduce){
 const i=im[x.demoFiles[0]];if(!i)return false;
 const w=Math.floor(Math.min(350,218*i.width/i.height)),h=Math.round(w*i.height/i.width),left=Math.round(240-w/2),top=Math.round(170-h/2);
 if(reduce){g.drawImage(i,left,top,w,h);return true;}
 for(let j=0;j<w;j++){
  const u=j/(w-1),edge=Math.max(0,(u-.08)/.92),amp=10*edge*edge;
  const dy=amp*Math.sin(t*3.1-u*7.0);
  g.drawImage(i,j*i.width/w,0,i.width/w,i.height,left+j,top+dy,1,h);
 }
 return true;
};
