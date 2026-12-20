// Each furnishing is bought once. Storing it keeps both its level and harvest clock.
const decorStock=[
 {name:'毛毯紙箱',price:0,x:23,y:73,w:.9},
 {name:'蝴蝶結貓窩',price:80,x:78,y:75,w:1.03},
 {name:'薄荷小盆',price:0,x:29,y:50,w:.78,crop:1},
 {name:'彎月絨椅',price:110,x:27,y:59,w:1.17},
 {name:'星子立燈',price:70,x:73,y:51,w:1.17},
 {name:'午後茶桌',price:95,x:20,y:72,w:1.12},
 {name:'蜜橙小樹',price:160,x:85,y:55,w:1.24,crop:0},
 {name:'晚香花溫室',price:260,x:19,y:74,w:1.33,crop:3},
 {name:'常春藤書櫃',price:190,x:25,y:53,w:1.38}
];
const decorStyles=['原木','海風','玫瑰','星夜'];
const decorStudio={owner:null,i:0,x:0,y:0,scroll:0,feedback:''};
const decorEditing=s=>!!s&&decorStudio.owner===s;
const decorItem=(s,i)=>s.decor?.things?.[i];
const decorVisible=item=>item&&item.x!=null;
const decorMature=(s,i)=>decorStock[i].crop!=null&&decorVisible(decorItem(s,i))&&s.turn>=decorItem(s,i).last+2;
function decorNest(s){
 for(const i of [1,0]){
  const item=decorItem(s,i);
  if(decorVisible(item))return {type:i?'bed':'box',x:item.x,y:item.y};
 }
 return null;
}
function decorIcon(i){
 return '<span class="furnishArt" aria-hidden="true" style="background-position:'+(i%3*50)+'% '+(Math.floor(i/3)*50)+'%"></span>';
}
function decorPick(s,i){
 const item=decorItem(s,i);
 // Portrait crops out both side walls. Keep new pieces away from the
 // cauldron and the existing shopkeepers in the middle of the backdrop.
 const compact=matchMedia('(max-aspect-ratio: 5/4)').matches;
 const suggestions=[[15,72],[84,73],[12,48],[15,59],[86,51],[44,74],[87,53],[14,54],[12,51]];
 const point=decorVisible(item)?item:compact?{x:suggestions[i][0],y:suggestions[i][1]}:decorStock[i];
 Object.assign(decorStudio,{i,x:point.x,y:point.y,feedback:'',stored:false});
}
function decorPlace(s,x,y){
 const data=s.decor.things,i=decorStudio.i;
 data[i]={...(data[i]||{last:s.turn}),x,y};
}
function decorCommand(s,key,arg){
 if(key!=='decor'&&!key.startsWith('dc'))return false;
 if(!s||s.trip||s.queue.length||s.closing||s.turn>=yearDays)return true;
 const studio=decorStudio;
 if(key==='decor'){
  Object.assign(studio,{owner:s,scroll:0});
  decorPick(s,0);
  return true;
 }
 if(!decorEditing(s))return true;
 studio.scroll=document.querySelector('.furnishRail')?.scrollLeft||0;
 studio.feedback='';
 const {i,x,y}=studio,desc=decorStock[i],item=decorItem(s,i);
 function spend(cost){
  if(s.cash<cost){studio.feedback='星幣不夠';return false}
  s.cash-=cost;s.spent+=cost;s.today.spent+=cost;
  return true;
 }
 switch(key){
  case 'dcDone':
   studio.owner=null;
   break;
  case 'dcPick':
   if(Number.isInteger(+arg)&&decorStock[+arg])decorPick(s,+arg);
   break;
  case 'dcMove':{
   const [xx,yy]=String(arg).split(',').map(Number);
   if(!Number.isFinite(xx)||!Number.isFinite(yy))break;
   studio.stored=false;
   studio.x=Math.max(9,Math.min(91,Math.round(xx)));
   studio.y=Math.max(37,Math.min(76,Math.round(yy)));
   if(decorVisible(item))decorPlace(s,studio.x,studio.y);
   break;
  }
  case 'dcPlace':
   if(decorVisible(item)||!spend(item?0:desc.price))break;
   s.decor??={things:{},style:0};
   decorPlace(s,x,y);
   break;
  case 'dcStore':
   if(decorVisible(item)){
    item.x=null;item.y=null;
    studio.stored=true;
    studio.feedback='已收進櫃子';
   }
   break;
  case 'dcStyle':
   s.decor??={things:{},style:0};
   s.decor.style=(s.decor.style+1)%decorStyles.length;
   break;
  case 'dcGather':
   if(decorMature(s,i)){
    const qty=item.up?2:1;
    s.bag[desc.crop]+=qty;item.last=s.turn;
    studio.feedback=ingredients[desc.crop][0]+' ＋'+qty;
   }
   break;
  case 'dcUpgrade':
   if(desc.crop!=null&&decorVisible(item)&&!item.up&&spend(140)){
    item.up=true;
    studio.feedback='升級完成，每次採 2 份';
   }
   break;
 }
 return true;
}
function decorLayer(s){
 const editing=decorEditing(s),studio=decorStudio;
 const theme=s.decor?.style||0;
 const parts=decorStock.map((desc,i)=>{
  const item=decorItem(s,i),chosen=editing&&studio.i===i;
  const placed=decorVisible(item);
  if(!placed&&(!chosen||studio.stored))return '';
  const pos=placed?item:studio;
  const classes='furnishObject prop'+i+(chosen?' focused':'')+(!placed?' preview':'');
  const attrs=' class="'+classes+'" style="left:'+pos.x+'%;top:'+pos.y+'%;--prop-scale:'+desc.w+';z-index:'+(chosen?100:pos.y)+'"';
  const graphic=decorIcon(i)+(decorMature(s,i)?'<span class="furnishReady">可採收</span>':'');
  return editing?'<button data-prop="'+i+'" data-cmd="dcPick '+i+'" aria-label="移動'+desc.name+'"'+attrs+'>'+graphic+'</button>':
   '<div'+attrs+'>'+graphic+'</div>';
 }).join('');
 const look=theme?'<div class="furnishTrim look'+theme+'" aria-hidden="true"></div>':'';
 const floor='<div class="furnishFloor'+(phase(s.hour)===2?' byMoon':'')+'">'+parts+'</div>';
 if(!editing)return look+floor;
 const {i}=studio,desc=decorStock[i],item=decorItem(s,i),placed=decorVisible(item);
 const picker=decorStock.map((obj,j)=>{
  const piece=decorItem(s,j),owned=!!piece;
  const label=decorMature(s,j)?'可採收':decorVisible(piece)?'已擺放':owned?'已收好':obj.price?obj.price+' 幣':'免費';
  return '<button data-cmd="dcPick '+j+'" aria-label="'+obj.name+'，'+label+'" aria-pressed="'+(i===j)+'">'+decorIcon(j)+'<small>'+label+'</small></button>';
 }).join('');
 const ripe=decorMature(s,i);
 let note=placed?'拖曳或點地面移動':'點地面預覽位置';
 let controls='';
 if(!placed){
  const cost=item?0:desc.price;
  controls=btn(cost?'購買並擺放 · '+cost+' 幣':'擺放','dcPlace','gold',s.cash<cost);
 }else{
  if(desc.crop!=null){
   const days=item.last+2-s.turn;
   note=ripe?'可採 '+(item.up?2:1)+' 份':days+' 天後可採 '+(item.up?2:1)+' 份';
   if(ripe)controls+=btn('採收','dcGather','gold');
   else if(!item.up)controls+=btn('升級 ×2 · 140 幣','dcUpgrade','',s.cash<140);
  }
  controls+=btn('收起','dcStore');
 }
 requestAnimationFrame(()=>{
  const rail=document.querySelector('.furnishRail');
  if(!rail)return;
  rail.scrollLeft=studio.scroll;
  const active=rail.querySelector('[aria-pressed=true]');
  const r=active.getBoundingClientRect(),b=rail.getBoundingClientRect();
  if(r.left<b.left||r.right>b.right)rail.scrollLeft+=r.left-b.left-b.width/2+r.width/2;
 });
 return '<section class="furnishEditor" aria-label="佈置藥房">'+look+floor+
 '<div class="furnishTop"><span class="furnishFunds">🪙 '+money(s.cash)+' 幣</span>'+
 btn('店景 · '+decorStyles[theme]+' ›','dcStyle')+btn('完成','dcDone','gold')+'</div>'+
 '<div class="furnishShelf"><div class="furnishInfo"><div class="grow"><strong>'+desc.name+'</strong>'+
 '<small aria-live="polite">'+(studio.feedback||note)+'</small></div>'+controls+'</div>'+
 '<div class="furnishRail">'+picker+'</div></div></section>';
}
// Pointer capture keeps a drag active when the finger leaves the sprite.
(()=>{
 let drag=null;
 const point=e=>[(e.clientX-drag.rect.left)*100/drag.rect.width+drag.dx,(e.clientY-drag.rect.top)*100/drag.rect.height+drag.dy];
 document.addEventListener('pointerdown',e=>{
  const floor=e.target.closest('.furnishEditor .furnishFloor');
  if(!floor||!e.isPrimary||e.button!==0)return;
  const prop=e.target.closest('[data-prop]'),rect=floor.getBoundingClientRect();
  const i=prop?Number(prop.dataset.prop):decorStudio.i;
  const item=decorItem(game,i),pos=decorVisible(item)?item:decorStudio;
  drag={id:e.pointerId,rect,i,prop,dx:0,dy:0};
  if(prop){
   const [x,y]=point(e);
   drag.dx=pos.x-x;drag.dy=pos.y-y;
  }
  floor.setPointerCapture(e.pointerId);
 });
 document.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId||!drag.prop)return;
  const [x,y]=point(e);
  drag.prop.style.left=Math.max(9,Math.min(91,x))+'%';
  drag.prop.style.top=Math.max(37,Math.min(76,y))+'%';
 });
 document.addEventListener('pointerup',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const [x,y]=point(e),i=drag.i;
  drag=null;
  if(!decorEditing(game))return;
  if(i!==decorStudio.i)decorPick(game,i);
  command('dcMove '+x+','+y);
 });
 document.addEventListener('pointercancel',e=>{
  if(drag?.id===e.pointerId){drag=null;if(decorEditing(game))render()}
 });
 document.addEventListener('keydown',e=>{
  if(!decorEditing(game))return;
  if(e.key==='Escape'){command('dcDone');return}
  const delta={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]}[e.key];
  if(!delta)return;
  e.preventDefault();
  command('dcMove '+(decorStudio.x+delta[0])+','+(decorStudio.y+delta[1]));
 });
})();
