import {mkdir,readFile,writeFile,readdir,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {dirname} from 'node:path';
// One release fingerprint covers the complete runtime graph. Old cached HTML
// can never accidentally load a different release's CSS or ES modules.
const runtime=['index.html','styles.css','app.js','model.js','layout.js','config.js','inquiry.js','mobile.js','plan-store.js','sw.js','manifest.webmanifest'];
async function walk(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=`${dir}/${e.name}`;out.push(...(e.isDirectory()?await walk(p):[p]));}return out;}
const assets=(await walk('assets')).sort();
const source=new Map(await Promise.all([...runtime,...assets].map(async p=>[p,await readFile(p)])));
const hash=createHash('sha256');for(const [path,body]of [...source].sort(([a],[b])=>a.localeCompare(b))){hash.update(path);hash.update(body);}const release=hash.digest('hex').slice(0,12);
const immutable=[...runtime.filter(p=>/\.(js|css)$/.test(p)&&p!=='sw.js'),...assets];
const names=new Map(immutable.map(p=>[p,p.replace(/(\.[^./]+)$/,`.${release}$1`)]));
function rewrite(text){for(const [oldName,newName]of names)text=text.replaceAll(oldName,newName);return text;}
await rm('dist',{recursive:true,force:true});await mkdir('dist/assets',{recursive:true});
for(const [path,body]of source){if(path==='sw.js')continue;const target=names.get(path)||path;let output=body;if(/\.(html|css|js|webmanifest)$/.test(path))output=rewrite(body.toString());if(path==='index.html')output=output.replace('href="manifest.webmanifest"',`href="manifest.webmanifest?v=${release}"`).replace('<head>',`<head><meta name="app-release" content="${release}">`);await mkdir(dirname(`dist/${target}`),{recursive:true});await writeFile(`dist/${target}`,output);}
const used=[...names].filter(([p])=>!p.startsWith('assets/')||runtime.some(f=>source.get(f).toString().includes(p))).map(([,p])=>p);
const shell=['./','./index.html','./manifest.webmanifest',...used].map(p=>p.startsWith('./')?p:`./${p}`);
let worker=source.get('sw.js').toString().replace(/const VERSION='[^']+';/,`const VERSION='first-canopy-shell-${release}';`).replace(/const SHELL=\[[\s\S]*?\];/,`const SHELL=${JSON.stringify(shell)};`);
await writeFile('dist/sw.js',worker);await writeFile('dist/release.json',JSON.stringify({release,assets:[...names.values()]},null,2));
console.log(`Built immutable release ${release} in dist/`);
