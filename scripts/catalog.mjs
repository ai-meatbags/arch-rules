import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {ensure,parseRule} from '../lib/record.mjs';
import {compose,resolve,renderIndex,renderNavigation} from '../lib/catalog.mjs';
import {select} from '../lib/selection.mjs';
import {testCatalog} from '../tests/catalog-checks.mjs';
const base=fileURLToPath(new URL('../',import.meta.url));
const read=p=>readFileSync(join(base,p),'utf8');
const root=JSON.parse(read('catalog.json')),version=read('VERSION').trim();
const records=root.modules.flatMap(m=>readdirSync(join(base,m.path),{withFileTypes:true}).map(e=>{ensure(e.isFile()&&/^AP-\d{3,}\.md$/.test(e.name),'unexpected module entry '+m.path+'/'+e.name);const path=m.path+'/'+e.name;return parseRule(read(path),path)}));
const index=compose(root,version,records),views=[[root.index,renderIndex(index)],[root.navigation,renderNavigation(index)]];
const [cmd,arg,extra]=process.argv.slice(2);
if(cmd==='generate'){for(const [p,c] of views)writeFileSync(join(base,p),c);}
else if(cmd==='check'){for(const [p,c] of views)ensure(read(p)===c,'stale generated view: '+p);const checks=testCatalog(root,version,records,index,arg?readFileSync(arg,'utf8'):undefined);console.log(JSON.stringify({version,checks,passed:checks.length,legacyParity:arg?'checked':'not-requested'},null,2));}
else if(cmd==='resolve'){const r=resolve(index,arg);console.log(JSON.stringify({record:r,body:records.find(x=>x.meta.id===r.id).body},null,2));}
else if(cmd==='select'){ensure(arg&&extra,'usage: select STAGE DECISIONS.json');console.log(JSON.stringify(select(index,arg,JSON.parse(readFileSync(extra,'utf8'))),null,2));}
else throw Error('usage: catalog.mjs generate | check [legacy.md] | resolve AP-ID | select STAGE DECISIONS.json');
