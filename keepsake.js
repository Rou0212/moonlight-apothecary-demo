// A choice belongs to the run in which it was made. Only the previous
// traveller's title and one scent can be carried into the next run.
const firstScent=s=>handNotes.map((n,i)=>n&&s.aromas?.[i]!=null?i:-1)
 .filter(i=>i>=0).sort((a,b)=>s.aromas[a]-s.aromas[b])[0];
function leaveBookmark(s){
 if(s.excerpt||s.ending==null)return;
 const scent=firstScent(s);
 bookmark={title:growthProfile(s).title,scent,ending:s.ending};
}
function restoreDiary(s){
 if(!s||s.excerpt)return;
 // Old journeys kept the answers but no date. Recover just the notes,
 // without replaying events, unlocking recipes or granting rewards.
 for(const i of actors.keys()){
  if(s.bonds[i]>=2&&noteText(s,i)&&s.letterDay?.[i]==null)(s.letterDay??={})[i]=-1;
 }
 if(!bookmark&&s.ending!=null)leaveBookmark(s);
}
function beginYear(inherit){
 const s=start();
 s.uiGuide={};
 if(inherit&&bookmark){
  s.oldPage={...bookmark};
  const i=s.oldPage.scent;
  event(s,3,'從去年的手帳掉出來的書籤',handNotes[i]?
    '「'+handNotes[i][0]+'」。咦？這個香味，我在夢裡聞過。':
    '這個爪印是我的。奇怪，我明明還沒答應要當店長。');
 }
 return s;
}
function oldPage(s){
 if(!s.oldPage)return '';
 const {title,scent}=s.oldPage,n=handNotes[scent];
 return '<details class="journal"><summary>上一段旅程　'+escapeText(title)+'</summary>'+
 (n?n[0]+'<br>'+recipes[scent][0]+' → '+ingredients[n[1]][0]+'先下':'書籤後有個歪歪的貓掌印。「今年也要陪妳吃飯。」')+'</details>';
}
const penMarks=['月牙','薄荷葉'];
function signatureOf(s){
 return ['澄露・月牙・米菈','澄露・薄荷葉・米菈'][s.inkMark]||'';
}
const canSign=s=>s.paths?.[5]?.[1]===1&&s.bonds[5]===2&&s.letterDay?.[5]<s.turn&&!signatureOf(s);
function signPanel(s){
 return canSign(s)?'<div class="inkSign"><b>在空白處留個記號</b><small>十月試藥會的瓶身會沿用妳的落款。</small><div>'+
 penMarks.map((mark,i)=>btn(mark,'ink '+i)).join('')+'</div></div>':'';
}
function signBottle(s,i){
 if(!canSign(s)||!penMarks[i])return;
 s.inkMark=i;
 s.history.push([9,'第五鍋的落款','我把名字寫在米菈旁邊。'+signatureOf(s)+'。']);
}
const milaChime=(s,i)=>i===15&&s.paths?.[5]?.[1]===0;
// Read the same appointment state for the planner, the shop and automatic
// brewing. There is no simulated advance, inventory change or random event.
function planAt(s,i,h=0){
 if(!Number.isInteger(i)||!routes[i]||s.hour+h>=21)return null;
 const ap=appointment({...s,hour:s.hour+h},i);
 if(!ap)return null;
 return {...ap,full:ap.ok&&ap.end+ap.extra<=21};
}
function currentPin(s){
 const p=s.plan;
 return p&&p.day===s.turn&&s.bonds[p.route]===p.chapter?p.route:null;
}
function pinMeeting(s,i){
 if(!planAt(s,i)?.ok)return;
 s.plan={day:s.turn,route:i,chapter:s.bonds[i]};
}
function planRisk(s,h){
 const i=currentPin(s);
 if(i==null)return '';
 const now=planAt(s,i),later=planAt(s,i,h);
 if(!now?.ok)return '';
 return !later?.ok?'趕不上赴約':now.extra&&now.full&&!later.full?'少一個選擇':'';
}
function planReminder(s,h){
 const i=currentPin(s);
 if(i==null)return '';
 const k=actors[i],risk=planRisk(s,h),ap=planAt(s,i,h);
 const text=risk?'這樣安排會'+risk:ap?.ok?clock(ap.start)+' → '+clock(ap.end)+(ap.extra&&ap.full?'<br>＋2h → '+clock(ap.end+ap.extra):''):'今天已來不及，改天再約';
 return btn(people[k].name+'　'+text+'　›','plan','full planLink'+(risk?' caution':''));
}
function planTag(s){
 const i=currentPin(s);
 return i!=null?'約了'+people[actors[i]].name:'今日行程';
}
function openPlan(s,i){
 const open=actors.map((_,id)=>id).filter(id=>planAt(s,id)?.ok);
 const pick=i??currentPin(s);
 const chosen=open.includes(pick)?pick:open[0];
 const names=open.map(id=>btn(people[actors[id]].name,'pin '+id,id===chosen&&(pick==null||open.includes(pick))?'active':'')).join('');
 let page='<div class="timelineBar"><b>'+month(s)+' 月 '+day(s)+' 日　'+clock(s.hour)+'</b><small>本月第 '+day(s)+'/7 天・打烊前還有 '+freeHours(s)+' 小時</small></div>';
 if(message?.startsWith('營業 '))page+='<p class="planReceipt">'+escapeText(message)+'</p>';
 if(pick!=null&&!open.includes(pick)&&actors[pick]!=null){
  return page+'<p class="box">'+people[actors[pick]].name+'・今日已過，可改天再約</p>'+
   (names?'<h3>今天還能去見誰？</h3><div class="planPicks">'+names+'</div>':'')+
   btn('取消今天的提醒','unpin','full')+btn('查看所有支線','paths','full')+btn('回藥房','close','green full');
 }
 if(chosen==null)return page+'<p class="box">今天沒有可赴的約</p>'+btn('查看支線','paths','green full')+btn('回藥房','close','full');
 const ap=planAt(s,chosen),k=actors[chosen],step=nextVisit(s,chosen);
 page+='<div class="planPicks">'+names+'</div>'+
 '<div class="planScene">'+portrait(k,'record')+'<div><b>'+step[1]+'</b><small>'+people[k].name+'　・　'+storyPlace(ap.place)+'　單程 '+travel[ap.place]+'h</small></div></div>'+
 '<div class="timeLine"><span><b>'+clock(s.hour)+'</b>現在出發</span><i>›</i><span><b>'+clock(ap.start)+'</b>'+(ap.wait?'等 '+ap.wait+'h 後見面':'見面')+'</span><i>›</i><span><b>'+clock(ap.end)+'</b>回藥房</span></div>'+
 (ap.extra?'<div class="planExtra">'+(ap.full?'＋2h　最晚 '+clock(ap.latest)+' 出發，'+clock(ap.end+ap.extra)+' 回店。':'今天能見面，不能多陪<br>另日 ＋2h　最晚 '+clock(ap.latest)+' 出發。')+'</div>':'')+
 btn(ap.wait?'等候並赴約':'現在赴約','attend '+chosen,'green full')+
 '<details class="planFold"><summary>先開店再赴約？看看幾點收店 ›</summary><div class="planOptions">';
 for(let h=1;h<=4;h++){
  const end=s.hour+h,later=planAt(s,chosen,h);
  if(end>21)continue;
  const warn=!later?.ok||!later.full;
  const desc=!later?.ok?'今天趕不上':later.full?clock(later.end)+' 回店'+(later.extra?'，可多陪到 '+clock(later.end+later.extra):''):clock(later.end)+' 回店，無法多陪';
  page+=btn('<b>'+h+'h ・ '+clock(end)+' 收店</b><span>'+desc+'</span>','planShop '+(chosen*10+h),warn?'latePlan':'');
 }
 page+='</div><small>🕐 試排，去貨架才確認營業</small></details>'+
 (currentPin(s)===chosen?btn('取消今天的提醒','unpin','full'):btn('提醒我去找'+people[k].name,'rememberPlan '+chosen,'full'))+
 btn('查看所有支線','paths','full');
 return page;
}
const dayNotes=[
 ['紙先壓在帳本下。別翻太快，我在看那個月亮章。','早飯擺好了。妳先坐，今天不准端著碗看帳。'],
 ['試過了，在樓下輕輕一拉，鐘聲就能傳到海上。','昨晚窗邊那盞燈閃了一下。我也回了它一下。'],
 ['第一包種子出海了。信封上，蓋的可是妳的店章。','今天門口多了一只小水壺。那孩子比我還早起。'],
 ['水溝裡的橘皮船，今天多了一片杏仁做的帆。','我把那句話抄在烤箱邊。第一爐，留給自己。'],
 ['窗邊那張桌子，剛好可以攤開我所有的航線圖。','海藍色信紙用掉一張了。我先從「平安」寫起。'],
 ['今天換我教妳。火候對了，我會輕輕敲一下鍋沿。','第五鍋那頁，我在旁邊空了一行。換妳寫。'],
 ['星圖的右下角，加了一欄「跟誰一起看到的」。','鈴鐺繫在望遠鏡旁了。夜裡的風也有了聲音。'],
 ['第一個燈結打歪了。第二個……好一點。','舊繩子還在口袋。我出航時，會摸一下。']
];
function noteText(s,i){
 const j=s.paths?.[i]?.[1];
 return dayNotes[i]?.[j]||'';
}
function leaveLetter(s,i){
 if(!noteText(s,i))return;
 (s.letterDay??={})[i]=s.turn;
}
function morningMail(s){
 pairMorning(s);festivalAfter(s);
 for(const i of actors.keys()){
  if(s.letterDay?.[i]!==s.turn-1)continue;
  const k=actors[i];
  event(s,faces[k],people[k].name+'留下的便條',noteText(s,i));
 }
}
function notesAvailable(s){
 return actors.filter((k,i)=>s.letterDay?.[i]<s.turn&&noteText(s,i)).length;
}
function mailPage(s,route=null){
 const ids=actors.map((_,i)=>i).filter(i=>(route==null||i===route)&&s.letterDay?.[i]<s.turn&&noteText(s,i))
 .sort((a,b)=>s.letterDay[b]-s.letterDay[a]);
 return ids.map(i=>{
  const k=actors[i],d=s.letterDay[i]+1;
  const date=d===0?'舊手帳':month({turn:d})+' 月 '+day({turn:d})+' 日';
  let detail='';
  if(i===5){
   detail=signPanel(s)+(signatureOf(s)?'<div class="autograph">'+signatureOf(s)+'</div>':'')+
    (s.taught[4]?btn('去煉留燈湯','lab','full'):btn('滿三顆心後找米菈學習','paths','full'));
  }
  if(i===0)detail=btn(s.paths[0][1]===0?'翻開壓著紙捲的帳本':'看看阿湛的消息',s.paths[0][1]===0?'ledger':'fisher','full');
  return '<article class="dayLetter"><div class="planScene">'+portrait(k,'record')+'<b>'+people[k].name+'</b><small>'+date+'</small></div><p>'+noteText(s,i)+'</p>'+detail+'</article>';
 }).join('')+btn('回手帳','book','full');
}
function mailEntry(s){
 const n=notesAvailable(s);
 return n?btn('窗邊的便條　'+n+(canSign(s)?'　等妳簽名':''),'letters','full'):'';
}
function catLedger(s){
 if(s.paths?.[0]?.[1]!==0)return '';
 return '<div class="paperSlip">'+portrait(3,'record')+'<div><b>帳本裡的月亮章</b><small>'+(s.bonds[0]<3?'紙還濕著，小壯拿尾巴把帳頁壓得平平的。':'聘書下多了一串歪歪的爪印。「今天也有陪她吃飯。」')+'</small></div></div>';
}
function supper(s){
 if(s.paths?.[0]?.[1]!==1)return '';
 return s.paperFound?'阿湛撈回來的紙晾在桌邊。小壯把飯碗往妳這裡推了推。':
   s.bonds[0]>=3?'「有沒有客人都一樣。我有按時陪妳吃飯。」':'「坐這裡。妳的碗我顧著，魚我也顧著。」';
}

