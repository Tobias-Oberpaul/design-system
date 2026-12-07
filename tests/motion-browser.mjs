import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const urls=process.argv.slice(2),key='product-design-motion';
if(!urls.length)throw Error('Usage: npm run test:motion -- <url> [more page URLs]');
const browser=await chromium.launch({channel:'chrome',headless:true});
const state=async(page,reduced)=>{await page.waitForFunction(value=>document.documentElement.dataset.reducedMotion===String(value)&&document.querySelector('[data-ds-motion-toggle]')?.getAttribute('aria-pressed')===String(value),reduced);};
const instrument=()=>{window.__mdkAnimations=0;const animate=Element.prototype.animate;Element.prototype.animate=function(...args){window.__mdkAnimations++;return animate.apply(this,args);};};
try{
 for(const width of [1440,390]){
 let reference;
 for(const url of urls){
 const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:'no-preference'});await context.addInitScript(instrument);
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&/hydration|Minified React error/i.test(m.text()))errors.push(m.text());});
 await page.goto(url,{waitUntil:'networkidle'});await state(page,false);
 assert.equal(await page.locator('[data-header-actions] a[href*="github.com"]').count(),0);
 assert.equal(await page.locator('footer a[href*="github.com"]').count(),0);
 assert.equal(await page.getByRole('link',{name:/^(App on GitHub|GitHub|App repository on GitHub)$/}).count(),0);
 assert.ok(await page.evaluate(()=>window.__mdkAnimations>0),'A real MDK content transition must run on '+url);
 const button=page.getByRole('button',{name:'Reduced motion',exact:true});assert.equal(await button.count(),1);
 const signature=await button.evaluate(e=>{const s=getComputedStyle(e),i=getComputedStyle(e.querySelector('svg'));return {width:s.width,height:s.height,padding:s.padding,border:s.border,borderRadius:s.borderRadius,icon:i.width,stroke:i.strokeWidth};});
 if(reference)assert.deepEqual(signature,reference,url);else reference=signature;
 await button.click();await state(page,true);assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),'reduce');
 await page.waitForTimeout(100);
 assert.equal(await page.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length),0);
 await page.reload({waitUntil:'networkidle'});await state(page,true);
 assert.equal(await page.evaluate(()=>window.__mdkAnimations),0,'Saved reduction must skip entry animations');
 await button.focus();await page.keyboard.press('Enter');await state(page,false);
 assert.equal(await page.evaluate(k=>localStorage.getItem(k),key),'full');
 const tabs=page.getByRole('tab',{name:'Decisions',exact:true});
 if(await tabs.count()){
 const before=await page.evaluate(()=>window.__mdkAnimations);await tabs.click();await page.waitForFunction(n=>window.__mdkAnimations>n,before);
 await button.click();await state(page,true);await page.getByRole('tab',{name:'Resources',exact:true}).click();
 await page.waitForTimeout(100);assert.equal(await page.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length),0);
 }
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);assert.deepEqual(errors,[]);
 await context.close();
 }
 console.log('MDK entries, shared motion control, persistence, keyboard and reduced interactions: '+width+'px, '+urls.length+' pages.');
 }
 for(const url of urls){
 const context=await browser.newContext({reducedMotion:'reduce'});await context.addInitScript(instrument);
 const page=await context.newPage();await page.goto(url,{waitUntil:'networkidle'});await state(page,true);
 const button=page.getByRole('button',{name:'Reduced motion',exact:true});assert.equal(await button.getAttribute('aria-disabled'),'true');await button.focus();await page.keyboard.press('Enter');await state(page,true);
 assert.equal(await page.evaluate(()=>window.__mdkAnimations),0,'System reduction must skip animations on '+url);
 await context.close();
 }
 console.log('System-enforced reduced motion verified on every supplied page.');
}finally{await browser.close();}
