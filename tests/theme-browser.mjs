import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const urls=process.argv.slice(2),key='product-design-theme';
if(!urls.length)throw Error('Usage: npm run test:theme -- <url> [more page URLs]');
const browser=await chromium.launch({channel:'chrome',headless:true});
const state=async(page,theme)=>{await page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);await page.waitForFunction(t=>document.querySelector('[data-ds-theme-toggle]')?.getAttribute('aria-pressed')===String(t==='dark'),theme);};
try{
 for(const width of [1440,390]){
 let reference;
 for(const url of urls){
  const context=await browser.newContext({viewport:{width,height:1000},colorScheme:'light',reducedMotion:'no-preference'}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&/hydration|Minified React error/i.test(m.text()))errors.push(m.text());});
  await page.goto(url,{waitUntil:'networkidle'});await state(page,'dark');
  const button=page.getByRole('button',{name:'Dark mode',exact:true});assert.equal(await button.count(),1);
  const metrics=await button.evaluate(e=>{const s=getComputedStyle(e),svg=[...e.querySelectorAll('svg')].find(x=>getComputedStyle(x).display!=='none'),i=getComputedStyle(svg);return {width:s.width,height:s.height,padding:s.padding,border:s.border,borderRadius:s.borderRadius,font:s.font,iconWidth:i.width,iconHeight:i.height,stroke:i.strokeWidth};});
  if(reference)assert.deepEqual(metrics,reference,'Theme switch differs: '+url);else reference=metrics;
  await button.click();await state(page,'light');assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),'light');
  await page.reload({waitUntil:'networkidle'});await state(page,'light');
  await button.focus();await page.keyboard.press('Enter');await state(page,'dark');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);assert.deepEqual(errors,[]);
  await context.close();
 }
 console.log('Shared switch, dark default, storage, reload and keyboard verified: '+width+'px, '+urls.length+' pages.');
 }
 // The head initializer must work even when the React application is blocked.
 for(const url of urls){
  const context=await browser.newContext({colorScheme:'dark'});await context.addInitScript(k=>localStorage.setItem(k,'light'),key);
  await context.route(/(?:react-site|playground)\.js(?:\?.*)?$/,r=>r.abort());
  const page=await context.newPage();await page.goto(url,{waitUntil:'networkidle'});
  assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),'light','Pre-hydration theme: '+url);
  await context.close();
 }
 const context=await browser.newContext({colorScheme:'light'}),page=await context.newPage();
 await page.goto(urls[0],{waitUntil:'networkidle'});await state(page,'dark');
 await page.emulateMedia({colorScheme:'dark'});await state(page,'dark');
 await page.emulateMedia({colorScheme:'light'});await state(page,'dark');
 assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),null);
 await page.getByRole('button',{name:'Dark mode',exact:true}).click();await state(page,'light');
 await page.emulateMedia({colorScheme:'light'});await page.emulateMedia({colorScheme:'dark'});await state(page,'light');
 const last=urls.at(-1);
 if(new URL(last).origin===new URL(urls[0]).origin){await page.goto(last,{waitUntil:'networkidle'});await state(page,'light');}
 await context.close();
 const denied=await browser.newContext({colorScheme:'light'});await denied.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Denied','SecurityError');}}));
 const restricted=await denied.newPage();await restricted.goto(urls[0],{waitUntil:'networkidle'});await state(restricted,'dark');await restricted.getByRole('button',{name:'Dark mode',exact:true}).click();await state(restricted,'light');await denied.close();
 console.log('Pre-hydration preference, OS changes, cross-page choice and denied storage verified.');
}finally{await browser.close();}
