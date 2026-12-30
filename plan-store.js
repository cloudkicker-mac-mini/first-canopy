import {normalize} from './model.js';
export const STORAGE_KEY='first-canopy-plans-v1';
const countOf=value=>Number.isInteger(value)&&value>=1&&value<=1000?value:null;
const statusOf=value=>['draft','details','request-ready'].includes(value)?value:'draft';
// Rental selections and local progress only. Never contact details, event notes,
// email payloads, or invented sent/confirmed/server-booking states.
export function readPlans(raw){try{const a=JSON.parse(raw);if(!Array.isArray(a))return [];return a.filter(p=>p&&typeof p==='object'&&p.selections&&typeof p.selections==='object').slice(0,5).map((p,i)=>({id:typeof p.id==='string'&&/^rental-[a-zA-Z0-9-]{1,80}$/.test(p.id)?p.id:`rental-${Number.isFinite(p.savedAt)?p.savedAt:0}-${i}`,status:statusOf(p.status),customGuests:countOf(p.customGuests),selections:normalize(p.selections),savedAt:Number.isFinite(p.savedAt)?p.savedAt:0}));}catch{return [];}}
export function saveProgress(previous,selections,{id,status='draft',customGuests=null}={},now=Date.now()){
 const plans=readPlans(JSON.stringify(previous));
 const plan={id:id&&/^rental-[a-zA-Z0-9-]{1,80}$/.test(id)?id:`rental-${now}`,status:statusOf(status),customGuests:countOf(customGuests),selections:normalize(selections),savedAt:now};
 return [plan,...plans.filter(p=>p.id!==plan.id)].slice(0,5);
}
export function addPlan(previous,selections,now=Date.now()){return saveProgress(previous,selections,{},now);}
