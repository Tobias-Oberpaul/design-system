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