// Start from actual game objects, with a separate lifetime from the main save.
const excerpts=[
 [5,'七月三日','焦黑的那一頁','想陪米菈試到第五鍋，今天該幾點收店？'],
 [0,'四月三日','紅線的另一頭','港口起風了。小壯的圍巾牽著一卷紙。'],
 [3,'七月二日','夏夜燈會','最後一盞燈，妳想留給誰？'],
 [1,'十二月七日','拆開最後一封信','🕐 剩 1h，選職業與拆信夥伴'],
 [0,'九月四日','兩個人的來訪','5 組來訪，含小壯和米菈']
];
function sampleShelf(){
 return '<p class="sampleIntro">從故事中途開始。沿用當下的行程與材料，可以自在重選，不會取代旅程存檔。</p>'+
 excerpts.map(([r,date,name,prompt],i)=>btn(portrait(actors[r],'record')+'<span><small>'+date+'</small><b>'+name+'</b><small>'+prompt+'</small></span><i>›</i>','sample '+i,'sampleCard')).join('');
}
function playSample(i){
 if(!excerpts[i])return;
 const s=fresh(),r=excerpts[i][0];
 Object.assign(s,{turn:[44,23,43,83,59][i],hour:[13,13,14,20,13][i],excerpt:i+1,
  xp:[760,395,805,1405,1120][i],cash:i===3?4320:1820,paid:i===3?41000:4500,
  orders:[6,3,6,11,8][i],skill:2,charm:2,filled:true,bag:ingredients.map(()=>6),
  anlin:{arrived:'2/12',seen:[0]},offerDay:[44,23,43,83,59][i],aromas:[18,50],firstBrew:[18,50]});
 s.earned=s.cash+s.paid-260;
 s.stock[0]=6;s.stock[1]=6;s.made[0]=4;s.made[1]=6;
 if(i<2){
  s.bonds[r]=1;s.affinity[actors[r]]=30;pinMeeting(s,r);panel='plan';
 }else if(i===2){
  s.bonds[0]=1;s.bonds[3]=1;s.stock[5]=1;s.made[5]=1;panel='review';
 }else if(i===4){
  s.bonds.fill(1);s.affinity.fill(32);s.specimens={0:{qty:1,first:15},4:{qty:1,first:20}};panel='pairs';
 }else{
  s.bonds[0]=3;s.bonds[1]=3;s.bonds[5]=3;s.skill=4;s.reputation=90;s.aromas=[18,50,76,89,106];
  s.made[2]=4;s.made[3]=6;s.made[4]=7;s.affinity[5]=40;
  s.paths={0:[0,1,1],1:[1,0,0],5:[0,1,0]};
  s.taught[4]=true;s.inkMark=0;s.affinity[0]=60;s.affinity[3]=64;s.affinity[4]=59;panel='rest';
 }
 chat=null;message='';game=s;
}
function tryAgain(s){
 return s?.excerpt?'<div class="sampleLinks">'+btn('重玩選段','sample '+(s.excerpt-1))+btn('換一段','samples')+btn('回標題','title')+'</div>':'';
}
let duetPage=-1;
function diaryCommand(s,key,arg,prev){
 const i=Number(arg);
 switch(key){
  case 'sample':if(prev==='samples'||s?.excerpt)playSample(i);break;
  case 'pin':pinMeeting(s,i);panel='plan';break;
  case 'rememberPlan':pinMeeting(s,i);message='已記下今天的邀約';break;
  case 'unpin':delete s.plan;message='已取消今天的提醒';break;
  case 'planShop':
   if(prev!=='plan'||i%10<1||i%10>4)return true;
   pinMeeting(s,Math.floor(i/10));
   if(s.plan)s.plan.suggest=s.hour+i%10;
   panel='shop';break;
  case 'ink':if(prev==='letters')signBottle(s,i);panel='letters';break;
  case 'fairBottle':case 'fairSubmit':if(prev==='review')fairSubmit(s,i,key==='fairBottle');panel=prev;break;
  case 'insight':insight(s,i);break;
  case 'pair':
   if(prev==='pairs'&&duets[i]&&(pairReady(s,i)||s.pairs?.[i])){duetPage=i;panel='pair'}
   break;
  case 'join':
   if(prev==='pair'&&duetPage===Math.floor(i/10))finishPair(s,duetPage,i%10);
   if(!s.closing)panel=prev;
   break;
  case 'aim':
   if(prev==='careers'&&s.ending==null&&careerOptions(s).includes(i)){s.aim=i;panel=s.turn===yearDays?'':'growth'}
   break;
  case 'post':
   if(prev==='secret'&&secretReady(s)&&s.secret==null&&secretEnd[i]){
    s.secret=i;panel='secret';
    s.history.push([9,secretStory[0],secretEnd[i][0]+'。'+secretEnd[i][1]]);
   }
   break;
  case 'inherit':if(bookmark&&!s&&prev==='confirm'){game=beginYear(true);message=''}break;
  default:return false;
 }
 return true;
}
