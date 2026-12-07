import React,{useEffect,useRef} from 'react';
// Decorative pearl dust only. All real note links remain in the original graph.
export function PearlAtmosphere({live,reduced}){
 const ref=useRef(null);
 useEffect(()=>{const canvas=ref.current,stage=canvas.closest('.home-stage'),ctx=canvas.getContext('2d');let raf=0,w=0,h=0,dpr=1,last=0;const pointer={x:-1000,y:-1000,inside:false},bursts=[];
 const colors=['255,190,226','177,225,255','226,204,255','255,242,252'];
 const dust=Array.from({length:900},(_,i)=>{const a=i*2.39996323,z=((i*73%899)/899)*2-1,r=Math.sqrt(1-z*z),outer=.68+.32*((i*97%900)/900);return {x:Math.cos(a)*r*outer,y:Math.sin(a)*r*outer,z,phase:i*1.618,size:i%89===0?1.15:i%7===0?.7:.3+(i%4)*.1,color:colors[i%4],ox:0,oy:0}});
 const resize=()=>{const r=canvas.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(devicePixelRatio,1.5);canvas.width=w*dpr;canvas.height=h*dpr;if(reduced)draw(performance.now())};
 const move=e=>{const r=stage.getBoundingClientRect();pointer.x=e.clientX-r.left;pointer.y=e.clientY-r.top;pointer.inside=true};
 const leave=()=>{pointer.inside=false};
 const down=e=>{if(reduced||live.current?.paused||e.target.closest('button,a,input,textarea,select'))return;move(e);bursts.push({x:pointer.x,y:pointer.y,t:performance.now()});if(bursts.length>5)bursts.shift()};
 function draw(now){if(!reduced)raf=requestAnimationFrame(draw);if(!reduced&&now-last<32)return;last=now;const L=live.current;if(!L)return;const t=reduced||L.paused?0:now/1000;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);const center=L.orb||{x:w/2,y:h/2,s:440};const r=Math.min(w*.3,h*.37)*(L.stage==='hub'?1:.55);ctx.globalCompositeOperation='lighter';
 for(const p of dust){const turn=t*.003,co=Math.cos(turn),si=Math.sin(turn),px=p.x*co+p.z*si,depth=p.z*co-p.x*si;let x=center.x+px*r,y=center.y+p.y*r*.92;const dx=x-pointer.x,dy=y-pointer.y,d=Math.hypot(dx,dy),near=pointer.inside&&d<75&&!reduced&&!L.paused;const force=near?(1-d/75)*5:0;p.ox+=((d?dx/d*force:0)-p.ox)*.14;p.oy+=((d?dy/d*force:0)-p.oy)*.14;x+=p.ox;y+=p.oy;const shimmer=.53+.47*Math.pow(.5+.5*Math.sin(t*.38+p.phase),4);const alpha=(.07+shimmer*.23)*(depth*.25+.75)*(L.stage==='hub'?1:.6);ctx.strokeStyle=`rgba(${p.color},${alpha})`;ctx.fillStyle=ctx.strokeStyle;const size=p.size*(.8+depth*.2)*(near?1.18:1);ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fill();if(p.size>1.1&&shimmer>.91){ctx.lineWidth=.45;ctx.beginPath();ctx.moveTo(x-size*2.1,y);ctx.lineTo(x+size*2.1,y);ctx.moveTo(x,y-size*2.1);ctx.lineTo(x,y+size*2.1);ctx.stroke()}}

 for(let i=bursts.length-1;i>=0;i--){const b=bursts[i],k=(now-b.t)/1100;if(k>1){bursts.splice(i,1);continue}ctx.strokeStyle=`rgba(218,211,255,${(1-k)*.19})`;ctx.lineWidth=.6;ctx.beginPath();ctx.arc(b.x,b.y,6+k*23,0,Math.PI*2);ctx.stroke();for(let j=0;j<8;j++){const a=j/8*Math.PI*2,rad=5+k*(12+j%4*4);ctx.fillStyle=`rgba(${colors[j%4]},${(1-k)*.4})`;ctx.beginPath();ctx.arc(b.x+Math.cos(a)*rad,b.y+Math.sin(a)*rad,(1-k)*.6+.2,0,Math.PI*2);ctx.fill()}}
 ctx.globalCompositeOperation='source-over';}
 const ro=new ResizeObserver(resize);ro.observe(canvas);stage.addEventListener('pointermove',move,{passive:true});stage.addEventListener('pointerleave',leave);stage.addEventListener('pointerdown',down,{passive:true});resize();if(!reduced)raf=requestAnimationFrame(draw);return()=>{cancelAnimationFrame(raf);ro.disconnect();stage.removeEventListener('pointermove',move);stage.removeEventListener('pointerleave',leave);stage.removeEventListener('pointerdown',down)};
 },[live,reduced]);
 return <canvas ref={ref} className="pearl-atmosphere" aria-hidden="true"/>;
}
