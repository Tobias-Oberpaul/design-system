export const motionStorageKey='product-design-motion';
export function preferredReducedMotion(){
 let saved;try{saved=localStorage.getItem(motionStorageKey);}catch{}
 return saved==='reduce'||matchMedia('(prefers-reduced-motion: reduce)').matches;
}
export function isMotionReduced(){
 return document.documentElement.dataset.reducedMotion==='true'||matchMedia('(prefers-reduced-motion: reduce)').matches;
}
export function applyReducedMotion(reduced){
 document.documentElement.dataset.reducedMotion=String(reduced);
 if(reduced)for(const animation of document.getAnimations()){
  if(animation instanceof CSSAnimation||animation instanceof CSSTransition)continue;
  if(Number.isFinite(animation.effect?.getComputedTiming().endTime))try{animation.finish();}catch{}
 }
 window.dispatchEvent(new CustomEvent('ds-motion-change',{detail:reduced}));
}
export function storeReducedMotion(reduced){
 try{localStorage.setItem(motionStorageKey,reduced?'reduce':'full');}catch{}
 applyReducedMotion(reduced);
}
