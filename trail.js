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
