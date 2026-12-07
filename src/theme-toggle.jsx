import React,{useEffect,useRef,useState} from 'react';
import {Moon,Sun} from 'lucide-react';
import {Button} from './components/ui/button';
import {applyTheme,preferredTheme,savedTheme,storeTheme,themeStorageKey} from './theme.js';

export function ThemeToggle({theme,onThemeChange}){
 const [resolved,setResolved]=useState(theme??null);
 const callback=useRef(onThemeChange),explicit=useRef(false);
 callback.current=onThemeChange;
 useEffect(()=>{
  explicit.current=savedTheme()!==null;
  const initial=preferredTheme();applyTheme(initial);setResolved(initial);
  const media=matchMedia('(prefers-color-scheme: dark)');
  function sync(next){applyTheme(next);setResolved(next);callback.current?.(next);}
  const system=()=>{if(!explicit.current)sync(media.matches?'dark':'light');};
  const storage=event=>{if(event.key===themeStorageKey||event.key===null){explicit.current=savedTheme()!==null;sync(preferredTheme());}};
  media.addEventListener('change',system);window.addEventListener('storage',storage);
  return()=>{media.removeEventListener('change',system);window.removeEventListener('storage',storage);};
 },[]);
 useEffect(()=>{if(theme==='light'||theme==='dark'){applyTheme(theme);setResolved(theme);}},[theme]);
 function toggle(){
  const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
  explicit.current=true;storeTheme(next);setResolved(next);callback.current?.(next);
 }
 const dark=(theme??resolved)==='dark';
 return <Button data-ds-theme-toggle="" type="button" className="ds-theme-toggle" variant="ghost" size="icon" aria-label="Dark mode" aria-pressed={dark} title={resolved===null?'Toggle color theme':dark?'Switch to light mode':'Switch to dark mode'} onClick={toggle}><Moon className="ds-theme-moon" aria-hidden="true"/><Sun className="ds-theme-sun" aria-hidden="true"/></Button>;
}
