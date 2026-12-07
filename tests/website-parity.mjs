import assert from 'node:assert/strict';
import {writeFile,mkdir} from 'node:fs/promises';
import {chromium} from 'playwright';
const urls=process.argv.slice(2),capture=process.env.WEBSITE_CAPTURE_DIR;
if(!urls.length)throw Error('Usage: npm run test:website -- <page-url> [more page URLs]');
const browser=await chromium.launch({channel:'chrome',headless:true}),report=[],failures=[];
if(capture)await mkdir(capture,{recursive:true});
try{
 for(const width of [1440,390])for(const theme of ['light','dark']){
 const signatures=new Map();
 for(const [index,url]of urls.entries()){
 const page=await browser.newPage({viewport:{width,height:1000},colorScheme:theme,reducedMotion:process.env.REDUCED_MOTION==='reduce'?'reduce':'no-preference'}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.__copiedText=text;}}}));
 assert.equal((await page.goto(url,{waitUntil:'networkidle'})).status(),200,url);
 await page.evaluate(async theme=>{const b=document.querySelector('[aria-label="Dark mode"]');if(b&&b.getAttribute('aria-pressed')!==String(theme==='dark'))b.click();document.documentElement.classList.toggle('dark',theme==='dark');document.documentElement.classList.toggle('light',theme==='light');document.documentElement.dataset.theme=theme;await document.fonts.ready;},theme);
 await page.waitForTimeout(100);
 let count=0;
 for(const frame of page.frames().filter(f=>!f.url().startsWith('about:'))){
 const inventory=await frame.evaluate(()=>{
 const visible=e=>e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0&&getComputedStyle(e).visibility!=='hidden';
 const base=['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','color'],surface=[...base,'backgroundColor','borderTopWidth','borderTopStyle','borderTopColor','borderRadius','paddingTop','paddingRight','paddingBottom','paddingLeft'];
 const groups=[['page-title','.ds-prose h1,.page-header h1',base],['hero-title','.ds-hero-copy h1',base],['hero-description','.ds-hero-copy>p:not(.ds-eyebrow)',base],['eyebrow','.ds-eyebrow',base],['section-title','.ds-prose h2,.ds-section-header h2',base],['paragraph','.ds-prose p:not(.ds-eyebrow),.page-header-description,.ds-section-header p',base],['code','.ds-code-block>pre',surface],['code-toolbar','.ds-code-toolbar',surface],['table-head','.ds-prose th',surface],['table-cell','.ds-prose td',surface],['example-card','.ds-example',surface.filter(p=>!p.startsWith('padding'))],['example-title','.ds-example>header h3',base]];
 const result=groups.flatMap(([kind,selector,props])=>[...document.querySelectorAll(selector)].filter(visible).map(e=>({kind,text:e.textContent.trim().slice(0,40),style:Object.fromEntries(props.map(p=>[p,getComputedStyle(e)[p]]))})));
 for(const e of [...document.querySelectorAll('.ds-button')].filter(visible)){
 if(e.closest('[data-header-nav],.ds-button-group,.split-button-group'))continue;
 const kind=(e.closest('[data-header-actions]')?'header-':'')+'button '+[...e.classList].filter(c=>c.startsWith('ds-button--')).sort().join(' ');
 result.push({kind,text:e.textContent.trim().slice(0,40),style:Object.fromEntries([...surface,'height'].map(p=>[p,getComputedStyle(e)[p]]))});
 }return {items:result,overflow:document.documentElement.scrollWidth>innerWidth+1};
 });
 if(inventory.overflow)failures.push(url+' has horizontal overflow in '+frame.url());
 for(const item of inventory.items){count++;const ref=signatures.get(item.kind);if(ref&&JSON.stringify(ref.style)!==JSON.stringify(item.style))failures.push({width,theme,url,frame:frame.url(),...item,expected:ref.style});else if(!ref)signatures.set(item.kind,item);}
 }
 const copy=page.getByRole('button',{name:'Copy code'}).first();if(await copy.count()){await copy.click();await page.waitForFunction(()=>!!window.__copiedText);assert.equal(await copy.locator('span').last().getAttribute('aria-hidden'),'false');}
 if(capture)await page.screenshot({path:capture+'/'+index+'-'+width+'-'+theme+'.png'});
 assert.deepEqual(errors,[],url);report.push({url,width,theme,elements:count});await page.close();
 }
 console.log('Audited all shared element families: '+width+'px, '+theme+', '+urls.length+' pages.');
 }
 if(capture)await writeFile(capture+'/report.json',JSON.stringify({pages:report,failures},null,2));
 if(failures.length){console.error(JSON.stringify(failures.slice(0,12),null,2));throw Error(failures.length+' shared-style discrepancies');}
}finally{await browser.close();}
