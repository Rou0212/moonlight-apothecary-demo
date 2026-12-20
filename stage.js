// Visual rule for new screens: moving through town uses sprites, a conversation
// or story uses painted art. Only the shop itself respects the shop switch.
const readingPanels=new Set(['knock','pair','secret','reread','fisher','letters']);
function stageFor(s,page,partner){
 if(page==='map'||page==='directory')return 'world';
 if(s&&(partner||s.queue.length||s.closing||s.turn>=yearDays||readingPanels.has(page)))return 'story';
 return s?.trip?'world':'shop';
}
const townImage=s=>'assets/'+['town','town-sunset','town-star'][phase(s.hour)]+'.webp?v=coast1';
const festivalPaint={4:'sprout',7:'mastlights',10:'buns',12:'november'};
function paintedPlace(s){
 const late=phase(s.hour)===2;
 const harbor=late?'november':phase(s.hour)===1?'mastlights':'sprout';
 return [harbor,late?'star':weather(s)==='霧'?'signal':'lens','mintwind','address',
  'buns','galaxy','recipe','fleet','ship'][s.trip?.place]||'november';
}
const paintedView=(s,id=paintedPlace(s))=>
 '<span aria-hidden="true" class="paintedView" style="background-image:url('+cgUrl(id)+')"></span>';
const lessMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reuse the exact WebP displayed on the street. Only prepare the current time
// of day. A rejected request must never poison the cache for a later retry.
const stageImages=new Map();
function prepareArt(url,priority='low'){
 let item=stageImages.get(url);
 if(item){
  if(priority==='high')item.image.fetchPriority='high';
  return item;
 }
 const image=new Image();
 item={image,ready:false};
 stageImages.set(url,item);
 if(stageImages.size>10)stageImages.delete(stageImages.keys().next().value);
 image.decoding='async';image.fetchPriority=priority;
 item.loaded=new Promise(resolve=>{
  const done=ok=>{
   image.onload=image.onerror=null;
   item.ready=ok;
   if(!ok&&stageImages.get(url)===item)stageImages.delete(url);
   resolve(ok);
  };
  image.onerror=()=>done(false);
  image.onload=async()=>{
   try{if(image.decode)await image.decode()}catch{ /* some WebKit versions reject a decoded hit */ }
   done(image.naturalWidth>0);
  };
  image.src=url;
 });
 return item;
}
function townKit(s,priority='low'){
 const files=[townImage(s),'assets/walk.webp','assets/cast.webp?v=look2'];
 if(present(projected(s,0),0).includes(fisher))files.push('assets/zhan-pixel.webp');
 return files.map(url=>prepareArt(url,priority));
}
function warmConversation(s,k){
 prepareArt(cgUrl(paintedPlace(s)));
 if(k===fisher)prepareArt('assets/zhan.webp');
}
function warmStage(s,mode){
 if(!s||s.turn>=yearDays||s.closing)return;
 if(mode==='shop'&&!s.trip)townKit(s);
 if(mode==='world'){
  prepareArt('assets/faces.webp?v=look2');
  if(s.trip)warmConversation(s,present(s,s.trip.place).includes(fisher)?fisher:null);
 }
}

// Preserve the actual moving actor, including the current step and the camera
// position. No game command, sale, or conversation waits for an animation.
function holdSpeaker(k){
 const target=app.querySelector('[data-actor="'+k+'"]');
 const old=target?.closest('.roam,.outing');
 if(!old)return null;
 const actor=target.getBoundingClientRect(),bounds=old.getBoundingClientRect();
 old.style.transformOrigin=(actor.left+actor.width/2-bounds.left)+'px '+(actor.top+actor.height*.6-bounds.top)+'px';
 old.setAttribute('inert','');old.setAttribute('aria-hidden','true');
 old.classList.add('focusHold');
 target.classList.add('responding');
 return old;
}
function drawStage(html,s,mode,reason){
 const main=document.querySelector('main');
 main.classList.toggle('pixel',mode==='shop'&&pixel);
 const previous=main.dataset?.stage;
 const motion=!lessMotion();
 const greeting=motion&&mode==='story'&&chat&&['talk','streetTalk'].includes(reason);
 const old=greeting?holdSpeaker(chat.id):null;
 if(main.dataset)main.dataset.stage=mode;
 if(old){
  app.insertAdjacentHTML('beforeend',html);
  old.addEventListener('animationend',e=>{
   if(e.target===old&&e.animationName==='approach')old.remove();
  });
  setTimeout(()=>old.remove(),620);
 }else app.innerHTML=html;
 const surface=app.lastElementChild;
 if(!surface)return;
 if(motion&&mode==='story'&&(previous!=='story'||['attend','guest','beginStory','pair','secret','knock'].includes(reason))){
  surface.classList.add(old?'fromSpeaker':'fromStory');
 }
 if(panel==='map')mountWalk(s,reason==='map'||reason==='resume');
 warmStage(s,mode);
}

