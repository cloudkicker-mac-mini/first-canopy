import {normalize} from './model.js';
export const STORAGE_KEY='first-canopy-plans-v1';
// Only normalized rental choices and a timestamp may cross the storage boundary.
export function readPlans(raw){try{const a=JSON.parse(raw);if(!Array.isArray(a))return [];return a.filter(p=>p&&typeof p==='object'&&p.selections&&typeof p.selections==='object').slice(0,5).map(p=>({selections:normalize(p.selections),savedAt:Number.isFinite(p.savedAt)?p.savedAt:0}));}catch{return [];}}
export function addPlan(previous,selections,now=Date.now()){return [{selections:normalize(selections),savedAt:now},...readPlans(JSON.stringify(previous))].slice(0,5);}
