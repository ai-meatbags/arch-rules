import { ensure } from "./record.mjs";
import { resolve } from "./catalog.mjs";
export function splitLegacy(source){
 const matrix=[...source.matchAll(/^\| (AP-\d+) \| (.*?) \| (critical|baseline|guideline|reserved) \| (.*?) \|$/gm)].map(m=>({id:m[1],label:m[2],priority:m[3],minStage:m[4]}));
 const heads=[...source.matchAll(/^### (AP-\d+) — (.*)$/gm)];
 const records=heads.map((h,i)=>{const b=source.slice(h.index,heads[i+1]?.index??source.length),j=b.search(/^## /m),body=j<0?b:b.slice(0,j);const section=[...source.slice(0,h.index).matchAll(/^## (.*)$/gm)].at(-1)[1];const row=matrix.find(r=>r.id===h[1]);ensure(row,"missing source metadata");return {...row,title:h[2],sourceOrder:i,sourceSection:section,body}});
 ensure(matrix.length===records.length&&new Set(records.map(r=>r.id)).size===matrix.length,"legacy inventory");return records;
}

export function compareLegacy(index,records,source){
 const old=splitLegacy(source);ensure(old.length===index.rules.length,"legacy count");
 for(const r of old){const a=resolve(index,r.id),b=records.find(x=>x.meta.id===r.id);ensure(b&&b.body===r.body,"body drift: "+r.id);for(const key of ["label","title","priority","minStage","sourceOrder","sourceSection"])ensure(a[key]===r[key],"metadata drift: "+r.id+" "+key);ensure(a.status===(r.priority==="reserved"?"reserved":"active"),"status drift: "+r.id)}return old.length;
}

export function comparePrevious(previous,current){
 const now=new Map(current.map(r=>[r.meta.id,r]));
 for(const old of previous){const next=now.get(old.meta.id);ensure(next,"previous ID missing: "+old.meta.id);ensure(old.path===next.path,"previous rule path changed: "+old.meta.id);if(old.meta.status==="reserved")ensure(next.meta.status==="reserved"&&next.body===old.body,"reserved identity changed: "+old.meta.id);if(old.meta.status==="archived")ensure(next.meta.status==="archived","archived identity reactivated: "+old.meta.id);if(old.meta.status==="archived"||next.meta.status==="archived"){ensure(next.body===old.body,"archived body drift: "+old.meta.id);for(const k of ["title","label","priority","minStage","sourceOrder","sourceSection"])ensure(next.meta[k]===old.meta[k],"archived metadata drift: "+old.meta.id+" "+k);}}
 return previous.length;
}
