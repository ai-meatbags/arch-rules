import { ensure } from "./record.mjs";
import { resolve } from "./catalog.mjs";
export function select(index,stage,decisions){
 const stages=["mvp","prod","scale"];ensure(stages.includes(stage),"invalid stage");
 for(const id of Object.keys(decisions))ensure(resolve(index,id).status==="active","decision for non-active rule: "+id);
 const selected=[],excluded=[],unresolved=[];
 for(const r of index.rules){if(r.status!=="active")continue;const d=decisions[r.id];if(!d){unresolved.push({...r,reason:"applicability unresolved"});continue}
 ensure(["include","exclude"].includes(d.status)&&typeof d.reason==="string"&&d.reason.trim(),"explicit applicability reason required: "+r.id);
 if(d.status==="exclude")excluded.push({...r,reason:d.reason});else selected.push({...r,mode:stages.indexOf(r.minStage)>stages.indexOf(stage)?"future-threshold":r.priority==="guideline"?"guideline":"mandatory",reason:d.reason});
 }return {selected,excluded,unresolved,ready:unresolved.length===0};
}
