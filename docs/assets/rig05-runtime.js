(function(root){'use strict';
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,Number.isFinite(v)?v:0));
 const clear=(c)=>c.clearRect(0,0,c.canvas.width,c.canvas.height);
 function door(c,p,degree=0){clear(c);const a=clamp(degree,0,78)*Math.PI/180,s=Math.cos(a),l=p['door-left-trim'],r=p['door-right-trim'];
 // Front-face projection about fixed outer hinges. Not a true thickness/back-face model.
 c.drawImage(l,132,101,l.width*s,406);c.drawImage(r,494-r.width*s,101,r.width*s,406);c.drawImage(p.frame,0,0);c.drawImage(p['jamb-left'],0,0);c.drawImage(p['jamb-right'],0,0);}
 function sign(c,p,amount=0){clear(c);const s=1-clamp(amount,0,1)*.035,i=p['sign-hanging'];c.drawImage(p['sign-fixed'],0,0);c.drawImage(i,0,59,i.width,i.height-59,0,59,i.width,(i.height-59)*s);}
 function awning(c,p,amount=0){clear(c);c.drawImage(p['awning-fixed'],0,0);const i=p['awning-central-valance'],a=clamp(amount,-1,1);for(let x=78;x<450;x++){const weight=Math.min(1,(x-78)/25,(449-x)/25);const scale=1+.06*a*weight*Math.sin((x-78)/372*Math.PI);c.drawImage(i,x,135,1,i.height-135,x,135,1,(i.height-135)*scale);}}
 function shelf(c,p,amount=0){clear(c);c.drawImage(p['shelf-body'],0,0);const a=clamp(amount,0,1);const put=(name,x,ground,w)=>{const i=p[name],h=w*i.height/i.width;c.drawImage(i,x,ground-h,w,h)};put('books',103,263-18*a,145);put('plant',276,455,86);put('book-open',100,649,175);for(let k=1;k<=3;k++)c.drawImage(p['shelf-'+k+'-front-edge'],0,0);}
 root.Rig05={door,sign,awning,shelf};
})(window);
