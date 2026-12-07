import {build} from 'esbuild';
import {readdir,mkdir} from 'node:fs/promises';
const files=(await readdir('src/components/ui')).filter(file=>file.endsWith('.tsx'));
await mkdir('dist',{recursive:true});
await build({entryPoints:[...files.map(file=>'src/components/ui/'+file),'src/product-header.jsx','src/documentation-toc.jsx','src/code-block.jsx','src/theme.js','src/theme-toggle.jsx','src/motion.js','src/motion-toggle.jsx','src/site-motion.jsx'],outbase:'src',outdir:'dist',bundle:true,packages:'external',format:'esm',jsx:'automatic',sourcemap:true});
