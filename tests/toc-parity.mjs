import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {chromium} from 'playwright';
const urls=process.argv.slice(2);
if(urls.length<2)throw new Error('Usage: npm run test:toc -- <documentation-url> <documentation-url> [more URLs]');
async function settleScroll(page){await page.evaluate(()=>new Promise(resolve=>{let last=NaN,stable=0;function check(){const y=document.querySelector('[data-ds-reader]').scrollTop;stable=Math.abs(y-last)<.1?stable+1:0;last=y;if(stable>=6)resolve();else requestAnimationFrame(check);}requestAnimationFrame(check);}));}
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
 if(process.env.TOC_CAPTURE_DIR)await mkdir(process.env.TOC_CAPTURE_DIR,{recursive:true});
 for(const width of [1600,1440,960,390])for(const theme of ['light','dark']){
  let reference;
  for(const [index,url] of urls.entries()){
   const page=await browser.newPage({viewport:{width,height:1000},reducedMotion:process.env.REDUCED_MOTION==='reduce'?'reduce':'no-preference'}),errors=[];
   page.on('pageerror',error=>errors.push(error.message));
   await page.addInitScript(()=>{window.__tocAnimations=0;const animate=Element.prototype.animate;Element.prototype.animate=function(...args){if(this.classList.contains('docs-toc-marker'))window.__tocAnimations++;return animate.apply(this,args);};});
   await page.goto(url,{waitUntil:'networkidle'});
   await page.locator('[data-ds-toc]').waitFor();
   assert.equal(await page.locator('[data-ds-toc]').count(),1);
   assert.ok(await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--motion-duration-morph').trim()),'TOC requires the installed MDK motion.css tokens.');
   await page.evaluate(async theme=>{document.documentElement.classList.toggle('dark',theme==='dark');document.documentElement.classList.toggle('light',theme==='light');document.documentElement.dataset.theme=theme;await document.fonts.ready;},theme);
   const links=page.locator('[data-ds-toc] a[href^="#"]');
   const first=await links.first().getAttribute('href'),last=await links.last().getAttribute('href');
   await links.first().evaluate(link=>link.click());
   await settleScroll(page);
   await page.waitForFunction(hash=>document.querySelector('[data-ds-toc] a[aria-current="location"]')?.hash===hash,first);
   const signature=await page.evaluate(()=>{
    const nav=document.querySelector('[data-ds-toc]'),link=nav.querySelector('a[href^="#"]'),marker=link.querySelector('.docs-toc-marker'),label=link.querySelector('.docs-toc-label');
    const props=(node,names)=>Object.fromEntries(names.map(name=>[name,getComputedStyle(node)[name]]));
    return {nav:props(nav,['position','left','top','display','gap','fontFamily','fontSize','lineHeight','paddingLeft','paddingRight','borderBottomWidth','borderBottomColor']),link:props(link,['height','minHeight','fontSize','fontFamily','fontWeight','lineHeight','paddingLeft','paddingRight']),marker:props(marker,['display','height','backgroundImage']),label:props(label,['display','whiteSpace'])};
   });
   if(reference)assert.deepEqual(signature,reference,`TOC differs at ${width}px in ${theme}: ${url}`);else reference=signature;
   if(process.env.TOC_CAPTURE_DIR)await page.screenshot({path:`${process.env.TOC_CAPTURE_DIR}/toc-${index}-${width}-${theme}.png`});
   await links.last().evaluate(link=>link.click());
   await settleScroll(page);
   await page.waitForFunction(hash=>document.querySelector('[data-ds-toc] a[aria-current="location"]')?.hash===hash,last);
   if(width<1280){
    const visible=await links.last().evaluate(link=>{const rail=link.closest('[data-ds-toc]').getBoundingClientRect(),box=link.getBoundingClientRect();return box.left>=rail.left-1&&box.right<=rail.right+1;});
    assert.ok(visible,'The current mobile section must remain visible in the rail.');
   }
   await page.reload({waitUntil:'networkidle'});
   await page.waitForFunction(hash=>document.querySelector('[data-ds-toc] a[aria-current="location"]')?.hash===hash,last);
   if(width>=1280&&process.env.REDUCED_MOTION!=='reduce')assert.ok(await page.evaluate(()=>window.__tocAnimations>0),'TOC markers must exercise real animations.');
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
   assert.equal(overflow,false);assert.deepEqual(errors,[]);
   const back=page.locator('[data-ds-toc] .docs-toc-back');
   if(await back.count()){
    const target=new URL(await back.getAttribute('href'),page.url());
    await back.click();await page.waitForURL(url=>url.pathname===target.pathname);
    await page.waitForFunction(()=>!document.querySelector('[data-ds-toc] .docs-toc-back'));
   }
   await page.close();
  }
  console.log(`Shared TOC styles, tracking, anchors and responsive rail verified: ${width}px, ${theme}, ${urls.length} pages.`);
 }
}finally{await browser.close();}
