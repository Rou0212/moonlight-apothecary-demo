// One active scene at a time. Walking is time-free, visiting uses setOut.
let stopWalking=null;
const walkersAt=[
 [[246,704],[402,700]],[[758,224],[868,232]],[[315,201],[279,298]],[],[[139,504]],
 [[495,222]],[[782,498]],[],[]
];
function walkPage(s){
 return `<section class="roam" aria-label="霧汐鎮" style="--land:url('${townImage(s)}')">
 <div class="walkCamera"><div class="walkLand">
 <div class="walkPins"></div><div class="walkGoal" hidden></div>
 <div class="heroFeet"><i></i></div></div></div>
 <div class="walkBar">
 <div class="walkTitle"><div><b>霧汐鎮</b>
 <small>${dateLine(s)+'・'+weather(s)}</small></div></div>
 <div class="walkTools">
 <button class="uiButton standard" data-walk="zoom">全圖</button>${btn('快選','directory')}
 ${btn('回藥房','close','primary')}</div></div>
 <div class="walkStick" aria-hidden="true"><i></i></div>
 <div class="walkHint" role="status"></div>
 <button class="atlasSwitch uiButton standard" data-walk="origins" aria-pressed="false">實景靈感</button>
 </section>`;
}
function mountWalk(s,arrival=true){
 const root=app.querySelector('.roam'),$=q=>root.querySelector(q);
 const land=$('.walkLand'),pinBox=$('.walkPins'),hero=$('.heroFeet'),art=hero.firstChild;
 const hint=$('.walkHint'),goal=$('.walkGoal'),stick=$('.walkStick');
 const ground=groundFor(),size=ground.size;
 const start=s.streetPos||[408,544];
 let [x,y]=ground.point(ground.nearest(...start));
 const pins=[],keys=new Set(),ctrl=new AbortController(),signal=ctrl.signal;
 let path=[],focus=null,near=null,frame=0,last=0,distance=0,direction=0,zoom=false;
 let scale=1,width,height,offsetX,offsetY,drag=null,axis=[0,0],lastSave=0,dirty=false;
 const put=(el,a,b)=>{el.style.left=a/size*100+'%';el.style.top=b/size*100+'%'};
 function pin(a,b,html,label,data,cls){
  const el=document.createElement('button');
  el.className='walkPin '+cls;el.innerHTML=html;el.setAttribute('aria-label',label);
  if(data.k!=null)el.dataset.actor=data.k;
  el.dataset.walk='go';el.dataset.pin=pins.length;
  pinBox.append(el);put(el,a,b);
  pins.push({el,a,b,label,...data});
 }
 function pinsInit(){
   const locals=new Set();
   for(const [i,[a,b,u,v]] of townStops.entries()){
    const label=i===3?'月光藥房':places[i],at=projected(s,i);
    const star=i!==3&&fits(s,travel[i]*2+1)&&storiesAt(at,i).length;
    const view=scenicViews[landscapes[i]];
    const caption='<span>'+(star?'有新故事・':'')+label+'</span>'+(view?'<span class="realPlace">'+view[0]+'</span>':'');
    pin(u,v,caption,label,{i,a,b,view},'townSign'+(suggestStop(s,i)?' suggestedStop':'')+(star?' storyHere':'')+(i===3?' myHouse':''));
    if(i===3)continue;
    for(const [idx,k] of present(at,i).entries()){
     if(locals.has(k))continue;
     locals.add(k);
     const [px,py]=walkersAt[i][idx],name=people[k].name;
     pin(px,py,(k===7?'<span class="sprite fisherSprite"></span>':sprite(k))+'<small>'+name+'</small>',name,{i,k},'passer');
    }
   }
 }
 function origins(on){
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
  const span=zoom?Math.min(width-12,height-124):Math.max(920,Math.min(1600,long),small*1.24);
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
  offsetY=center(height,y,0,0);
  land.style.transform='translate3d('+Math.round(offsetX)+'px,'+Math.round(offsetY)+'px,0)';
  put(hero,x,y);
 }
 function resize(){width=root.clientWidth;height=root.clientHeight;camera()}
 function rememberPos(){
  s.streetPos=[Math.round(x),Math.round(y)];
  dirty=true;
 }
 function flush(){
  if(dirty&&game===s){rememberPos();save();dirty=false;lastSave=performance.now()}
 }
 function resetMove(){
  keys.clear();path=[];drag=null;axis=[0,0];goal.hidden=true;focus=null;
  stick.firstChild.style.transform='';stick.classList.remove('held');
 }
 function describe(p){
  if(!p)return '<small>'+(matchMedia('(pointer:coarse)').matches?'點地或拖搖桿移動':'點地走路　E 互動')+'</small>';
  if(p.i===3)return btn('進入藥房','close','primary');
  const ok=fits(s,2*travel[p.i]);
  const label=(p.k!=null?'找'+p.label:p.i===8?'搭船去外島':'前往'+p.label);
  const preview=projected(s,p.i),info=fieldSpecials(preview,p.i)||goods(p.i)||venueHints[p.i]||'';
  return '<small>'+info+'</small>'+btn(label+' · '+(ok?'單程 '+travel[p.i]+'h':'時間不足'),p.k!=null?'streetTalk '+(p.i*10+p.k):'visit '+p.i,'primary',!ok);
 }
 function refresh(){
  let match=null,best=58;
  for(const p of pins){
   if(p.el.hidden)continue;
   const d=Math.hypot(x-p.a,y-p.b);
   if(d<best){best=d;match=p}
  }
  if(focus&&Math.hypot(x-focus.a,y-focus.b)<54)match=focus;
  if(near!==match||!hint.innerHTML){
   near?.el.classList.remove('near');near=match;near?.el.classList.add('near');
   if(near?.k!=null)warmConversation({...projected(s,near.i),trip:{place:near.i}},near.k);
   hint.innerHTML=describe(near);
  }
 }
 function moveTo(a,b,p=null){
  resetMove();focus=p;
  if(p?.k!=null)warmConversation({...projected(s,p.i),trip:{place:p.i}},p.k);
  path=ground.route([x,y],[a,b]);
  if(p?.k!=null)while(path.length&&Math.hypot(path.at(-1)[0]-a,path.at(-1)[1]-b)<40)path.pop();
  if(path.length){goal.hidden=false;put(goal,...path.at(-1))}
  if(zoom){zoom=false;$('[data-walk="zoom"]').textContent='全圖';camera()}
  refresh();
 }
 function activate(){
  if(!near)return;
  hint.querySelector('button:not(:disabled)')?.click();
 }
 root.addEventListener('click',e=>{
  const el=e.target.closest('[data-walk]');if(!el)return;
  e.stopPropagation();
  const key=el.dataset.walk;
  if(key==='go'){
   el.blur();
   const p=pins[+el.dataset.pin];
   if(p===near&&!zoom)activate();else moveTo(p.a,p.b,p);
  }
  else if(key==='zoom'){zoom=!zoom;el.textContent=zoom?'放大':'全圖';camera()}
  else if(key==='origins')origins(!root.classList.contains('origins'));
 });
 $('.walkCamera').addEventListener('click',e=>{
  if(e.target.closest('button'))return;
  const box=land.getBoundingClientRect();
  const a=(e.clientX-box.left)/scale,b=(e.clientY-box.top)/scale;
  if(a<0||b<0||a>size||b>size)return;
  // Buildings have a larger hit area than their signs.
  const dest=pins.find(p=>{
   if(p.k!=null)return false;
   const [,,,,u,v]=townStops[p.i];
   return Math.hypot(a-u,b-v)<(p.i===8?105:78);
  });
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
  if(root.hasAttribute('inert')||e.altKey||e.ctrlKey||e.metaKey)return;
  const k=e.key.toLowerCase();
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
   rememberPos();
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
 const clearMist=partMist(root,s,arrival);
 stopWalking=()=>{clearMist();ctrl.abort();cancelAnimationFrame(frame);stopWalking=null};
}
