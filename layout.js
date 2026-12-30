// Shared conceptual ground geometry. Ten drawing units represent one foot;
// this is an illustration, not an engineered seating/egress plan.
export function furnitureLayout(s) {
 const round=s.tableType==='round', width=s.tent==='20x40'?400:s.tent==='20x30'?300:s.tent==='none'?(s.tables>12||s.chairs>80?600:400):200;
 const depth=s.tent==='none'?(s.tables>12||s.chairs>80?400:260):200;
 const footprint={x0:-92,y0:46,x1:-92+width,y1:46+depth};
 const margin=10,cellWidth=round?90:70,cellDepth=round?90:80;
 const maxCols=Math.floor((width-2*margin)/cellWidth),maxRows=Math.floor((depth-2*margin)/cellDepth);
 const tableCount=Math.min(s.tables,maxCols*maxRows),tables=[],chairs=[];
 const cols=tableCount?Math.min(maxCols,Math.max(Math.ceil(tableCount/maxRows),Math.ceil(Math.sqrt(tableCount*(width-2*margin)/(depth-2*margin)*cellDepth/cellWidth)))):0;
 const rows=cols?Math.ceil(tableCount/cols):0,cx=(footprint.x0+footprint.x1)/2,cy=(footprint.y0+footprint.y1)/2;
 for(let i=0;i<tableCount;i++){
  const x=cx+((i%cols)-(cols-1)/2)*cellWidth,y=cy+(Math.floor(i/cols)-(rows-1)/2)*cellDepth;
  tables.push({x,y,halfWidth:round?25:30,halfDepth:round?25:12.5});
  for(let j=0;j<(round?8:6)&&chairs.length<s.chairs;j++){
   if(round){const angle=j*Math.PI/4;chairs.push({x:x+Math.cos(angle)*35,y:y+Math.sin(angle)*35,rotation:(angle+Math.PI/2)*180/Math.PI,halfWidth:10,halfDepth:10});}
   else chairs.push({x:x+[-20,0,20][j%3],y:y+(j<3?-26:26),rotation:j<3?0:180,halfWidth:8,halfDepth:8});
  }
 }
 // Additional chairs use only genuinely unoccupied interior positions. Never
 // spill overflow outside the tent or shrink furniture to disguise overfilling.
 for(let y=footprint.y0+margin+10;y<=footprint.y1-margin-10&&chairs.length<s.chairs;y+=22){
  for(let x=footprint.x0+margin+10;x<=footprint.x1-margin-10&&chairs.length<s.chairs;x+=22){
   const collides=tables.some(t=>Math.abs(t.x-x)<cellWidth/2+10&&Math.abs(t.y-y)<cellDepth/2+10)||chairs.some(c=>Math.abs(c.x-x)<20&&Math.abs(c.y-y)<20);
   if(!collides)chairs.push({x,y,rotation:0,halfWidth:8,halfDepth:8});
  }
 }
 return {footprint,tables,chairs,hiddenTables:s.tables-tables.length,hiddenChairs:s.chairs-chairs.length};
}
export function layoutNotice(layout) {
 const items=[];if(layout.hiddenTables)items.push(`${layout.hiddenTables} ${layout.hiddenTables===1?'table':'tables'}`);if(layout.hiddenChairs)items.push(`${layout.hiddenChairs} ${layout.hiddenChairs===1?'chair':'chairs'}`);
 return items.length?`${items.join(' and ')} not shown: these selections need a custom layout. They remain in your equipment estimate. Request a custom quote for the full setup.`:'';
}
