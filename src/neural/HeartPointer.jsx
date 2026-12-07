import React,{useEffect,useRef,useState} from 'react';
export function HeartPointer(){
 const ref=useRef(null),serial=useRef(0);const [hearts,setHearts]=useState([]);
 useEffect(()=>{const host=ref.current.closest('.neural'),timers=new Set();const press=e=>{
  if(e.button!==0||e.target.closest('input,textarea,select,[contenteditable="true"]'))return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches,group=++serial.current;
  const next=Array.from({length:reduced?1:3},(_,i)=>({id:group+'-'+i,group,x:e.clientX+(i-1)*7,y:e.clientY,dx:(i-1)*15,size:i===1?15:10,color:i===2?'#b9dfff':'#efb9d7',delay:i*45}));
  setHearts(old=>[...old.slice(-12),...next]);const timer=setTimeout(()=>{setHearts(old=>old.filter(h=>h.group!==group));timers.delete(timer)},900);timers.add(timer);
 };host.addEventListener('pointerdown',press,{capture:true,passive:true});return()=>{host.removeEventListener('pointerdown',press,true);for(const t of timers)clearTimeout(t)}},[]);
 return <div ref={ref} className="heart-pointer-layer" aria-hidden="true">{hearts.map(h=><svg key={h.id} className="click-heart" width={h.size} height={h.size} viewBox="0 0 24 24" style={{left:h.x,top:h.y,'--heart-dx':h.dx+'px',color:h.color,animationDelay:h.delay+'ms'}}><path d="M12 21C9 18 2 13 2 7.7C2 2.2 9 1 12 6C15 1 22 2.2 22 7.7C22 13 15 18 12 21Z" fill="currentColor" stroke="#fff1f8" strokeWidth=".8"/></svg>)}</div>;
}
