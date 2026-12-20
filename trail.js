// A self-contained route preview. Only committing the walk spends one
// gathering hour. Opening the map, retracing steps and cancelling are free.
const trailIcons=['蜜橙','薄荷','鹽晶','晚香花','琥珀蜜','月光貝','夜露菇','星砂','星露','寶箱','岩石','風鈴','小壯','指南針','竹籃','地圖'];
const trailIcon=i=>'<span aria-hidden="true" class="trailIcon" style="background-position:'+100*(i%4)/3+'% '+100*Math.floor(i/4)/3+'%"></span>';
function trailAllowed(s){
 const t=s?.trip;
 return !!t&&!t.invite&&!s.queue.length&&!s.closing&&s.trailDay!==s.turn&&fits(s,1)&&
  (!t.cave||ebb(s))&&!!fieldYields(s,t.place).length;
}
const trailAdjacent=(a,b)=>Math.abs(a%5-b%5)+Math.abs(Math.floor(a/5)-Math.floor(b/5))===1;
function trailPlan(s){
 const {place,cave}=s.trip;
 const native=fieldYields(s,place);
 let seed=371*(s.turn+1)+59*place+(cave?7:0);
 const pick=max=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%max};
 const basket=[...native,...native,...native,8,8,11];
 while(basket.length<18)basket.push(-1);
 for(let i=basket.length-1;i>0;--i){
  const j=pick(i+1);[basket[i],basket[j]]=[basket[j],basket[i]];
 }
 // Two unobstructed outer paths always lead from the compass to the chest.
 const middle=[6,7,8,11,12,13],stones=[middle.splice(pick(6),1)[0],middle[pick(5)]];
 const start=[0,4,15,19][pick(4)],end=19-start;
 const cells=Array.from({length:20},(_,i)=>i===start?13:i===end?9:stones.includes(i)?10:basket.pop());
 // If the bell or some dew would be hidden by rocks, swap it onto a free cell.
 for(const icon of basket.filter(i=>i===11||i===8)){
  const index=cells.findIndex(i=>i<0);if(index>=0)cells[index]=icon;
 }
 const target=recipes[order(s)][4];
 return {cells,start,prize:target[pick(target.length)]};
}
function trailWalk(plan,steps){
 const path=[plan.start],extra=Array(8).fill(0);
 let dew=0,left=7;
 for(const i of steps){
  const tile=plan.cells[i];
  if(!left||!Number.isInteger(i)||tile==null||tile===10||!trailAdjacent(path.at(-1),i)||path.includes(i))return null;
  left--;path.push(i);
  if(tile===11)left+=2;
  if(tile===8)dew++;
  if(tile===9)extra[plan.prize]+=2;
  if(tile>=0&&tile<=7)extra[tile]++;
 }
 return {path,left,extra,dew};
}
function trailFinish(s,steps){
 if(!trailAllowed(s)||!steps.length)return;
 const walk=trailWalk(trailPlan(s),steps);
 if(!walk)return;
 const notes=action(s,'gather');
 if(!notes)return;
 s.trailDay=s.turn;
 s.dew+=walk.dew;
 const bonus=[];
 walk.extra.forEach((n,i)=>{if(n){s.bag[i]+=n;bonus.push(ingredients[i][0]+' × '+n)}});
 if(walk.dew)bonus.push('星露 +'+walk.dew);
 return s.trip.receipt=notes+(bonus.length?'・'+bonus.join('・'):'');
}
let trailDraft=null;
function trailPage(s){
 const {plan,steps}=trailDraft,{path,left,extra,dew}=trailWalk(plan,steps);
 const here=path.at(-1);
 const cells=plan.cells.map((id,i)=>{
  const index=path.indexOf(i),past=index!==-1;
  const ok=past||!!left&&id!==10&&trailAdjacent(here,i);
  const tile=i===here?12:past?-1:id;
  const cls=(i===here?'here':past?'past':ok?'open':'')+(id===10?' stone':'');
  const name=id===9?ingredients[plan.prize][0]+'兩份':id===11?'風鈴，加兩步':trailIcons[id]||'小徑';
  return '<button data-cmd="walkTo '+i+'" class="'+cls+'" aria-label="'+(past?'退回第'+index+'步':name)+'" '+(!ok||i===here?'disabled':'')+'>'+(tile>=0?trailIcon(tile):'<i></i>')+'</button>';
 }).join('');
 const dots=path.map(i=>((i%5)*20+10)+','+(Math.floor(i/5)*20+10)).join(' ');
 const loot=extra.map((n,i)=>n?trailIcon(i)+'×'+n:'').join('')+(dew?trailIcon(8)+'×'+dew:'');
 return '<div class="trailGame"><div class="trailTop"><b>剩 '+left+' 步</b><span>'+trailIcon(11)+'＋2 步</span><span>'+trailIcon(9)+' '+ingredients[plan.prize][0]+' ×2</span></div>'+
  '<div class="trailBoard season'+seasonOf(s)+'"><svg viewBox="0 0 100 80" aria-hidden="true"><polyline points="'+dots+'"/></svg>'+cells+'</div>'+
  '<div class="trailLoot" aria-live="polite">'+(loot?'加採 '+loot:steps.length?'沿著亮格找材料':'點亮格移動小壯，點走過的格子退回')+'</div>'+
  '<div class="trailFoot">'+btn('重走','walkReset','',!steps.length)+btn(trailIcon(14)+'採集帶回 ・ 1h','walkEnd','green',!steps.length)+'</div>'+
  '<small>每天一次，原地材料與限定採集照常帶回。</small></div>';
}
function trailCommand(s,key,arg,prev){
 if(key==='trail'){
  if(trailAllowed(s)){trailDraft={owner:s.trip,plan:trailPlan(s),steps:[]};panel='trail'}
  return true;
 }
 if(!['walkTo','walkReset','walkEnd'].includes(key))return false;
 if(prev!=='trail'||!trailAllowed(s)||trailDraft?.owner!==s.trip)return true;
 panel='trail';
 const {steps,plan}=trailDraft;
 if(key==='walkEnd'){
  const notes=trailFinish(s,steps);
  if(notes){message=notes;panel=notes.startsWith('✦')?'result':'';trailDraft=null;ping(83,.52,.05)}
 }else if(key==='walkReset')steps.length=0;
 else{
  const i=Number(arg),back=steps.indexOf(i);
  if(i===plan.start)steps.length=0;
  else if(back>=0)steps.length=back+1;
  else if(trailWalk(plan,[...steps,i])){steps.push(i);ping(plan.cells[i]===11?90:74+steps.length,.21,.04)}
 }
 return true;
}
// The paper boat is optional. Save each move together with the current line.
function atBoat(s){
 return s.trip?.scripted&&s.queue.length>1&&pictureFor(s.queue[0])==='salt03';
}
function paperPuzzle(s){
 const {pieces,pick}=s.trip.puzzle;
 const tiles=pieces.map((id,i)=>'<button aria-label="紙片 '+(i+1)+'，應放第 '+(id+1)+' 格" aria-pressed="'+(pick===i)+'" data-cmd="swapScrap '+i+'" style="background-position:'+id%3*50+'% '+Math.floor(id/3)*100+'%"></button>').join('');
 return '<div class="storyShade"><section class="paperPuzzle" role="dialog" aria-label="拼起鹽漬的訂單">'+
  '<div class="paperPieces">'+tiles+'</div><div class="paperControls"><span>點兩張紙交換位置，讓水痕連起來。</span>'+btn('讓菲菲來','next')+'</div></section></div>';
}
function boatCommand(s,key,arg){
 if(!s||!['boat','swapScrap','next'].includes(key)||!atBoat(s))return false;
 if(key==='next'){delete s.trip.puzzle;return false}
 if(key==='boat'){s.trip.puzzle={pieces:[4,2,1,3,0,5],pick:null};return true}
 const puzzle=s.trip.puzzle,i=Number(arg);
 if(!puzzle||!Number.isInteger(i)||i<0||i>=6)return true;
 const {pieces,pick}=puzzle;
 if(pick===null){puzzle.pick=i;return true}
 [pieces[pick],pieces[i]]=[pieces[i],pieces[pick]];
 puzzle.pick=null;
 if(pieces.every((id,j)=>id===j)){
  delete s.trip.puzzle;
  s.queue.shift();
  s.piecedBoat=true;
  ping(83,.52,.055,.08);ping(88,.68,.04,.22);
 }
 return true;
}
