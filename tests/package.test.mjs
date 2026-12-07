import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {Button} from '../dist/components/ui/button.js';
import {ProductHeader} from '../dist/product-header.js';
import {buttonVariants} from '../dist/components/ui/button.js';
import {badgeVariants} from '../dist/components/ui/badge.js';
import {readFile} from 'node:fs/promises';
import {DocumentationToc} from '../dist/documentation-toc.js';

test('packaged primitives render without consumer aliases and preserve native attributes',()=>{
 const html=renderToStaticMarkup(createElement(Button,{disabled:true,'aria-label':'Save change'},'Save'));
 assert.match(html,/<button/);assert.match(html,/disabled=""/);assert.match(html,/aria-label="Save change"/);
});
test('shared header accepts the consuming product navigation label',()=>{
 const html=renderToStaticMarkup(createElement(ProductHeader,{brand:'MDK',navigationLabel:'MDK pages',navigation:createElement('a',{href:'./docs/'},'Documentation')}));
 assert.match(html,/aria-label="MDK pages"/);assert.match(html,/href="\.\/docs\/"/);assert.doesNotMatch(html,/AI Performance/);
});

test('exported variant classes have shipped CSS without a utility generation step',async()=>{
 const css=await readFile(new URL('../styles/components.css',import.meta.url),'utf8');
 const classes=[...['default','destructive','outline','secondary','ghost','link'].map(variant=>buttonVariants({variant})),
  ...['default','sm','lg','icon'].map(size=>buttonVariants({size})),
  ...['default','secondary','destructive','outline'].map(variant=>badgeVariants({variant}))];
 for(const name of new Set(classes.flatMap(value=>value.split(/\s+/))))assert.ok(css.includes('.'+name),`Missing shipped style for ${name}`);
});

test('shared TOC prerenders real section anchors and an accessible back link',()=>{
 const ref={current:null};
 const html=renderToStaticMarkup(createElement(DocumentationToc,{sections:[{id:'setup',title:'Setup'}],root:ref,article:ref,backLink:{href:'../'},backLabel:'Back to guide'}));
 assert.match(html,/data-ds-toc=""/);assert.match(html,/href="#setup"/);assert.match(html,/aria-label="Back to guide"/);assert.match(html,/href="\.\.\/"/);
});

import {CodeBlock} from '../dist/code-block.js';
test('code panels preserve code and identify the same accessible copy action',()=>{
 const html=renderToStaticMarkup(createElement(CodeBlock,null,createElement('code',{className:'language-sh'},'npm install example')));
 assert.match(html,/Terminal/);assert.match(html,/npm install example/);assert.match(html,/aria-label="Copy code"/);assert.match(html,/ds-code-toolbar/);
});
import {runInNewContext} from 'node:vm';
import {themeInitializationScript} from '../dist/theme.js';
import {ThemeToggle} from '../dist/theme-toggle.js';
test('every shared header includes one accessible theme control',()=>{
 const html=renderToStaticMarkup(createElement(ProductHeader,{brand:'Example',navigation:createElement('a',{href:'./'},'Overview')}));
 assert.equal((html.match(/data-ds-theme-toggle=/g)||[]).length,1);
 assert.match(html,/aria-label="Dark mode"/);
 assert.match(renderToStaticMarkup(createElement(ThemeToggle,{theme:'dark'})),/aria-pressed="true"/);
});
test('head initialization resolves saved themes and the dark default before React, including denied storage',()=>{
 for(const [saved,dark,denied,expected]of [['light',true,false,'light'],[null,true,false,'dark'],['invalid',false,false,'dark'],[null,false,false,'dark'],[null,false,true,'dark'],[null,true,true,'dark']]){
  const classes=new Set(['dark']),root={dataset:{},style:{},classList:{remove:(...names)=>names.forEach(n=>classes.delete(n)),add:n=>classes.add(n)}};
  runInNewContext(themeInitializationScript,{document:{documentElement:root},matchMedia:()=>({matches:dark}),localStorage:{getItem(){if(denied)throw Error('Storage denied');return saved;}}});
  assert.equal(root.dataset.theme,expected);assert.equal(root.style.colorScheme,expected);assert.deepEqual([...classes],[expected]);
 }
});
import {MotionToggle} from '../dist/motion-toggle.js';
test('every header includes one accessible motion control',()=>{
 const html=renderToStaticMarkup(createElement(ProductHeader,{brand:'Example',navigation:createElement('a',{href:'./'},'Overview')}));
 assert.equal((html.match(/data-ds-motion-toggle=/g)||[]).length,1);
 assert.match(html,/aria-label="Reduced motion"/);
 assert.match(renderToStaticMarkup(createElement(MotionToggle,{reducedMotion:true})),/aria-pressed="true"/);
});
test('motion reduction is initialized before React and cannot override the OS setting',()=>{
 for(const [saved,system,expected]of [['reduce',false,true],['full',false,false],['full',true,true],[null,true,true],[null,false,false]]){
 const root={dataset:{},style:{},classList:{remove(){},add(){}}};
 runInNewContext(themeInitializationScript,{document:{documentElement:root},matchMedia:q=>({matches:q.includes('reduced-motion')&&system}),localStorage:{getItem:k=>k==='product-design-motion'?saved:null}});
 assert.equal(root.dataset.reducedMotion,String(expected));
 }
});