// A small coastline needs no image request, even on a first visit.
const mistShore=`<svg class="mistShore" viewBox="0 0 760 210" fill="currentColor" aria-hidden="true">
 <path opacity=".44" d="M0 142L75 118 100 124 125 111 197 142 233 135 271 142 326 137 381 148 494 135 544 111 605 123 711 84 760 92V170H0Z"/>
 <path d="M0 131L47 126 83 140 112 136 156 154 204 157 240 166H0ZM494 166L517 152 556 143 590 138 640 141 686 121 731 116 760 108V166Z"/>
 <path d="M569 149L579 61H599L609 149ZM573 64V59H605V64ZM575 42L589 31 603 42ZM588 32V24H590V32ZM527 155V132L541 123 555 132V155Z"/>
 <path d="M577 58V45H601V58Z" fill="#ffeab6"/><path d="M580 45H582V58H580ZM596 45H598V58H596Z"/>
 <path d="M578 46L287 20V68L578 57Z" fill="#ffefb2" opacity=".29"/>
 <path d="M285 147L310 113V147ZM315 147V123L328 147ZM281 151H333L326 158H290Z"/>
 <g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" opacity=".85">
  <path d="M25 173H282M272 178H320M353 165H472M494 174H676M643 183H743M571 184H607M139 186H222M367 194H418M507 190H535"/>
  <path d="M381 91Q389 91 391 97Q393 90 402 88M409 72Q416 74 417 78Q423 72 429 73"/>
 </g>
</svg>`;
// The image node that decoded off-screen is the node placed on the map.
// Always show a lit, usable surface on slow or failed connections.
function partMist(root,s,arrival){
 const kit=townKit(s,'high'),land=root.querySelector('.walkLand');
 const paper=kit[0].image;
 const still=lessMotion(),ready=kit.every(asset=>asset.ready);
 const showPaper=()=>{
  paper.className='townPaper';paper.alt='';paper.draggable=false;
  land.prepend(paper);root.classList.add('townPainted');
 };
 if(ready&&(!arrival||still)){showPaper();return ()=>{}}
 const veil=document.createElement('div');
 veil.className='townMist sky'+phase(s.hour)+(arrival?'':' brief');
 veil.innerHTML=mistShore+'<div class="fogBank west"></div><div class="fogBank east"></div>'+
  '<div class="mistCenter"><div class="northStar" aria-hidden="true"><i>✦</i></div>'+
  '<strong>霧汐鎮</strong><div role="status" class="mistStatus">正在展開地圖…</div>'+
  '<div class="mistActions">'+btn('地點快選','directory')+btn('回藥房','close')+'</div></div>';
 root.setAttribute('inert','');root.setAttribute('aria-busy','true');
 root.after(veil);
 let stopped=false,late,remove;
 const prompt=setTimeout(()=>veil.classList.add('takingTime'),800);
 function cancel(){
  stopped=true;clearTimeout(prompt);clearTimeout(late);clearTimeout(remove);veil.remove();
 }
 function reveal(ok){
  if(stopped||!root.isConnected)return;
  clearTimeout(late);clearTimeout(prompt);
  if(!ok){
   veil.classList.add('takingTime','failed');
   veil.querySelector('.mistStatus').textContent='地圖暫時沒載入，仍可用快選前往各地。';
   veil.querySelector('.mistActions').insertAdjacentHTML('afterbegin',btn('再試一次','map'));
   return;
  }
  showPaper();
  root.removeAttribute('inert');root.removeAttribute('aria-busy');
  if(still){veil.remove();return}
  // While the clouds are moving all map controls already work.
  veil.setAttribute('inert','');veil.setAttribute('aria-hidden','true');
  veil.classList.add('clearing');
  remove=setTimeout(()=>veil.remove(),arrival?650:280);
 }
 if(ready)reveal(true);
 else{
  // Let a slow success still replace the fog, but never trap the player.
  late=setTimeout(()=>{
   if(stopped)return;
   veil.querySelector('.mistStatus').textContent='還在等地圖，妳可以先用地點快選。';
  },4800);
  Promise.all(kit.map(a=>a.loaded)).then(values=>reveal(values.every(Boolean)));
 }
 return cancel;
}
