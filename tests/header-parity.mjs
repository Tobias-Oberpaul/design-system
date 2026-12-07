import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const urls=process.argv.slice(2);
if(urls.length<2)throw new Error('Usage: npm run test:header -- <website-url> <website-url> [more URLs]');
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
 for(const width of [1440,960,390])for(const theme of ['light','dark']){
  let reference;
  for(const url of urls){
   const page=await browser.newPage({viewport:{width,height:1000},deviceScaleFactor:1,reducedMotion:'reduce'});
   await page.goto(url,{waitUntil:'networkidle'});
   await page.locator('[data-ds-header]').waitFor();
   await page.evaluate(async theme=>{const root=document.documentElement;root.classList.toggle('dark',theme==='dark');root.classList.toggle('light',theme==='light');root.dataset.theme=theme;window.scrollTo(0,0);await document.fonts.ready;},theme);
   const signature=await page.evaluate(()=>{
    const header=document.querySelector('[data-ds-header]'),nav=header.querySelector('[data-header-nav]'),first=nav.firstElementChild,second=first.nextElementSibling,brand=header.querySelector('[data-header-brand]'),action=header.querySelector('[data-header-actions] > a, [data-header-actions] button');
    const properties=(element,keys)=>Object.fromEntries(keys.map(key=>[key,getComputedStyle(element)[key]]));
    const h=header.getBoundingClientRect(),n=nav.getBoundingClientRect();
    return {
     header:{height:h.height,width:h.width,x:h.x,y:h.y,...properties(header,['paddingLeft','paddingRight','fontFamily','fontSize','lineHeight','borderBottomWidth','borderBottomStyle','borderBottomColor'])},
     brand:properties(brand,['height','fontFamily','fontSize','fontWeight','lineHeight','letterSpacing']),
     action:action?properties(action,['height','display','alignItems','justifyContent','fontFamily','fontSize','lineHeight']):null,
     navigation:{height:n.height,top:n.top-h.top,center:n.left+n.width/2,...properties(nav,['borderTopWidth','borderBottomWidth','borderColor','borderRadius','boxSizing','boxShadow'])},
     item:properties(first,['height','minHeight','paddingLeft','paddingRight','borderTopWidth','borderBottomWidth','fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','boxShadow']),
     separator:properties(second,['borderLeftWidth']),
     separatorLine:Object.fromEntries(['width','backgroundColor'].map(key=>[key,getComputedStyle(second,'::before')[key]])),
    };
   });
   const box=await page.locator('[data-ds-header]').boundingBox();
   const line=await page.screenshot({clip:{x:0,y:box.y+box.height-1,width,height:1}});
   await page.locator('[data-header-nav] > :is(a,button)').first().hover();
   signature.hover=await page.locator('[data-header-nav] > :is(a,button)').first().evaluate(element=>({background:getComputedStyle(element).backgroundColor,height:getComputedStyle(element).height,fontWeight:getComputedStyle(element).fontWeight}));
   if(reference){assert.deepEqual(signature,reference.signature,`Header differs at ${width}px in ${theme}: ${url}`);assert.ok(line.equals(reference.line),`Border pixels differ at ${width}px in ${theme}: ${url}`);}
   else reference={signature,line};
   await page.close();
  }
  console.log(`Identical header metrics, hover styles and border pixels: ${width}px, ${theme}, ${urls.length} websites.`);
 }
}finally{await browser.close();}
