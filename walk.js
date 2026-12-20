// One active scene at a time. Walking is time-free, visiting uses setOut.
let stopWalking=null;
const walkersAt=[
 [[246,704],[402,700]],[[758,224],[868,232]],[[315,201],[279,298]],[],[[139,504]],
 [[495,222]],[[782,498]],[],[]
];
const mistStatus=m=>'音符 '+mistCount(m)+'/3　提燈 '+(2-m.picks.length)+'/2';
function walkPage(s,forest,area=null){
 if(area)return districtPage(s,area);
 const m=s.mist;
 const art=forest?'hollow':['town','town-sunset','town-star'][phase(s.hour)];
 return `<section class="roam ${forest?'inMist':''}" aria-label="${forest?'迴音林':'霧汐鎮'}" style="--land:url('assets/${art}.webp?v=coast1')">
 <div class="walkCamera"><div class="walkLand">
 ${forest?'<canvas class="veil" width="627" height="627" aria-hidden="true"></canvas>':''}
 <div class="walkPins"></div><div class="walkGoal" hidden></div>
 <div class="heroFeet"><i></i></div></div></div>
 <div class="walkBar">
 <div class="walkTitle"><span class="compassRose">✦</span><div><b>${forest?'迴音林':'霧汐鎮'}</b>
 <small>${forest?mistStatus(m):dateLine(s)+'・'+weather(s)}</small></div></div>
 <div class="walkTools">
 <button data-walk="zoom">全圖</button>${forest?'<button data-walk="notes">線索</button>':btn('快選','directory')}
 ${btn(forest?'離開森林':'回藥房',forest?'mistExit':'close','gold')}</div></div>
 <div class="walkStick" aria-hidden="true"><i></i></div>
 <div class="walkHint" role="status"></div>
 ${forest?'':'<button class="atlasSwitch" data-walk="origins" aria-pressed="false">實景靈感</button>'}
 <div class="walkPop" hidden></div></section>`;
}
function mountWalk(s,forest,area=null){
 const root=app.querySelector('.roam'),$=q=>root.querySelector(q);
 const land=$('.walkLand'),pinBox=$('.walkPins'),hero=$('.heroFeet'),art=hero.firstChild;
 const hint=$('.walkHint'),goal=$('.walkGoal'),stick=$('.walkStick'),pop=$('.walkPop');
 const ground=groundFor(forest,area),size=ground.size,m=s.mist;
 const start=area?s.trip.steps?.[area.id]||area.start:forest?m.position:s.streetPos||[408,544];
 let [x,y]=ground.point(ground.nearest(...start));
 const pins=[],keys=new Set(),ctrl=new AbortController(),signal=ctrl.signal;
 let path=[],focus=null,near=null,frame=0,last=0,distance=0,direction=0,zoom=false;
 let scale=1,width,height,offsetX,offsetY,drag=null,axis=[0,0],lastSave=0,dirty=false;
 const put=(el,a,b)=>{el.style.left=a/size*100+'%';el.style.top=b/size*100+'%'};
 function pin(a,b,html,label,data,cls){
  const el=document.createElement('button');
  el.className='walkPin '+cls;el.innerHTML=html;el.setAttribute('aria-label',label);
  el.dataset.walk='go';el.dataset.pin=pins.length;
  pinBox.append(el);put(el,a,b);
  pins.push({el,a,b,label,...data});
 }
 const fog=forest?$('.veil').getContext('2d'):null;
 const seen=new Set(forest?m.seen:[]);
 function clearFog(a,b){
  const brush=fog.createRadialGradient(a/2,b/2,65,a/2,b/2,121);
  brush.addColorStop(0,'#000');brush.addColorStop(.59,'#000e');brush.addColorStop(1,'#0000');
  fog.fillStyle=brush;fog.fillRect(a/2-121,b/2-121,242,242);
 }
 function reveal(){
  const code=Math.round(x/30)+Math.round(y/30)*50;
  if(seen.has(code))return;
  m.seen.push(code);seen.add(code);clearFog(code%50*30,Math.floor(code/50)*30);dirty=true;
  for(const p of pins)if(p.el.hidden&&Math.hypot(p.a-x,p.b-y)<193){p.el.hidden=false;p.el.setAttribute('aria-label',p.label)}
 }
 function pinsInit(){
  if(area){
   districtPins(s,area,pin);
   uncoverSpots(s,area,pins,x,y);
   return;
  }
  if(forest){
   fog.globalCompositeOperation='source-over';
   fog.clearRect(0,0,627,627);
   fog.fillStyle='#102039f2';fog.fillRect(0,0,627,627);
   for(let i=0;i<48;i++){
    const u=i*193%627,v=i*i*71%627;
    const cloud=fog.createRadialGradient(u,v,0,u,v,145);
    cloud.addColorStop(0,i%2?'#4181a13b':'#8771bf26');cloud.addColorStop(1,'#16203900');
    fog.fillStyle=cloud;fog.fillRect(u-145,v-145,290,290);
   }
   fog.fillStyle='#729fbe66';
   for(let i=0;i<370;i++)fog.fillRect(i*173%627,i*i*73%627,i%4===0?1.5:.8,1);
   fog.globalCompositeOperation='destination-out';
   for(const code of seen)clearFog(code%50*30,Math.floor(code/50)*30);
   for(const [i,[a,b,name]] of mistSites.entries()){
    if(i>6&&m.wisp!==i)continue;
    const taken=m.picks.includes(i),known=m.notes[i]||i===3&&m.open;
    const icon=taken?'✓':i<3?'♫':i===3?'☾':i===4?'✧':i<7?'✦':'?';
    pin(a,b,'<span>'+icon+'</span>',name,{i},'relic'+(taken?' taken':known?' known':''));
    const p=pins.at(-1);
    p.el.hidden=!known&&!(m.guide&&i<4)&&!m.seen.some(c=>Math.hypot(c%50*30-a,Math.floor(c/50)*30-b)<193);
    if(p.el.hidden){p.el.setAttribute('aria-label','未發現的地點')}
   }
   reveal();
  }else{
   const locals=new Set();
   pin(528,250,'✧ 迴音林','迴音林',{i:2,gate:true,a:560,b:231},'townSign gate');
   for(const [i,[a,b,u,v]] of townStops.entries()){
    const label=i===3?'月光藥房':places[i],at=projected(s,i);
    const star=i!==3&&fits(s,travel[i]*2+1)&&storiesAt(at,i).length;
    const view=scenicViews[landscapes[i]];
    const caption='<span>'+(star?'✦ ':'')+label+'</span>'+(view?'<span class="realPlace">'+view[0]+'</span>':'');
    pin(u,v,caption,label,{i,a,b,view},'townSign'+(star?' storyHere':'')+(i===3?' myHouse':''));
    if(i===3)continue;
    for(const [idx,k] of present(at,i).entries()){
     if(locals.has(k))continue;
     locals.add(k);
     const [px,py]=walkersAt[i][idx],name=people[k].name;
     pin(px,py,(k===7?'<span class="sprite fisherSprite"></span>':sprite(k))+'<small>'+name+'</small>',name,{i,k},'passer');
    }
   }
  }
 }
 function origins(on){
  if(forest)return;
  const toggle=$('.atlasSwitch');
  root.classList.toggle('origins',on);
  toggle.setAttribute('aria-pressed',String(on));
  toggle.textContent=on?'顯示鎮上地名':'實景靈感';
  $('.walkTitle b').textContent=on?'實景靈感':'霧汐鎮';
  $('.walkTitle small').textContent=on?'點地名走到景點':dateLine(s)+'・'+weather(s);
  for(const p of pins)if(p.view)p.el.setAttribute('aria-label',on?p.view[1]+'・'+p.label:p.label);
 }
 function camera(){
  if(!zoom&&root.classList.contains('origins'))origins(false);
  const small=Math.min(width,height),long=Math.max(width,height);
  const span=zoom?Math.min(width-12,height-124):area?Math.max(942,Math.min(1700,long*1.18)):forest?Math.max(1450,Math.min(2260,long*1.56)):Math.max(920,Math.min(1600,long),small*1.24);
  scale=span/size;
  land.style.width=span+'px';land.style.height=span+'px';
  root.style.setProperty('--person',Math.max(zoom?27:50,Math.min(86,scale*64))+'px');
  root.classList.toggle('far',zoom);
  track();
 }
 function track(){
  const center=(len,val,pad1,pad2)=>len>=scale*size? (len-scale*size)/2:
   Math.max(len-scale*size-pad2,Math.min(pad1,len*.5-val*scale));
  offsetX=center(width,x,0,0);
  offsetY=center(height,y,area&&!zoom?76:0,area&&!zoom?132:0);
  land.style.transform='translate3d('+Math.round(offsetX)+'px,'+Math.round(offsetY)+'px,0)';
  put(hero,x,y);
 }
 function resize(){width=root.clientWidth;height=root.clientHeight;camera()}
 function rememberPos(){
  if(area)(s.trip.steps??={})[area.id]=[Math.round(x),Math.round(y)];
  else if(forest)m.position=[Math.round(x),Math.round(y)];
  else s.streetPos=[Math.round(x),Math.round(y)];
  dirty=true;
 }
 function flush(){
  if(dirty&&game===s){rememberPos();save();dirty=false;lastSave=performance.now()}
 }
 function resetMove(){
  keys.clear();path=[];drag=null;axis=[0,0];goal.hidden=true;focus=null;
  stick.firstChild.style.transform='';stick.classList.remove('held');
 }
 function show(body){
  resetMove();rememberPos();flush();
  near?.el.classList.remove('near');near=null;hint.replaceChildren();
  for(const el of root.children)if(el!==pop)el.inert=true;
  pop.innerHTML='<section role="dialog" aria-modal="true" aria-label="'+(area?area.name:'迴音林')+'">'+body+'</section>';
  pop.hidden=false;
  pop.querySelector('button')?.focus({preventScroll:true});
 }
 function closePop(){
  pop.hidden=true;pop.replaceChildren();
  for(const el of root.children)if(el!==pop)el.inert=false;
  refresh();
 }
 const option=(text,id,cls='')=>'<button data-walk="'+id+'" class="'+cls+'">'+text+'</button>';
 const back=()=>option('繼續走','back');
 function notes(){
  const found=m.notes.map((on,i)=>'<p>'+(i+1)+'　'+(on?mistSites[i][2]+'　♫ '+mistSites[i][4]:['水聲　西北','晶石　東方','船鈴　西南'][i])+'</p>').join('');
  show('<h2>小屋的三個音</h2>'+found+'<p>'+(m.open?'小屋已開啟。每日首採星露 +1。':mistLead(m)+'。')+'</p><small>每日可調查兩處寶物。走過的路和旋律會保留，調查路標、石門和小屋不消耗提燈。</small>'+back());
 }
 let melodyKeys='',activeSite=null;
 function visitSpot(j,choice){
  if(!area)return;
  const [a,b,label]=area.spots[j];
  if(Math.hypot(x-a,y-b)>64)return;
  activeSite=j;rememberPos();
  const page=discover(s,area,j,choice);
  if(!page)return;
  save();
  pinBox.replaceChildren();pins.length=0;pinsInit();
  $('.districtTitle small').textContent=areaCaption(s,area);
  if(noteBook(s,area).seal)$('.compassRose').textContent=localStories[area.id].mark;
  show('<h2>'+label+'</h2>'+page+back());
  ping(noteBook(s,area).seal?84:72,.4,.05);
 }
 function inspect(i){
  const [,,name,story]=mistSites[i];
  activeSite=i;
  const title='<h2>'+name+'</h2>';
  let body='<p>'+story+'</p>';
  if(i===3){
   if(m.open)body='<p>灶上有盞不熄的燈，書頁間留著澄露小時候的手印。</p><small>每日首採星露 +1</small>';
   else if(mistCount(m)!==3)body+='<small>門還沒開。'+mistLead(m)+'。</small>';
   else{
    melodyKeys='';
    body+='<div class="knockTune">○　○　○</div><div>'+['低','中','高'].map((v,j)=>option(v,'tone'+j,'gold')).join('')+'</div>';
   }
  }else if(i===4)body+=option('在地圖上描下線索','guide','gold');
  else if(i===5||i===6)body+=option('穿過紫光','cross','gold');
  else if(m.picks.includes(i))body='<p>這裡今天已經找過了。</p>';
  else if(m.picks.length>=2)body='<p>提燈熄了，明天再來看看吧。</p>';
  else body+='<small>用一格提燈，選一樣帶走'+(i<3&&!m.notes[i]?'，同時記下旋律':'')+'</small><div>'+mistSites[i].slice(5).map((g,j)=>option(mistGifts[g],'pick'+j,'gold')).join('')+'</div>';
  show(title+body+back());
 }
 function take(value){
  const text=mistPick(s,activeSite,value);
  if(!text)return;
  $('.walkTitle small').textContent=mistStatus(m);
  if(value==='cross')[x,y]=m.position;
  ping(81,.46,.05);save();
  pinBox.replaceChildren();pins.length=0;pinsInit();track();
  show('<h2>'+mistSites[activeSite][2]+'</h2><p>'+text+'</p>'+back());
 }
 function describe(p){
  if(area)return districtHint(s,area,p,option);
  if(!p)return '<small>'+(forest?(m.open?'尋找林中的微光':mistLead(m)):matchMedia('(pointer:coarse)').matches?'點地面走路，拖曳搖桿移動':'點地面或按 WASD／方向鍵走路　E 互動')+'</small>';
  if(forest)return option('✦　調查'+p.label,'use','gold');
  if(p.gate){
   const duration=2*travel[2]+Number(m?.day!==s.turn);
   return '<small>穿過螢草林，尋找藤花小屋</small>'+btn('探索 · 含往返 '+duration+'h','enterWoods','gold',!fits(s,duration)||s.trailDay===s.turn);
  }
  if(p.i===3)return btn('進入藥房','close','gold');
  const ok=fits(s,2*travel[p.i]);
  const label=(p.k!=null?'找'+p.label:p.i===8?'搭船去外島':'前往'+p.label);
  const preview=projected(s,p.i),info=fieldSpecials(preview,p.i)||goods(p.i)||venueHints[p.i]||'';
  return '<small>'+info+'</small>'+btn(label+' · '+(ok?'單程 '+travel[p.i]+'h':'時間不足'),p.k!=null?'streetTalk '+(p.i*10+p.k):'visit '+p.i,'gold',!ok);
 }
 function refresh(){
  let match=null,best=forest?66:58;
  for(const p of pins){
   if(p.el.hidden)continue;
   const d=Math.hypot(x-p.a,y-p.b);
   if(d<best){best=d;match=p}
  }
  if(focus&&Math.hypot(x-focus.a,y-focus.b)<54)match=focus;
  if(near!==match||!hint.innerHTML){
   near?.el.classList.remove('near');near=match;near?.el.classList.add('near');
   hint.innerHTML=describe(near);
  }
 }
 function moveTo(a,b,p=null){
  resetMove();focus=p;
  path=ground.route([x,y],[a,b]);
  if(p?.k!=null)while(path.length&&Math.hypot(path.at(-1)[0]-a,path.at(-1)[1]-b)<40)path.pop();
  if(path.length){goal.hidden=false;put(goal,...path.at(-1))}
  if(zoom){zoom=false;$('[data-walk="zoom"]').textContent='全圖';camera()}
  refresh();
 }
 function activate(){
  if(!near||!pop.hidden)return;
  if(area&&near.spot!=null)visitSpot(near.spot);
  else if(forest)inspect(near.i);
  else hint.querySelector('button:not(:disabled)')?.click();
 }
 root.addEventListener('click',e=>{
  const el=e.target.closest('[data-walk]');if(!el)return;
  e.stopPropagation();
  const key=el.dataset.walk;
  if(key==='go'){
   el.blur();
   const p=pins[+el.dataset.pin];
   if(p===near&&!zoom)activate();else moveTo(p.a,p.b,p);
  }else if(key==='use')activate();
  else if(key==='zoom'){zoom=!zoom;el.textContent=zoom?'放大':'全圖';camera()}
  else if(key==='origins')origins(!root.classList.contains('origins'));
  else if(key==='back')closePop();
  else if(area&&key==='actions')show(districtActions(s,area)+back());
  else if(area&&key==='depart')show(districtDeparture(s,area)+back());
  else if(area&&key==='stamps')show(stampBook(s,area)+back());
  else if(area&&key.startsWith('pickSpot-'))visitSpot(activeSite,+key.slice(9));
  else if(key==='notes')notes();
  else if(key==='guide'||key==='cross')take(key);
  else if(key.startsWith('pick'))take(Number(key.at(-1)));
  else if(key.startsWith('tone')){
   const j=Number(key.at(-1));ping([60,64,67][j],.45,.07);melodyKeys+=j;
   $('.knockTune').textContent=[...melodyKeys.padEnd(3,'3')].map(k=>'低中高○'[k]).join('　');
   if(melodyKeys.length===3){
    if(melodyKeys==='021')take(melodyKeys);
    else{melodyKeys='';$('.knockTune').textContent='回音散了，再試一次'}
   }
  }
 });
 $('.walkCamera').addEventListener('click',e=>{
  if(e.target.closest('button'))return;
  const box=land.getBoundingClientRect();
  const a=(e.clientX-box.left)/scale,b=(e.clientY-box.top)/scale;
  if(a<0||b<0||a>size||b>size)return;
  // Buildings have a larger hit area than their signs.
  const dest=area?pins.find(p=>p.k==null&&Math.hypot(a-p.a,b-p.b)<45):forest?null:pins.find(p=>{
   if(p.gate||p.k!=null)return false;
   const [,,,,u,v]=townStops[p.i];
   return Math.hypot(a-u,b-v)<(p.i===8?105:78);
  });
  if(forest&&!m.seen.some(c=>Math.hypot(c%50*30-a,Math.floor(c/50)*30-b)<230)){
   const d=Math.hypot(a-x,b-y);moveTo(x+195*(a-x)/d,y+195*(b-y)/d);return;
  }
  if(dest)moveTo(dest.a,dest.b,dest);else moveTo(a,b);
 });
 function joystick(e){
  const r=stick.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;
  const len=Math.hypot(dx,dy),ratio=Math.min(1,r.width*.32/(len||1));
  stick.firstChild.style.transform='translate('+dx*ratio+'px,'+dy*ratio+'px)';
  axis=len<6?[0,0]:[dx/len,dy/len];
 }
 stick.onpointerdown=e=>{resetMove();drag=e.pointerId;stick.setPointerCapture(drag);stick.classList.add('held');joystick(e)};
 stick.onpointermove=e=>{if(drag===e.pointerId)joystick(e)};
 stick.onlostpointercapture=()=>{drag=null;stick.firstChild.style.transform='';axis=[0,0];stick.classList.remove('held')};
 const directionKeys={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]};
 window.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  const k=e.key.toLowerCase();
  if(!pop.hidden){
   if(k==='escape'){e.stopImmediatePropagation();closePop()}
   return;
  }
  if(Object.hasOwn(directionKeys,k)){
   e.preventDefault();keys.add(k);path=[];focus=null;goal.hidden=true;
   if(document.activeElement?.matches('.roam button'))document.activeElement.blur();
  }else if(k==='e'||(k==='enter'||k===' ')&&!e.target.closest('button')){
   e.preventDefault();if(!e.repeat)activate();
  }
 },{capture:true,signal});
 window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()),{signal});
 window.addEventListener('resize',resize,{signal});
 window.addEventListener('blur',()=>{resetMove();flush()},{signal});
 window.addEventListener('pagehide',flush,{signal});
 function loop(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;
  let dx=axis[0],dy=axis[1];
  for(const k of keys){dx+=directionKeys[k][0];dy+=directionKeys[k][1]}
  let step=dt*200,oldX=x,oldY=y;
  if(path.length){
   while(step>0&&path.length){
    const [a,b]=path[0],d=Math.hypot(a-x,b-y);
    if(d<=step){x=a;y=b;step-=d;path.shift()}
    else{x+=(a-x)*step/d;y+=(b-y)*step/d;break}
   }
   if(!path.length)goal.hidden=true;
  }else if(dx||dy){
   const len=Math.hypot(dx,dy);dx/=len;dy/=len;
   while(step>0){
    const amount=Math.min(step,2),a=x+dx*amount,b=y+dy*amount;
    if(ground.can(a,b)){x=a;y=b}
    else if(ground.can(a,y))x=a;
    else if(ground.can(x,b))y=b;
    step-=amount;
   }
  }
  const d=Math.hypot(x-oldX,y-oldY);
  if(d){
   distance+=d;direction=Math.abs(x-oldX)>Math.abs(y-oldY)?(x<oldX?-1:1):(y<oldY?2:0);
   rememberPos();if(forest)reveal();
   if(area)uncoverSpots(s,area,pins,x,y);
   track();refresh();
  }
  if(dirty&&(!d||now-lastSave>650))flush();
  const pose=d?[0,1,2,1][Math.floor(distance/16)%4]:1;
  art.style.backgroundPosition=(pose*50)+'% '+(Math.abs(direction)*50)+'%';
  art.style.transform='scaleX('+(direction===-1?-1:1)+') translateY('+(pose===1?0:-2)+'px)';
  frame=requestAnimationFrame(loop);
 }
 pinsInit();resize();refresh();rememberPos();flush();
 frame=requestAnimationFrame(loop);
 stopWalking=()=>{ctrl.abort();cancelAnimationFrame(frame);stopWalking=null};
}
