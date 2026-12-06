import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {Button} from '../dist/components/ui/button.js';
import {ProductHeader} from '../dist/product-header.js';

test('packaged primitives render without consumer aliases and preserve native attributes',()=>{
 const html=renderToStaticMarkup(createElement(Button,{disabled:true,'aria-label':'Save change'},'Save'));
 assert.match(html,/<button/);assert.match(html,/disabled=""/);assert.match(html,/aria-label="Save change"/);
});
test('shared header accepts the consuming product navigation label',()=>{
 const html=renderToStaticMarkup(createElement(ProductHeader,{brand:'MDK',navigationLabel:'MDK pages',navigation:createElement('a',{href:'./docs/'},'Documentation')}));
 assert.match(html,/aria-label="MDK pages"/);assert.match(html,/href="\.\/docs\/"/);assert.doesNotMatch(html,/AI Performance/);
});
