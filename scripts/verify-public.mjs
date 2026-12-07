import {existsSync,readdirSync,readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
assert(!existsSync('src/data/my-data.js'));assert(!existsSync('public/private'));
const walk=p=>readdirSync(p,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(p+'/'+x.name):[p+'/'+x.name]);
for(const p of [...walk('src'),...walk('public/data')]){const text=readFileSync(p,'utf8');assert(!/\/Users\/|gh[pousr]_[A-Za-z0-9]{30,}|-----BEGIN .*PRIVATE KEY/.test(text),p+' contains private data');}
for(const p of ['public/media/orb.mp4','public/media/jellyfish.mp4','public/data/catalog.json'])assert(existsSync(p));
const c=JSON.parse(readFileSync('public/data/catalog.json'));assert(c.records.length===3);assert(c.records.every(x=>x.id.startsWith('demo-')));
console.log('PASS public framework: demo-only records, no private data or local paths, animation assets present');
