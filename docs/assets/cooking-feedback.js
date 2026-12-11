/* Paperwood v0.6 — pure gesture scoring and optional short procedural UI sounds. */
(function(root){'use strict';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function createGesture(kind,start,region,opts={}){
 const center=opts.center||[260,180], target=opts.target||[260,185],fold=!!opts.fold;
 let last=start.slice(),score=0,turn=0,direction=0,reversals=0,stroke=0,ratio=0;
 const inside=p=>p[0]>=region[0]&&p[0]<=region[2]&&p[1]>=region[1]&&p[1]<=region[3];
 const annulus=p=>{const r=dist(p,center);return r>=24&&r<=125};
 let message='';
 function move(p){const dx=p[0]-last[0],dy=p[1]-last[1],len=Math.hypot(dx,dy);const prior=last;last=p.slice();if(kind==='tap')return ratio;
 if(kind==='drag'){ratio=clamp(1-dist(p,target)/Math.max(1,dist(start,target)),0,.98);message=dist(p,target)<=48?'Đúng vùng đặt nhân. Thả tay.':'Đưa nhân vào giữa vỏ.';return ratio}
 if(!inside(p)||!inside(prior)||len>135){message='Giữ thao tác trong vùng nguyên liệu.';if(kind==='circle')turn=0;else{score=0;stroke=0;reversals=0;direction=0}ratio=0;return ratio}
 if(kind==='circle'){if(!annulus(prior)||!annulus(p)){turn=0;ratio=0;message='Khuấy vòng quanh tâm tô.';return ratio}let d=Math.atan2(p[1]-center[1],p[0]-center[0])-Math.atan2(prior[1]-center[1],prior[0]-center[0]);while(d>Math.PI)d-=2*Math.PI;while(d< -Math.PI)d+=2*Math.PI;if(Math.abs(d)>Math.PI/2){turn=0;ratio=0;message='Khuấy đều theo vòng tròn.';return ratio}turn+=d;ratio=clamp(Math.abs(turn)/(Math.PI*3),0,1);message=ratio>=1?'Đủ vòng khuấy. Thả tay.':'Khuấy đều theo một chiều.';return ratio}
 const main=kind==='vertical'?dy:dx, cross=kind==='vertical'?dx:dy;if(Math.abs(main)<Math.max(1.5,Math.abs(cross)*1.3)){message='Giữ đúng hướng vuốt.';return ratio}const sign=Math.sign(main);if(direction&&direction!==sign){if(stroke>=28){reversals++;stroke=0;direction=sign}else return ratio}else if(!direction)direction=sign;stroke+=Math.abs(main);score+=Math.min(Math.abs(main),90);if(fold)ratio=clamp(Math.abs(p[0]-start[0])/105);else ratio=Math.min(clamp(score/180),reversals>=1?1:.8);message=ratio>=1?'Đủ thao tác. Thả tay.':fold?'Vuốt ngang qua vỏ bánh.':'Miết qua lại trên nguyên liệu.';return ratio}
 function finish(p,hit){move(p);return kind==='tap'?!!hit&&dist(start,p)<30:kind==='drag'?dist(p,target)<=48:inside(p)&&ratio>=1}
 return {move,finish,get ratio(){return ratio},get message(){return message},get point(){return last.slice()}};
}
function makeSound(){let enabled=false,ctx=null,last=0,voices=new Set();function stop(){for(const o of voices)try{o.stop()}catch{}voices.clear()}
 async function toggle(){if(enabled){enabled=false;stop();return false}try{const C=root.AudioContext||root.webkitAudioContext;if(!C)return false;ctx=ctx||new C();await ctx.resume();enabled=ctx.state==='running';return enabled}catch{return false}}
 function play(kind){if(!enabled||!ctx||ctx.state!=='running')return;const t=ctx.currentTime;if(t-last<.07)return;last=t;const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=kind==='error'?'sine':'triangle';const f={touch:170,step:360,place:260,error:115,serve:470}[kind]||200;osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(f*(kind==='step'||kind==='serve'?1.25:.72),t+.075);gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.025,t+.012);gain.gain.exponentialRampToValueAtTime(.0001,t+.105);osc.connect(gain);gain.connect(ctx.destination);voices.add(osc);osc.onended=()=>{voices.delete(osc);osc.disconnect();gain.disconnect()};osc.start(t);osc.stop(t+.12)}
 return {toggle,play,stop,get enabled(){return enabled},dispose(){enabled=false;stop();ctx?.close().catch(()=>{})}};
}
root.PWCookingFeedback={createGesture,makeSound};
})(window);
