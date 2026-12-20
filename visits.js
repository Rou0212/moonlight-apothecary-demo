// One two-day invitation a month. Returning guests wait till month-end.
// A puzzle is free to try; only an explicit answer can spend stock or time.
const doorStories=[
 {day:2,k:5,title:'麵包上的小風帆',
  ask:'帆布濕透了。哪瓶能替我把晾衣繩上的太陽留久一點？',
  cards:[1,0,2],kind:'potion',answer:[1],hint:'找找看，有沒有一瓶像橘色的太陽。',
  give:['bag',0,'改用橘皮做帆'],
  reply:['晴橙露！我廚房還有半瓶，終於想起來怎麼用了。','橘皮捲起來，剛好能兜住風耶。'],
  back:['小風帆乾了。孩子們排著隊，等著去妳店裡看小太陽呢！','來，剩下的橘皮我熬成了蜜。分妳一半。'],
  gift:['regulars',4]},
 {day:4,k:7,title:'藏在浮標裡的聲音',
  ask:'浮標響過低、高、中、低，魚就跟著唱。幫我敲一次，好嗎？',
  cards:['低','中','高'],kind:'tone',answer:[0,2,1,0],hint:'先低、再高，走兩階回到低音。',
  give:['bag',5,'用月光貝錄下來'],
  reply:['就這個！……嗯，明天我就照這樣叫牠們起床。','妳聽，是不是還錄到了一聲哈欠？'],
  back:['欸，海面跟著響了。浮標底下還長了這個。','不小心把錄音放到天亮。整條船都睡得很好。'],
  gift:['kelp',3]},
 {day:3,k:1,title:'走錯季節的種子',
  ask:'這盆草，葉尖一揉會涼，根要留在林子裡。幫我找回它的標籤。',
  cards:[3,6,1,0],kind:'herb',answer:[2],hint:'晴橙露和涼風飲都少不了這一味。',
  give:['bag',4,'拿琥珀蜜引蜜蜂來認花'],
  reply:['對了。妳幫我把它掛在最矮的枝上，孩子們才看得見。','蜜蜂都往海邊去了。走，沿著牠們飛的方向找找。'],
  back:['孩子們帶著自己摘的葉子，說想跟妳學煮藥。','跟著蜜蜂，我還找到一片晚香花田。'],
  gift:[1,3]},
 {day:4,k:0,title:'燈塔停電三分鐘',
  ask:'我要從左上走到右下的燈室，只能踩有光的石階。可以替我帶路嗎？',
  cards:['✧','✧','×','×','✧','×','×','✧','✧'],kind:'path',answer:[0,1,4,7,8],hint:'從左上出發，向右、下、下、右。腳下那階也要點喔。',
  give:['stock',4,'借他一瓶霧行水'],
  reply:['慢慢走，聽見鞋底碰到石頭，就不那麼怕了。','原來每一階都刻了小小的箭頭。我以前怎麼沒看見？'],
  back:['把燈接回去時，在最高的石階上撿到了星砂。','妳那瓶水幫我省了半小時。我順道走了一趟礁岩。'],
  gift:[7,'kelp']},
 {day:2,k:2,title:'一架空著的天秤',
  ask:'船票限重七兩，只能帶兩包。哪兩包剛好七兩？',
  cards:['二兩','三兩','四兩','六兩'],kind:'pair',answer:[1,2],hint:'三兩和四兩，剛好裝得下。',
  give:['stock',7,'讓一包行李自己飛'],
  reply:['剛剛好。幸好妳沒把我也放上秤。','我第一次看見行李在船頭等主人。'],
  back:['這袋鹽晶我親自扛回來了，秤過的。','那包裹從雲裡回來，多了一滴星露。'],
  gift:[2,'dew']},
 {day:4,k:6,title:'被海水沖散的信',
  ask:'信的第一個字是「我」，最後一個是「你」。中間那兩塊，妳看得出來嗎？',
  cards:['等你','在','我','岸上'],kind:'phrase',answer:[2,1,3,0],hint:'四個片段合起來，是「我在岸上等你」。',
  give:['stock',6,'用拾光墨描回原字'],
  reply:['我在岸上等你……好，我把它唸給船上的人聽。','原來信的背面還有一張海圖！'],
  back:['總算有人回了信，說是想來店裡見妳。','海圖指的是一片貝床。這是我從岸邊撿回來的。'],
  gift:['regulars',5]},
 {day:3,k:4,title:'燒焦的試作簿',
  ask:'我要重做一鍋螢火酒。桌上四樣，只有一樣不該下鍋。替我挑掉它。',
  cards:[0,5,6,4],kind:'herb',answer:[1],hint:'留下蜜橙、夜露菇和琥珀蜜。',
  give:['stock',5,'分她一瓶成品比對'],
  reply:['難怪鍋裡一直有海浪聲。這顆貝殼……妳不准笑。','借我聞一下。啊，少的是蜜橙的甜味！'],
  back:['我把藥櫃裡那排會唱歌的貝殼搬出來了。分妳兩顆。','新一鍋終於亮了。我留了點火種給妳。'],
  gift:[5,'ember']},
 {day:4,k:7,title:'午睡前的潮汐表',
  ask:'下次遇到跟今天一樣的潮水，想進洞採一小時。幾點進去，才趕得及在漲潮前出來？',
  kind:'tide',answer:[2],hint:'退潮持續三小時，別壓著漲潮時間離開。',
  give:['stock',1,'把涼風飲留給他守潮'],
  reply:['那我還能再睡一會。妳看著表，別看著我。','有風就不睏……真的。'],
  back:['踩著妳算的時間出來了。鞋裡的沙子居然會發光。','守了一個下午，看到潮眠藻纏在石頭上。拿去。'],
  gift:[7,'kelp']},
 {day:3,k:5,title:'兩人份的果醬',
  ask:'小小的客人不喜歡酸。先加甜的，再放果肉，最後揉一片涼涼的葉子。',
  cards:[1,4,0],kind:'herb',answer:[1,2,0],hint:'蜂蜜、蜜橙、薄荷。只是試排，不會拿走妳的材料。',
  give:['bag',4,'直接送一罐蜜'],
  reply:['先甜，再酸，最後才是風。妳替我試出秋天的味道了。','比我櫃子裡那罐還香！我把它擺在最上面。'],
  back:['那位小客人又帶了家人來。這一回，換他請大家吃。','蜂蜜罐洗乾淨了。我裝了新摘的蜜橙還妳。'],
  gift:['regulars',0]},
 {day:2,k:0,title:'海上兩艘船',
  ask:'小船的暗號是短、短、長。剛才另一艘正好反過來，幫我回第二艘的信號。',
  cards:['短','長'],kind:'tone',answer:[1,0,0],hint:'先一長，再兩短。',
  give:['stock',3,'把兩段信號封進潮音蜜'],
  reply:['對面的船轉向了！我們分清楚了。','每艘船都有自己的聲音。來，閉著眼睛聽。'],
  back:['小船送來了謝禮。這幾點光還跟我跳著一樣的拍子。','兩位船長拿走了錄音。他們下次會直接來找妳。'],
  gift:['dew','regulars']},
 {day:4,k:1,title:'四盆花的冬衣',
  ask:'四盆花排成一排。幫我蓋住相鄰兩盆，露珠加起來剛好五顆的那兩盆。',
  cards:['●●','●','●●●●','●●●'],kind:'pair',answer:[1,2],hint:'中間兩盆，一顆和四顆。',
  give:['stock',0,'替花圃留一刻陽光'],
  reply:['蓋得正好，這兩盆可以一起過冬。','多這一刻，剛好夠我把花都抱回去。'],
  back:['這兩盆先開花了。妳來看看它們的顏色。','移開花盆時，底下竟然長了夜露菇。'],
  gift:[3,6]},
 {day:3,k:6,title:'最後一班船的地址',
  ask:'船長要把信寄回最初遇見我們的地方。依次點過掛帆、守夜和調藥的地方吧。',
  cards:['白帆燈塔','月光藥房','港口市集'],kind:'phrase',answer:[2,0,1],hint:'從港口出發，經燈塔，再到藥房。',
  give:['stock',7,'送一瓶飛星露領路'],
  reply:['原來船長一直記得那盞燈。這地址，我寫下來了。','信封飛得好快，像是等著這一天等了好久。'],
  back:['船長捎了口信。今晚他會帶朋友來妳店裡。','這是他回寄的信。妳摸摸，信封上還沾著星砂。'],
  gift:['regulars',7]}
];

