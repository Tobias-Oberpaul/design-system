export const themeStorageKey='product-design-theme';
export function savedTheme(){
 try{const theme=localStorage.getItem(themeStorageKey);return theme==='light'||theme==='dark'?theme:null;}catch{return null;}
}
export function preferredTheme(){
 return savedTheme()??(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
}
export function applyTheme(theme){
 const root=document.documentElement;
 root.classList.remove('light','dark');root.classList.add(theme);
 root.dataset.theme=theme;root.style.colorScheme=theme;
}
export function storeTheme(theme){
 try{localStorage.setItem(themeStorageKey,theme);}catch{}
 applyTheme(theme);
}
// Run in the document head before styles and hydration. Keep this browser-only.
export const themeInitializationScript="(()=>{let t;try{t=localStorage.getItem('product-design-theme')}catch{}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';const r=document.documentElement;r.classList.remove('light','dark');r.classList.add(t);r.dataset.theme=t;r.style.colorScheme=t;let m;try{m=localStorage.getItem('product-design-motion')}catch{}r.dataset.reducedMotion=String(m==='reduce'||matchMedia('(prefers-reduced-motion: reduce)').matches);})();";
