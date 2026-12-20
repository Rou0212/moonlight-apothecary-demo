// A draft is a free rehearsal. Only filling the bottles calls action(), so
// closing the workbench never spends ingredients or leaves a half-paid batch.
let brewDraft=null;
const grindNames=['輕搗','粗磨','細粉'],flameNames=['文火','中火','旺火'],stirNames=['逆時針','順時針'];
const aromaNotes=[
 '先聞見剛揉開的薄荷葉，然後，陽光從橘皮裡冒出來。',
 '瓶口結了一圈白霜。小壯打了個噴嚏，把海風吹回瓶裡。',
 '把枕頭翻面，還能聞到昨晚夢裡的花。',
 '最後一顆鹽晶化開時，遠方傳來一聲船笛。',
 '一條銀色的細線沿著杯緣走了一圈，霧就散了。',
 '螢火蟲在橘子皮上打了個盹，醒來時，整間店都亮了。',
 '墨水乾了，紙上留下一條通往舊書店的星路。',
 '天空已經黑了，只有信封裡的晚香花還在等人。',null,
 '小壯聞了一下，耳朵偷偷動了。','夜色沉進茶裡，杯子仍是暖的。','金色蜜糖聞起來像清晨的麵包。','細細的新根在玻璃上印出春天。','鹽晶裡藏了一小片海。','藍繩的結像船錨一樣牢靠。','鍋裡亮起一盞不滅的小燈。','紙上的星點一顆接一顆亮了起來。'
];
const craftLabels=['先下鍋','研磨','火候','攪拌'];
const brewStars=n=>n?'★'.repeat(n):'無星等';
const hasAroma=(s,i)=>Number.isFinite(s.aromas?.[i]);
const aromaCount=s=>handNotes.filter((note,i)=>note&&hasAroma(s,i)).length;
function handRecord(s,i){
 if(!handNotes[i])return '';
 const [title,first,grind,heat,stir]=handNotes[i];
 if(!hasAroma(s,i))return '<div class="aromaNote">'+(s.bestBrew?.[i]!=null?brewStars(s.bestBrew[i])+'　':'')+'隱藏香調未發現・試試手作</div>';
 return '<div class="aromaNote"><b>'+title+'</b>　'+dateOf(s.aromas[i])+'<br>'+aromaNotes[i]+
  '<small>'+ingredients[first][0]+'先下鍋 ・ '+grindNames[grind]+' ・ 晴天'+flameNames[heat]+' ・ '+stirNames[stir]+'</small></div>';
}
function handActions(s,i){
 if(!fits(s,2)||i===8)return btn(!fits(s,2)?'時間不足':'點燈<br>2 小時','brew '+i,'green',!fits(s,2));
 const craft=btn('手作'+(hasAroma(s,i)?'':''),'craft '+i);
 const quick=btn('快煉 '+amount(s,i)+' 瓶','brew '+i);
 return '<div class="brewPair">'+quick+(reveal(s,10)||hasAroma(s,i)?craft:'<details><summary>更多</summary>'+craft+'</details>')+'</div>';
}
function beginCraft(s,i){
 if(!handNotes[i]||!fits(s,2)||s.trip||s.queue.length||s.closing||!recipeReady(s,i)||missing(s,i).length)return false;
 const inherited=s.oldPage?.scent===i&&!hasAroma(s,i);
 brewDraft={i,mix:[inherited?handNotes[i][1]:null,null,null,null],guide:false,inherited};
 return true;
}
function potDrawing(){
 return `<svg class="potArt" viewBox="0 0 304 206" aria-hidden="true">
 <defs>
  <linearGradient id="brewIron" x1="0%" x2="18%" y1="0%" y2="100%"><stop stop-color="#817390"/><stop offset=".43" stop-color="#4e4768"/><stop offset="1" stop-color="#241e3c"/></linearGradient>
  <linearGradient id="brewBrass"><stop stop-color="#99522c"/><stop offset=".25" stop-color="#f5c783"/><stop offset=".55" stop-color="#c38347"/><stop offset=".96" stop-color="#f7cf84"/></linearGradient>
  <radialGradient id="brewFire"><stop stop-color="#fff3bd"/><stop offset="1" stop-color="#eb6d38"/></radialGradient>
  <radialGradient id="brewWater"><stop stop-color="#fff6cd"/><stop offset=".85" stop-color="var(--tint)"/><stop offset="1" stop-color="#473050"/></radialGradient>
 </defs>
 <ellipse cx="152" cy="184" rx="121" ry="15" fill="#1b0e23" opacity=".52"/>
 <g stroke="#392137" stroke-width="4" stroke-linecap="round">
  <path d="M59 175L228 184 M245 176L70 184" stroke-width="15"/>
  <path d="M59 173L228 182 M245 174L70 182" stroke="#8b4836" stroke-width="8"/>
 </g>
 <g class="hearthFlame" fill="url(#brewFire)">
  <path d="M60 161Q41 137 48 116Q55 135 75 123L101 111L200 98Q225 129 252 109Q248 183 157 184Q77 185 60 161"/>
  <path d="M80 168Q68 151 74 143Q120 164 145 136Q164 158 221 136Q210 194 80 168" fill="#ffdd87"/>
  <path d="M64 177Q29 169 38 129Q40 146 55 151Q48 141 55 127Q56 135 67 144Q82 166 64 177M237 177Q268 173 267 143Q261 151 254 151Q262 133 252 121Q252 135 243 144Q227 163 237 177"/>
 </g>
 <g stroke="#261e31" stroke-width="5" stroke-linejoin="round">
  <path d="M93 135L72 179H92L110 152M210 135L233 179H213L194 152" fill="#53405f"/>
  <path d="M62 78Q4 73 32 106L56 113M243 78Q300 73 272 106L248 113" fill="none" stroke-width="13"/>
  <path d="M62 78Q4 73 32 106L56 113M243 78Q300 73 272 106L248 113" fill="none" stroke="url(#brewBrass)" stroke-width="6"/>
  <path d="M67 62C29 103 43 171 152 171C261 171 275 103 237 62Z" fill="url(#brewIron)"/>
  <path d="M75 86Q60 112 82 132M95 141L100 144" fill="none" stroke="#a795a5" stroke-linecap="round" opacity=".65"/>
  <path d="M60 74Q152 105 244 74" fill="none" stroke="#d49750"/>
  <ellipse cx="152" cy="61" rx="102" ry="24" fill="url(#brewBrass)"/>
  <ellipse cx="152" cy="61" rx="93" ry="17" fill="#28253d" stroke-width="3"/>
 </g>
 <ellipse class="tonic" cx="152" cy="63" rx="90" ry="14" fill="url(#brewWater)"/>
 <g class="spoonTurn"><path d="M142 61L177 7" stroke="#643728" stroke-width="13" stroke-linecap="round"/><path d="M142 61L177 7" stroke="#f0b867" stroke-width="7" stroke-linecap="round"/><path d="M166 17L176 23M164 22L173 28" stroke="#955530" stroke-width="3"/></g>
 <g fill="none" stroke="#fff4d2" stroke-linecap="round" stroke-width="3"><path d="M74 64Q78 59 91 58M112 69Q147 77 193 68M210 59L224 62"/></g>
 <g fill="url(#brewBrass)"><path d="M160 101A24 24 0 1 0 175 132A20 20 0 0 1 160 101"/><path d="M170 100L173 111L184 114L173 117L170 128L167 117L156 114L167 111Z"/><path d="M111 103L114 111L122 114L114 117L111 125L108 117L100 114L108 111Z M202 103L205 111L213 114L205 117L202 125L199 117L191 114L199 111Z"/></g>
 </svg>`;
}
function brewScene(s,i){
 const bubbles=[31,48,68,39,59,54].map((x,j)=>'<i style="left:'+x+'%;animation-delay:-'+j*.43+'s"></i>').join('');
 return '<div class="brewScene" style="--tint:'+recipes[i][5]+'">'+
  '<div class="brewHearth" data-fire="off" data-spin="off" aria-label="在鍋上畫圈攪拌，也可以使用下方按鈕">'+
  potDrawing()+'<span class="brewBubbles">'+bubbles+'</span><span class="addToPot" aria-hidden="true"></span></div>'+
  '<svg class="brewMortar" viewBox="0 0 78 70" aria-hidden="true"><g stroke="#4a303c" stroke-width="3">'+
  '<g class="brewPestle"><path fill="#ecb063" d="M38 56L7 17Q4 6 16 6Q22 6 24 13L46 48Z"/><path stroke="#966140" d="M13 21L24 14M16 25L26 18"/></g>'+
  '<path fill="#c8966b" d="M9 34H69Q67 51 52 57L56 65H22L25 58Q11 50 9 34Z"/>'+
  '<rect x="6" y="29" width="66" height="9" rx="4" fill="#f9d399"/><path fill="none" stroke="#f9d399" d="M21 42Q26 50 32 50"/></g></svg>'+
  '<span class="potWeather">'+weather(s)+'</span>'+
  '<span class="potQuality"></span><span class="brewSeal">'+tile(i,56,true)+'</span></div>';
}
function craftHint(s,i,mix,show){
 const target=handTargets(s,i),[first,grind,heat,spin]=target;
 const missing=mix.indexOf(null);
 if(show)return ingredients[first][0]+'先下・'+grindNames[grind]+'・'+flameNames[heat]+'・'+stirNames[spin];
 if(missing>=0)return [
  '選一味打底，其餘材料會一起入鍋。',
  ['輕輕壓破就好，留住香氣。','磨到還能看見小顆粒。','磨得像細雪一樣。'][grind],
  ['讓鍋面安安靜靜的。','鍋邊冒出小泡泡就好。','火要夠旺，讓藥湯翻滾。'][heat],
  (spin?'順':'逆')+'時針畫圈，或點下方箭頭。'
 ][missing];
 if(mix[1]!==grind)return mix[1]>grind?'磨得太細了，試試粗一點。':'材料還有些硬，再磨細一點。';
 if(mix[2]!==heat)return mix[2]>heat?'火太旺了，試試轉小。':'鍋裡還不夠熱，試試添把火。';
 if(mix[3]!==spin)return '泡泡散開了，反過來攪攪看。';
 if(mix[0]!==first)return '★★★　試試'+ingredients[first][0]+'先下';
 return hasAroma(s,i)?''+handNotes[i][0]+' 的香氣又冒出來了。':'有股陌生的香氣，裝瓶看看！';
}
function craftPage(s){
 const {i}=brewDraft;
 const options=[recipes[i][4].map(k=>[k,ingredients[k][0]]),grindNames.map((name,n)=>[n,name]),flameNames.map((name,n)=>[n,name]),stirNames.map((name,n)=>[n,name])];
 return '<div class="craftBench">'+brewScene(s,i)+
  '<div class="brewFeedback">'+btn('提示','handHint','craftHintBtn')+'<span class="brewHint" role="status"></span></div>'+
  options.map((values,step)=>'<div class="brewKnobs" role="group" aria-label="'+craftLabels[step]+'"><b>'+craftLabels[step]+'</b>'+
   values.map(([id,label])=>btn(label,'handTune '+(step*10+id),'craftDial')).join('')+'</div>').join('')+
  '<div class="brewFinish"><div class="brewOdds"></div>'+btn('裝瓶','handCork','green',true)+'</div></div>';
}
function updateCraft(s,step=-1){
 const bench=document.querySelector('.craftBench');
 if(!bench)return;
 const {mix,i,guide}=brewDraft,preview=handGrade(s,i,mix),done=handReady(i,mix);
 const hearth=bench.querySelector('.brewHearth');
 hearth.dataset.fire=mix[2]??'off';
 hearth.dataset.spin=mix[3]??'off';
 hearth.classList.toggle('hasBrew',mix[0]!=null);
 const drop=bench.querySelector('.addToPot');
 if(step===0||step===1){
  drop.textContent=step===0?ingredients[mix[0]][0]:grindNames[mix[1]];
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   if(step===1)bench.querySelector('.brewPestle').animate([
    {transform:'translate(-2px,-5px)'},{transform:'translate(5px,6px)'},{transform:'translate(-2px,-5px)'}
   ],{duration:245,iterations:mix[1]+1});
   drop.animate([{transform:'translate(-20px,-15px) rotate(-30deg)',opacity:1},{transform:'translate(8px,32px) rotate(25deg)',opacity:0}],{duration:520});
  }
 }
 bench.querySelectorAll('.brewKnobs').forEach((group,n)=>{
  group.classList.toggle('nextDial',mix.indexOf(null)===n);
  for(const button of group.querySelectorAll('button')){
   const pressed=mix[n]===Number(button.dataset.cmd.split(' ')[1])%10;
   button.setAttribute('aria-pressed',String(pressed));
  }
 });
 const knock=milaChime(s,i)&&mix[2]===handTargets(s,i)[2];
 if(knock&&step===2){ping(86,.24,.08);ping(93,.23,.055,.13)}
 bench.querySelector('.brewHint').textContent=(knock?'米菈輕敲鍋沿。':brewDraft.inherited&&mix[0]===handNotes[i][1]?'首味已選。':'')+craftHint(s,i,mix,guide);
 const prompt=bench.querySelector('.craftHintBtn');
 prompt.textContent=guide?'收起':'提示';prompt.setAttribute('aria-pressed',String(guide));
 const stars=bench.querySelector('.potQuality');
 stars.textContent=brewStars(preview.grade);
 stars.setAttribute('aria-label','手作 '+preview.grade+' 星');
 const odds=bench.querySelector('.brewOdds');
 const protection=preview.coal?'・餘燼炭':s.infusion&&baseRate(s,i)<100?'・花草露':s.kelp&&preview.chance<100?'・潮眠藻':'';
 odds.innerHTML='<b>成功 '+preview.chance+'%</b>'+protection+'<small>經驗 '+(9+preview.bonus)+' ・ 2 小時</small>';
 const finish=bench.querySelector('[data-cmd="handCork"]');
 finish.disabled=!done;
 finish.textContent=done?'裝瓶 × '+amount(s,i):'調製 '+mix.filter(k=>k!=null).length+' / 4';
}
function handReceipt(s){
 const {i,result:r}=brewDraft;
 const label=r.ok?(r.special?handNotes[i][0]:['家常','溫潤','澄澈','上品'][r.grade]+recipes[i][0]):'拾起餘燼炭';
 return '<div class="handReceipt"><div class="brewFlask">'+(r.ok?bottleArt(i,true):'<span>煉製失敗</span>')+'</div>'+
  '<strong>'+label+'</strong><div class="brewMarks">'+(r.ok?brewStars(r.grade):'餘燼炭 +1')+'</div>'+
  (r.special&&r.ok?'<p>'+aromaNotes[i]+'</p>':'')+
  (r.found?'<p class="brewGift">首次記入圖鑑，星露 +1</p>':'')+
  '<small>'+(r.rescue?'潮眠藻救回 1 鍋<br>':'')+(r.ok?recipes[i][0]+' × '+r.count+' 入庫':'下次有風險的手作 ＋5%')+'　✨＋'+r.xp+'</small>'+
  '<div class="albumNav">'+btn('回藥房','close')+btn('再煉一鍋','lab','green')+'</div></div>';
}
// A half-turn over the cauldron is enough, even with a small phone screen.
// Measure signed angular travel. Straight taps or scrolling do not set a stir.
let potGesture=null;
document.addEventListener('pointerdown',e=>{
 const pot=e.target.closest('.brewHearth');
 if(!pot||!e.isPrimary||e.button!==0)return;
 const rect=pot.getBoundingClientRect();
 const x=rect.left+rect.width/2,y=rect.top+rect.height*.5;
 potGesture={pointer:e.pointerId,pot,x,y,angle:Math.atan2(e.clientY-y,e.clientX-x),turn:0};
 pot.setPointerCapture(e.pointerId);
});
document.addEventListener('pointermove',e=>{
 const g=potGesture;
 if(!g||g.pointer!==e.pointerId)return;
 const dx=e.clientX-g.x,dy=e.clientY-g.y;
 if(Math.hypot(dx,dy)<10){g.angle=null;return}
 const angle=Math.atan2(dy,dx);
 if(g.angle!==null){
  const dt=angle-g.angle,arc=Math.atan2(Math.sin(dt),Math.cos(dt));
  if(Math.abs(arc)<1.6)g.turn+=arc;
 }
 g.angle=angle;
 if(Math.abs(g.turn)>=Math.PI&&g.pot.isConnected){
  potGesture=null;command('handTune '+(g.turn>0?31:30));
 }
});
for(const name of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(name,e=>{
 if(potGesture?.pointer===e.pointerId)potGesture=null;
});
