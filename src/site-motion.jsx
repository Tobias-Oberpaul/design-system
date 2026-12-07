import {useEffect,useRef} from 'react';
import {createContentTransition} from '@tobiasoberpaul/mdk';
import {isMotionReduced} from './motion.js';
// Hosts own markup and layout. MDK owns every content animation recipe.
export function useMdkReveal(ref,{key,selector=':scope > *',initial=true}={}){
 const mounted=useRef(false);
 useEffect(()=>{
  const first=!mounted.current;mounted.current=true;
  const content=ref.current;
  if(!content||(!initial&&first)||isMotionReduced())return;
  const items=[...content.querySelectorAll(selector)].filter(item=>getComputedStyle(item).visibility!=='hidden'&&item.getClientRects().length);
  if(!items.length)return;
  const transition=createContentTransition({content,items,reveal:[],timing:'total',hostOwnsVisibility:true});
  transition.open();
  return()=>transition.destroy();
 },[ref,key,selector,initial]);
}
