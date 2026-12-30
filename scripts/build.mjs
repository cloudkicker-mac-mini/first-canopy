import {mkdir,copyFile,cp,readFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});
for(const file of ['index.html','styles.css','app.js','model.js','config.js','mobile.js','plan-store.js','sw.js','manifest.webmanifest']){await readFile(file);await copyFile(file,`dist/${file}`);}
await cp('assets','dist/assets',{recursive:true});
console.log('Built static site in dist/');
