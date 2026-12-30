import test from 'node:test';
import assert from 'node:assert/strict';
import {furnitureLayout,layoutNotice} from '../layout.js';
import {DEFAULT,PRESETS,warnings,estimate} from '../model.js';
function contained(layout){
 const f=layout.footprint;
 for(const item of [...layout.tables,...layout.chairs]){
  assert(item.x-item.halfWidth>=f.x0+9.999);
  assert(item.x+item.halfWidth<=f.x1-9.999);
  assert(item.y-item.halfDepth>=f.y0+9.999);
  assert(item.y+item.halfDepth<=f.y1-9.999);
 }
}
test('reported 56 guests / 10 banquet tables all fit inside the 20x40 footprint',()=>{
 const l=furnitureLayout({...DEFAULT,tent:'20x40',guests:56,chairs:56,tables:10});
 assert.equal(l.tables.length,10);assert.equal(l.chairs.length,56);assert.equal(layoutNotice(l),'');contained(l);
});
test('every preset and tent-first suggested dining setup fits without omitted furniture',()=>{
 for(const s of [...PRESETS,...[['20x20',24],['20x30',40],['20x40',56]].map(([tent,n])=>({...DEFAULT,tent,guests:n,chairs:n,tables:Math.ceil(n/6)}))]){
  const l=furnitureLayout(s);assert.equal(l.hiddenTables,0);assert.equal(l.hiddenChairs,0);contained(l);
 }
});
test('all supported table counts and chair extremes respect footprint boundaries',()=>{
 for(const tent of ['none','20x20','20x30','20x40'])for(const tableType of ['banquet','round'])for(let tables=0;tables<=24;tables++)for(const chairs of [0,1,24,40,56,80,160]){
  const l=furnitureLayout({...DEFAULT,tent,tableType,tables,chairs});contained(l);assert.equal(l.tables.length+l.hiddenTables,tables);assert.equal(l.chairs.length+l.hiddenChairs,chairs);
 }
});
test('overfilled plan retains charged selections and explicitly accounts for unshown furniture',()=>{
 const s={...DEFAULT,tables:24,chairs:160},l=furnitureLayout(s),before=estimate(s).total;
 assert(l.hiddenTables>0);assert(l.hiddenChairs>0);assert.match(layoutNotice(l),/not shown/);assert(warnings(s).some(w=>w.includes('custom layout')));
 assert.equal(s.tables,24);assert.equal(s.chairs,160);assert.equal(estimate(s).total,before);
});
test('standalone chairs fit only in unoccupied interior positions',()=>{
 const l=furnitureLayout({...DEFAULT,tables:0,chairs:40});assert.equal(l.hiddenChairs,0);contained(l);
 for(let i=0;i<l.chairs.length;i++)for(let j=i+1;j<l.chairs.length;j++){const a=l.chairs[i],b=l.chairs[j];assert(Math.abs(a.x-b.x)>=20||Math.abs(a.y-b.y)>=20);}
});
