import React,{useEffect,useRef,useState} from 'react';
import {Accessibility} from 'lucide-react';
import {Button} from './components/ui/button';
import {applyReducedMotion,motionStorageKey,preferredReducedMotion,storeReducedMotion} from './motion.js';
export function MotionToggle({reducedMotion,onReducedMotionChange}){
 const [reduced,setReduced]=useState(reducedMotion??false),[system,setSystem]=useState(false),callback=useRef(onReducedMotionChange);
 callback.current=onReducedMotionChange;
 useEffect(()=>{
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  function sync(){const next=preferredReducedMotion();setSystem(media.matches);setReduced(next);applyReducedMotion(next);callback.current?.(next);}
  sync();
  const storage=event=>{if(event.key===motionStorageKey||event.key===null)sync();};
  media.addEventListener('change',sync);window.addEventListener('storage',storage);
  return()=>{media.removeEventListener('change',sync);window.removeEventListener('storage',storage);};
 },[]);
 function toggle(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const next=document.documentElement.dataset.reducedMotion!=='true';
  storeReducedMotion(next);setReduced(next);callback.current?.(next);
 }
 const active=system||Boolean(reducedMotion??reduced);
 return <Button data-ds-motion-toggle="" type="button" className="ds-motion-toggle" variant={active?'secondary':'ghost'} size="icon" aria-label="Reduced motion" aria-pressed={active} aria-disabled={system} title={system?'Reduced motion is enabled by your system':active?'Enable animations':'Reduce animations'} onClick={toggle}><Accessibility aria-hidden="true"/></Button>;
}