function knockAt(s){
 if(!s||s.turn<1||s.turn>=yearDays||s.closing||s.trip||s.queue.length)return;
 const m=month(s),guest=doorStories[m-1],entry=s.knocks?.[m];
 if(entry?entry.done||s.turn<entry.turn+2:day(s)<guest.day||day(s)>guest.day+1)return;
 return {guest,m,entry};
}
function knockButton(s){
 const next=knockAt(s);
 if(!next)return '';
 const {guest,entry}=next;
 return '<button class="atDoor" data-cmd="knock" aria-label="'+people[guest.k].name+'的'+(entry?'回訪':'敲門聲')+'">'+
  portrait(guest.k,'record')+'<span>'+(entry?'回訪':'叩叩')+'</span></button>';
}
function doorReward(s,item){
 if(Number.isInteger(item)){
  s.bag[item]+=2;
  return ingredients[item][0]+' × 2';
 }
 s[item]=(s[item]||0)+1;
 return {kelp:'潮眠藻 × 1',regulars:'下回開店多一位熟客（原價或優惠）',dew:'星露 × 1',ember:'餘燼炭 × 1'}[item];
}
function doorSupply(s,guest){
 const [type,i,label]=guest.give,isDrug=type==='stock';
 const free=isDrug?s.stock[i]-reserved(s,i):s.bag[i];
 const title=(isDrug?recipes:ingredients)[i][0];
 return {type,i,label,free,cost:title+' × 1'+(free?'':isDrug&&s.stock[i]?'（已預留）':'（缺貨）')};
}
const doorTime=s=>freeHours(s)>.5;
function rightSequence(guest,sequence){
 return sequence.length===guest.answer.length&&guest.answer.every((n,i)=>guest.kind==='pair'?sequence.includes(n):sequence[i]===n);
}
function doorCards(s,guest){
 const at=tide(s);
 return guest.cards||[at-1,at+2.5,at+1].map(clock);
}
let doorDraft;
function knockPage(s){
 const step=knockAt(s);
 if(!doorDraft||doorDraft.s!==s||doorDraft.turn!==s.turn)return ['門前',''];
 const {guest,sequence,note,hint}=doorDraft;
 const say=text=>'<div class="doorTalk">'+portrait(guest.k,'record')+'<div><b>'+people[guest.k].name+'</b>'+text+'</div></div>';
 if(note)return [guest.title,say(note[0])+'<div class="doorThanks">'+note[1]+'</div>'+btn('送客','close','green full')];
 if(!step)return [guest.title,btn('回藥房','close','full')];
 if(step.entry)return [guest.title,say(guest.back[step.entry.via])+btn('收下回禮','doorGift','green full')];
 const {kind,answer}=guest,stock=doorSupply(s,guest);
 const labels=doorCards(s,guest);
 const name=i=>kind==='potion'?recipes[labels[i]][0]:kind==='herb'?ingredients[labels[i]][0]:labels[i];
 const cards=labels.map((id,i)=>{
  const icon=kind==='potion'?tile(id,42,true):kind==='herb'?'<span>'+ingredients[id][3]+'</span>':'';
  const rank=sequence.indexOf(i);
  const used=rank!==-1&&kind!=='tone';
  const face=kind==='path'&&used?rank+1:name(i);
  return btn(icon+face,'doorTry '+i,used?'active':'',kind==='path'&&id==='×');
 }).join('');
 const clues=kind==='tide'?'<small>今日 '+tideLine(s)+'（三小時）</small>':'';
 const solved=rightSequence(guest,sequence);
 const chain=answer.length>1&&kind!=='path'?'<div class="doorChain" aria-live="polite">'+answer.map((_,i)=>sequence[i]!=null?name(sequence[i]):'＿').join(kind==='pair'?' ＋ ':' → ')+'</div>':'';
 const route=solved?btn(doorTime(s)?'試試這個辦法 · 30 分鐘':'打烊前時間不足','doorSolve','green full',!doorTime(s)):'';
 return [guest.title,say(guest.ask)+
  '<div class="doorGame">'+clues+'<div class="doorBoard board-'+kind+'">'+cards+'</div>'+chain+
  '<div class="doorTools">'+(hint?'<span role="status">'+guest.hint+'</span>':btn('要個提示','doorHint'))+
  (sequence.length?btn('重選','doorReset'):'')+'</div>'+route+'</div>'+
  btn(stock.label+'<small>'+stock.cost+'</small>','doorSupply','doorOffer full',!stock.free)+
  '<div class="doorWhen">可再回來　·　'+month(s)+' 月 '+(guest.day+1)+' 日打烊前</div>'];
}
function knockCommand(s,key,arg){
 if(key!=='knock'&&!key.startsWith('door'))return false;
 const step=knockAt(s);
 if(!step)return true;
 const {m,guest,entry}=step;
 if(key==='knock'){
  doorDraft={s,turn:s.turn,guest,sequence:[]};
  panel='knock';return true;
 }
 if(!doorDraft||doorDraft.s!==s||doorDraft.turn!==s.turn||doorDraft.note)return true;
 const d=doorDraft;
 panel='knock';
 if(entry){
  if(key!=='doorGift')return true;
  entry.done=true;
  d.note=[guest.back[entry.via],doorReward(s,guest.gift[entry.via])];
  s.history.push([faces[guest.k],guest.title,d.note[0],d.note[1]]);
  return true;
 }
 if(key==='doorTry'){
  const i=Number(arg),cards=doorCards(s,guest);
  if(!Number.isInteger(i)||cards[i]==null||cards[i]==='×')return true;
  if(d.sequence.length===guest.answer.length)d.sequence=[];
  if(guest.kind==='tone')ping([60,67,74][i],cards[i]==='長'?.7:.28,.055);
  d.sequence.push(i);
  if(d.sequence.length===guest.answer.length&&!rightSequence(guest,d.sequence)){
   d.hint=true;d.sequence=[];
  }
  return true;
 }
 if(key==='doorHint'){d.hint=true;return true}
 if(key==='doorReset'){d.sequence=[];return true}
 const via=Number(key==='doorSupply');
 if(via){
  const {free,type,i}=doorSupply(s,guest);
  if(free<=0)return true;
  s[type][i]--;
 }else{
  if(key!=='doorSolve'||!rightSequence(guest,d.sequence)||!doorTime(s))return true;
  s.xp+=8;
 }
 (s.knocks??={})[m]={turn:s.turn,via};
 const gain=befriend(s,guest.k,via?6:4);
 d.note=[guest.reply[via],(gain?'好感 +'+gain+'　':'')+(via?'':'經驗 +8　')+'兩天後回訪'];
 s.history.push([faces[guest.k],guest.title,guest.ask],[faces[guest.k],guest.title,d.note[0],d.note[1]]);
 if(!via){
  advance(s,.5);
  if(s.queue.length){message=d.note[1];panel=''}
 }
 return true;
}
