// Read-only research experiment. No active policy or runtime dependency.
import {readFileSync} from 'node:fs';
const modules = {
  "modularity": [
    10,
    11,
    14,
    15,
    18,
    19,
    20,
    21,
    25,
    72,
    73,
    74
  ],
  "contracts": [
    12,
    22,
    26,
    32,
    46,
    48,
    50
  ],
  "data": [
    13,
    33,
    34,
    49,
    60,
    61,
    62,
    77
  ],
  "reliability": [
    23,
    35,
    47,
    59
  ],
  "security": [
    16,
    17,
    37,
    39,
    40,
    41,
    42,
    43,
    44,
    45
  ],
  "operations": [
    24,
    27,
    38,
    58
  ],
  "frontend": [
    51,
    52,
    53,
    54,
    55
  ],
  "design-system": [
    64,
    68,
    69,
    70
  ],
  "verification": [
    28,
    56,
    57,
    75,
    76
  ],
  "stack": [
    29,
    63,
    65,
    66,
    67,
    71
  ]
};
function assert(condition,message){if(!condition)throw new Error(message)}

function compose(source,modules){
 const rows=[...source.matchAll(/^\| (AP-\d+) \| (.*?) \| (critical|baseline|guideline|reserved) \| (.*?) \|$/gm)].map(m=>({id:m[1],title:m[2],priority:m[3],stage:m[4]}));
 const headings=[...source.matchAll(/^### (AP-\d+) — .*$/gm)];
 const owners=new Map(), bodies=new Map(), seen=new Set();
 for(const [module,ns] of Object.entries(modules))for(const n of ns){const id="AP-"+String(n).padStart(3,"0");assert(!owners.has(id),"duplicate module ownership: "+id);owners.set(id,module)}
 for(let i=0;i<headings.length;i++){const h=headings[i],id=h[1];assert(!bodies.has(id),"duplicate rule body: "+id);const chunk=source.slice(h.index,headings[i+1]?.index??source.length);const section=chunk.search(/^## /m);bodies.set(id,section<0?chunk:chunk.slice(0,section))}
 for(const row of rows){assert(!seen.has(row.id),"duplicate metadata: "+row.id);seen.add(row.id);assert(bodies.has(row.id),"missing body: "+row.id);if(row.priority==="reserved"){assert(row.stage==="n/a"&&!owners.has(row.id),"reserved ID reused: "+row.id)}else{assert(["mvp","prod","scale"].includes(row.stage),"invalid stage: "+row.id);assert(owners.has(row.id),"missing module: "+row.id);assert(bodies.get(row.id).includes("**Требование"),"missing requirement: "+row.id)}}
 assert(bodies.size===rows.length,"unindexed rule body");assert(owners.size===rows.filter(r=>r.priority!=="reserved").length,"unknown module member");
 return {index:rows.filter(r=>r.priority!=="reserved").map(r=>({...r,module:owners.get(r.id)})),reserved:rows.filter(r=>r.priority==="reserved").map(r=>r.id),bodies};
}

function resolve(index,stage,decisions){
 const stages=["mvp","prod","scale"];assert(stages.includes(stage),"invalid query stage");
 const selected=[],excluded=[],unknown=[];
 for(const row of index){const d=decisions[row.module];if(!d){unknown.push({...row,reason:"module applicability unresolved"});continue}assert(["include","exclude"].includes(d.status)&&typeof d.reason==="string"&&d.reason.trim(),"explicit reason required");
 if(d.status==="exclude"){excluded.push({...row,reason:d.reason});continue}
 selected.push({...row,mode:stages.indexOf(row.stage)>stages.indexOf(stage)?"future-threshold":row.priority==="guideline"?"guideline":"mandatory",reason:d.reason})}
 return {selected,excluded,unknown,ready:unknown.length===0};
}

function loadSelected(selection,bodies){return selection.selected.map(r=>{const body=bodies.get(r.id);assert(typeof body==="string"&&body.startsWith("### "+r.id+" — "),"missing selected body "+r.id);return {...r,body}})}

function probe(source,modules){
 const checks=[];const pass=(name,fn)=>{fn();checks.push(name)};const reject=(name,fn,expected)=>pass(name,()=>{let error;try{fn()}catch(e){error=e}assert(error&&error.message.includes(expected),"negative control did not reject: "+name+" / "+error?.message)});
 const catalog=compose(source,modules);
 pass("complete inventory",()=>assert(catalog.index.length===65&&catalog.reserved.length===3,"wrong inventory"));
 pass("body parity",()=>assert(catalog.index.every(r=>source.includes(catalog.bodies.get(r.id))&&catalog.bodies.get(r.id).startsWith("### "+r.id+" — ")),"body not source slice"));
 const decisions=Object.fromEntries(Object.keys(modules).map(m=>[m,{status:["modularity","contracts"].includes(m)?"include":"exclude",reason:["modularity","contracts"].includes(m)?"controlled example: composition and contract review":"controlled example: other surfaces explicitly excluded"}]));
 const mvp=resolve(catalog.index,"mvp",decisions),prod=resolve(catalog.index,"prod",decisions);
 pass("explicit coverage",()=>assert(mvp.ready&&mvp.selected.length===19&&mvp.excluded.length===46,"scope coverage"));
 pass("AP-020 mandatory MVP",()=>assert(mvp.selected.find(r=>r.id==="AP-020")?.mode==="mandatory","AP-020 omitted"));
 pass("AP-046 future threshold MVP",()=>assert(mvp.selected.find(r=>r.id==="AP-046")?.mode==="future-threshold","AP-046 incorrectly mandatory"));
 pass("AP-046 mandatory production",()=>assert(prod.selected.find(r=>r.id==="AP-046")?.mode==="mandatory","AP-046 not mandatory"));
 const open={...decisions};delete open.data;
 pass("unknown applicability not silently excluded",()=>{const x=resolve(catalog.index,"mvp",open);assert(!x.ready&&x.unknown.some(r=>r.id==="AP-033")&&!x.excluded.some(r=>r.id==="AP-033"),"unknown silently resolved")});
 pass("actual body lookup",()=>assert(loadSelected(mvp,catalog.bodies).some(r=>r.id==="AP-020"&&r.body.includes("Порт выражает потребность потребителя")),"actual rule body missing"));
 reject("duplicate ownership",()=>compose(source,{...modules,extra:[20]}),"duplicate module ownership");
 reject("reserved reuse",()=>compose(source,{...modules,extra:[30]}),"reserved ID reused");
 reject("missing rule body",()=>compose(source.replace(/^### AP-020 — .*$/m,"### REMOVED"),modules),"missing body");
 reject("duplicate rule body",()=>compose(source+"\n### AP-020 — duplicate\n",modules),"duplicate rule body");
 reject("invalid stage",()=>compose(source.replace(/(\| AP-020 \|.*\| critical \| )mvp( \|)/,"$1bogus$2"),modules),"invalid stage");
 reject("missing selected body",()=>{const b=new Map(catalog.bodies);b.delete("AP-020");loadSelected(mvp,b)},"missing selected body");
 reject("unjustified exclusion",()=>resolve(catalog.index,"mvp",{...decisions,data:{status:"exclude",reason:""}}),"explicit reason required");
 reject("invalid query stage",()=>resolve(catalog.index,"wrong",decisions),"invalid query stage");
 const loaded=loadSelected(mvp,catalog.bodies);
 return {checks,active:catalog.index.length,reserved:catalog.reserved.length,selected:loaded.length,excluded:mvp.excluded.length,fullChars:source.length,indexChars:JSON.stringify(catalog.index).length,selectedBodyChars:loaded.reduce((n,r)=>n+r.body.length,0),unknownExample:resolve(catalog.index,"mvp",open).unknown.length};
}
const source = readFileSync(process.argv[2] || 'arch-rules.md','utf8');
console.log(JSON.stringify(probe(source,modules),null,2));
