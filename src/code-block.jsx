import React,{useEffect,useMemo,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {Button} from './components/ui/button';
export function CopyButton({getText,id,statusId}){
 const [state,setState]=useState('idle'),[message,setMessage]=useState('');const timer=useRef(null),busy=useRef(false);
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 async function copy(){if(busy.current)return;busy.current=true;clearTimeout(timer.current);setMessage('');
  try{await navigator.clipboard.writeText(getText());setState('copied');setMessage('Commands copied.');timer.current=setTimeout(()=>{setState('idle');setMessage('');},2000);}
  catch{setState('error');setMessage('Select the code and press Ctrl+C or ⌘C to copy.');}
  finally{busy.current=false;}
 }
 return <><Button id={id} type="button" className="ds-copy-button" variant="outline" size="sm" onClick={copy} aria-label="Copy code"><span aria-hidden={state==='copied'}>Copy</span><span aria-hidden={state!=='copied'}>Copied</span></Button><span id={statusId} role="status" className={state==='error'?'ds-copy-status':'sr-only'}>{message}</span></>;
}
export function codeLabel(language=''){return /^(sh|shell|bash|console|terminal)$/i.test(language)?'Terminal':language?language.toUpperCase():'Code';}
export function CodeBlock({children,...props}){
 const pre=useRef(null);const language=React.isValidElement(children)?children.props.className?.match(/language-([\w-]+)/)?.[1]:'';
 return <div className="ds-code-block"><div className="ds-code-toolbar"><span>{codeLabel(language)}</span><span><CopyButton getText={()=>pre.current.textContent.trimEnd()}/></span></div><pre {...props} ref={pre}>{children}</pre></div>;
}
// Authored HTML remains the source. React owns copy controls in stable portal hosts.
export function useCodeBlocks(root,html){
 const [hosts,setHosts]=useState([]);const content=useMemo(()=>({__html:html}),[html]);
 useEffect(()=>{
  const blocks=[...root.current.querySelectorAll('pre')].filter(pre=>!pre.closest('.ds-code-block')).map(pre=>{
   const wrapper=document.createElement('div'),bar=document.createElement('div'),label=document.createElement('span'),host=document.createElement('span');
   wrapper.className='ds-code-block';bar.className='ds-code-toolbar';
   label.textContent=pre.dataset.codeLabel||codeLabel(pre.querySelector('code')?.className.match(/language-([\w-]+)/)?.[1]);
   pre.before(wrapper);wrapper.append(bar,pre);bar.append(label,host);
   return {pre,wrapper,host,setup:!!pre.querySelector('#setup-commands')};
  });
  setHosts(blocks);return()=>blocks.forEach(({pre,wrapper})=>{wrapper.before(pre);wrapper.remove();});
 },[html,root]);
 return {content,controls:hosts.map(({pre,host,setup},index)=>createPortal(<CopyButton id={setup?'copy-setup':undefined} statusId={setup?'copy-status':undefined} getText={()=>pre.textContent.trimEnd()}/>,host,String(index)))};
}
