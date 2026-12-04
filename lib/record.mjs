
export function ensure(ok,msg){if(!ok)throw Error(msg)}

export function parseRule(text,path){
 const m=text.match(/^---\n([\s\S]*?)\n---\n/);ensure(m,"missing metadata: "+path);
 const meta=JSON.parse(m[1]),body=text.slice(m[0].length);
 ensure(/^AP-\d{3,}$/.test(meta.id)&&typeof meta.title==="string"&&typeof meta.label==="string","invalid identity: "+path);
 ensure(body.startsWith("### "+meta.id+" — "+meta.title+"\n")&&body.includes("**Требование")&&body.includes("**Критерии проверки"),"missing or mismatched body: "+meta.id);
 ensure(["active","archived","reserved"].includes(meta.status),"invalid status: "+meta.id);
 ensure(Array.isArray(meta.facets)&&meta.facets.every(x=>typeof x==="string")&&Array.isArray(meta.applicability)&&meta.applicability.every(x=>typeof x==="string"),"invalid discovery metadata: "+meta.id);
 if(meta.kind!==undefined||meta.appliesWhen!==undefined)ensure(meta.status!=="reserved"&&["principle","technology-preference","technology-practice","verification-practice"].includes(meta.kind)&&typeof meta.appliesWhen==="string"&&meta.appliesWhen.trim(),"invalid semantic discovery metadata: "+meta.id);
 ensure(Number.isInteger(meta.sourceOrder)&&typeof meta.sourceSection==="string","missing original heading locator: "+meta.id);
 if(meta.status==="reserved")ensure(meta.module==="reserved"&&meta.priority==="reserved"&&meta.minStage==="n/a","invalid reserved: "+meta.id);
 else ensure(meta.module!=="reserved"&&["critical","baseline","guideline"].includes(meta.priority)&&["mvp","prod","scale"].includes(meta.minStage),"invalid priority or stage: "+meta.id);
 if(meta.status==="archived")ensure(/^\d+\.\d+\.\d+$/.test(meta.archivedIn||"")&&typeof meta.archiveReason==="string"&&meta.archiveReason.trim()&&Array.isArray(meta.supersededBy)&&new Set(meta.supersededBy).size===meta.supersededBy.length,"incomplete archive metadata: "+meta.id);
 else ensure(meta.archivedIn===undefined&&meta.archiveReason===undefined&&meta.supersededBy===undefined,"unexpected archive metadata: "+meta.id);
 return {meta,body,path};
}
