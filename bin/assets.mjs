#!/usr/bin/env node
import {cp,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const output=process.argv[2];
if(!output)throw new Error('Usage: product-design-assets <output-directory>');
await mkdir(resolve(output),{recursive:true});
await cp(fileURLToPath(new URL('../styles/',import.meta.url)),resolve(output),{recursive:true});
console.log('Shared design assets copied.');
