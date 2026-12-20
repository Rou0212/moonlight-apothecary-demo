// Recompute from decisions, including old saves. No score for re-reading, grinding or idle time.
const temperaments=[
 ['溫柔','妳記得每個人喝茶時，喜歡把杯耳轉到哪一邊。','先替那個還沒開口的人留一把椅子。','我把店門留了一條縫。第一個推門進來的人，終於敢說自己也累了。'],
 ['理性','藥譜寫到背面，連失敗那一鍋也留著。','先把時間和份量都寫下來，看看是哪一步變了。','我把失敗的藥譜也訂成了書。學徒第一次照著它，救回了自己的鍋。'],
 ['好奇','妳常說再看一眼。等我回頭，妳已經蹲下來了。','要是我們換個方向看呢？','我在門邊放了個空瓶。每天都有人拿著沒見過的東西來問，這叫什麼？'],
 ['野心','妳連作夢，都會替明年的招牌多留一格。','做一份給整座鎮吧。明年，還可以送得更遠。','我寫下第一張遠航訂單。這回，訂單上留的是我的名字。']
];
// Each pair indexes the two authored answers for that chapter.
const chapterTraits=['301030','100130','203010','102100','013032','321023','203220','101030'];
function nature(s){
 const count=[0,0,0,0];
 function add(n){if(Number.isInteger(n)&&n>=0&&n<4)count[n]++}
 actors.forEach((_,i)=>{for(let c=0;c<3;c++){
  const a=s.paths?.[i]?.[c];if(a===0||a===1)add(Number(chapterTraits[i][2*c+a]));
 }});
 for(const f of fairs){
  const record=s.fairReviews?.[f.m];
  if(record)add(({4:[2,0],7:[3,0],10:[1,3],12:[1,2]})[f.m][record.choice]);
 }
 for(const [j,d] of Object.entries(s.pairs||{}))add(duets[j]?.answers[d.choice]?.[1]);
 for(const [m,d] of Object.entries(s.knocks||{}))if(d&&d.via!=null)add(d.via?([0,1,2,3][(+m-1)%4]):0);
 const top=Math.max(...count);
 if(!top)return null;
 return count.indexOf(top);
}
const disposition=s=>temperaments[nature(s)]||['初冬的旅人','接下來怎麼寫，妳自己決定。','我想先聽你們說。','我把最後一頁折起來，等一個還沒聽過的故事。'];
const duets=[
 {who:[3,7],month:2,hearts:2,title:'魚簍裡總多一尾',
  lead:'阿湛每天收攤都留一尾魚。今天，小壯把魚原封不動地叼回來了。',
  lines:['我有薪水。你幹嘛每天都留一條給我？','妳沒來霧汐鎮以前，牠天天陪我等最後一條船。這是夜班的工錢。','……那你今天怎麼還沒吃飯？'],
  answers:[
   ['搬張小桌，三個人分',0,'小壯拿爪子把最大的一塊推給阿湛。','晚飯不用等我。……好啦，有我的位子就等。','今天開船以前，我有坐下來把一整碗飯吃完。','dew'],
   ['把夜班也寫進帳本',1,'阿湛一筆一畫，替小壯補登了三年的出勤。','我一直以為沒有人在算那幾個晚上。','帳本最後一欄，換牠寫了我的名字。','kelp']]},
 {who:[4,1],month:4,hearts:3,title:'沒有收件人的種子',
  lead:'蒔婆婆把一只種子袋拿到藥房。米菈認出封口上那個反著寫的「春」。',
  lines:['這是我師父的字。她還在……哪裡收到的？','她出海那天留下的。她說，等妳開始教別人，再把這袋交給妳。','所以她知道，我有一天能自己教人。'],
  answers:[
   ['把第一盆交給米菈照料',0,'米菈替盆栽寫好第一堂課的題目，叫「等」。','今天長了兩片葉子。第一片算師父的，第二片歸我。','剛剛有人來問，夏天還收不收學生。','mint'],
   ['對照她師父的舊航線',2,'種子袋上的點連起來，正好是幾座島的輪廓。','等它們開花，我就知道該在哪一站下船。','她拿走了三個空信封，總算肯寫信了。','sand']]},
 {who:[5,2],month:5,hearts:2,title:'地址欄裡的麵包香',
  lead:'洛恩在櫃檯攤開一封退信。地址只寫著「每天清晨，第一爐出爐的地方」。',
  lines:['要找這家店，得比我還早起才行。','是我弟弟寫的。他不知道我現在住哪裡。','明天，讓他聞著麵包香認路？'],
  answers:[
   ['把藥房借作收信的地址',1,'菲菲替門口的郵筒貼上「洛恩先生，轉交本人」。','連他的信都有家了。那我也可以寄一張食譜給他吧？','妳寫的那一行地址，我一路背到港口。','dew'],
   ['把回信印在紙袋上',3,'第一百個麵包賣掉前，回信就跟著船出了港。','剛剛有人問，買第二個麵包能看到續集嗎？','弟弟收到了兩封。第二封只剩一地麵包屑。','honey']]},
 {who:[0,6],month:6,hearts:3,title:'第十三道光',
  lead:'同一個夜晚，燈塔的日誌多了一盞燈，天文台的星圖卻少了一顆星。',
  lines:['我數過三遍。第十三盞亮在海面，還朝我眨了眼。','反射。星星沉到海平線以下，光還能留下幾秒。','那幾秒鐘，我回了它一盞燈。它又亮了。'],
  answers:[
   ['把兩本日誌疊在窗上',1,'墨點重疊時，多出一道兩個人都沒畫過的航線。','下回交班，我會把那張圖留給妳。','星圖上我留了一格空白。等下次有人回燈。','sand'],
   ['今晚一起回它一盞燈',2,'對岸接著亮起三盞。諾亞忘了按停懷錶。','後來才知道，另一頭也有人在等回音。','誤差七分鐘。我想明晚再錯一次。','kelp']]},
 {who:[3,4],month:7,hearts:3,title:'貓咪藥房的第一位客人',
  lead:'米菈想替貓做一種不怕打雷的枕邊香。唯一的試香員躲在斗篷裡，堅持自己只是怕冷。',
  lines:['我反對任何有薄荷味的東西靠近我的枕頭。','那就請店長說說，什麼味道最安心？','她回家時，圍裙上那個味道。'],
  answers:[
   ['把圍裙裁一角縫進香袋',0,'小壯先把香袋壓在澄露的枕頭下。「妳也怕雷。」','我留了半邊枕頭。誰要睡，自己過來。','配方最後一味是舊棉布。師父看了肯定會笑。','honey'],
   ['讓小壯替鎮上的貓選香',3,'第一批香袋都被退了回來。第二批附上空紙盒，一個不剩。','包裝由我負責。妳不可以偷拆紙箱。','紙盒的訂單比香袋多一倍。店長真有本事。','mint']]}
];
const pairTokens={mint:[1,'薄荷 ×2'],honey:[4,'琥珀蜜 ×2'],sand:[7,'星砂 ×2'],kelp:['kelp','潮眠藻 ×1'],dew:['dew','星露 ×1']};
const pairNames=d=>d.who.map(k=>people[k].name).join(' × ');
const pairReady=(s,i)=>!!duets[i]&&!s.pairs?.[i]&&month(s)>=duets[i].month&&duets[i].who.every(k=>hearts(s,k)>=duets[i].hearts);
const pairsWaiting=s=>duets.filter((_,i)=>pairReady(s,i)).length;
const pairOpen=s=>!!s&&!s.trip&&!s.queue.length&&!s.closing&&s.turn<yearDays;
function pairEntry(s){
 const n=pairsWaiting(s);
 return btn('兩個人的來訪'+(n?'　✦ 有 '+n+' 組在等妳':'　'+Object.keys(s.pairs||{}).length+' / 5')+'　›','pairs','full duoOpen');
}
const duetFace=(k,line)=>'<div class="duoLine">'+portrait(k,'record')+'<div><b>'+people[k].name+'</b><div>'+line+'</div></div></div>';
function pairList(s){
 return '<p class="minor">在藥房接待兩位朋友。見面需要 1 小時，翻閱來信不扣時間。邀約會一直留到年底。</p>'+duets.map((d,i)=>{
  const done=s.pairs?.[i],ok=pairReady(s,i);
  const want=d.who.filter(k=>hearts(s,k)<d.hearts).map(k=>people[k].name+' 還差 '+(milestones[d.hearts-1]-s.affinity[k])+' 點');
  return btn('<span class="duoFaces">'+d.who.map(k=>portrait(k,'record')).join('')+'</span><span><small>'+pairNames(d)+'</small><b>'+d.title+'</b><small>'+(done?'重讀　・　'+d.answers[done.choice][0]:ok?'✦ 可見面　›':[(month(s)<d.month?d.month+' 月起':''),...want].filter(Boolean).join('　'))+'</small></span>','pair '+i,'pairCard'+(ok?' ready':''),!done&&!ok);
 }).join('')+secretEntry(s)+btn('回手帳','book','full');
}
function pairStory(s,i){
 const d=duets[i],record=s.pairs?.[i];
 let body='<div class="minor">'+pairNames(d)+'</div><p>'+d.lead+'</p>'+d.lines.map((line,j)=>duetFace(d.who[j%2],line)).join('');
 if(record){
  const a=d.answers[record.choice];
  body+='<div class="decision"><b>妳選了「'+a[0]+'」</b><p>'+a[2]+'</p>'+duetFace(d.who[0],a[3])+'<small>澄露心想　'+temperaments[record.temper][2]+'</small></div>';
  if(record.turn<s.turn)body+=duetFace(d.who[1],a[4]);
 }else if(pairReady(s,i)){
  body+='<small>兩人好感各 +3（上限 100）・ 1 小時</small>'+d.answers.map((a,j)=>btn(a[0]+'<small>'+pairTokens[a[5]][1]+'</small>','join '+(10*i+j),'full duoChoice',!fits(s,1))).join('')+
   (!fits(s,1)?'<small>今天時間不夠，改天再見。</small>':planReminder(s,1));
 }
 return body+btn('回來訪簿','pairs','full');
}
function finishPair(s,i,j){
 const d=duets[i],a=d?.answers[j];
 if(!a||!pairOpen(s)||!pairReady(s,i)||!fits(s,1))return false;
 const item=pairTokens[a[5]][0];
 if(Number.isInteger(item))s.bag[item]+=2;else s[item]++;
 d.who.forEach(k=>befriend(s,k,3));
 (s.pairs??={})[i]={turn:s.turn,choice:j,temper:a[1]};
 s.pairs[i].temper=nature(s);
 s.history.push([9,d.title,a[0]+'。'+a[2],pairTokens[a[5]][1]],[faces[d.who[0]],d.title,a[3]]);
 advance(s,1);
 return true;
}
function pairMorning(s){
 for(const [id,r] of Object.entries(s.pairs||{})){
  if(r.turn!==s.turn-1)continue;
  const d=duets[id];event(s,faces[d.who[1]],d.title+'・隔天',d.answers[r.choice][4]);
 }
}
function pairGreeting(s,k){
 for(const [i,r] of Object.entries(s.pairs||{})){
  const d=duets[i],pos=d.who.indexOf(k);
  if(pos>=0&&s.turn>r.turn&&s.turn<=r.turn+3)return d.answers[r.choice][3+pos];
 }
 return '';
}
// Ordinary conversations use ids 0–13. These are optional one-time follow-ups.
const skillWords=[
 [2,'問燈塔下那條退潮的路','我只在海圖上畫了半條路。剩下半條，得兩個人一起走。','石階旁的海草朝西，妳也注意到了？'],
 [0,'葉梗的苦味要留多少？','一點點。得讓人記得自己曾經吃過苦，才知道後來那一口有多甜。','我試過妳說的火候了。苦味剛好。'],
 [1,'替洛恩算一筆回程的運費','妳把回程那格空著做什麼？……好。我會親自回來填。','運費我算過了。親自回來比較省。'],
 [3,'問小壯在替誰看門','風大的時候，門會自己響。我怕妳每次都以為有人回來，又白高興一回。','今天風小，門響一定是有人回來了。'],
 [0,'和米菈交換失敗的配方','妳連失敗的那幾頁也拿來了？那……我也把藏在抽屜裡的那本給妳。','今天又寫壞一頁。等妳來跟我換。'],
 [1,'替最後一爐麵包留張單子','原來也能把自己寫成客人。今天收店，我要買那個最漂亮的。','今天我挑了個杏仁最多的。付過錢了喔！'],
 [3,'問諾亞等誰來看星星','望遠鏡旁邊的椅子一直是空的。我還以為妳沒發現。','椅子擦過了。妳來了就坐。'],
 [2,'跟著阿湛看潮線','浪頭白了三次才撒網。以前有人教我，頭兩次要留給小魚回家。','昨晚我又等到第三個浪頭了。']
];
function skillButton(s,k){
 const [t,line]=skillWords[k];
 if(s.insights?.[k]!=null||growthTracks[t].score(s)<2)return '';
 return btn('✦ '+growthTracks[t].name+'　'+line+' · 15 分','insight '+k,'skillAsk',!fits(s,.25)||chatsToday(s,k)>=2);
}
function insight(s,k){
 if(!s?.trip||s.trip.invite||chat?.id!==k||s.queue.length||!skillWords[k]||!present(s,s.trip.place).includes(k)||
    !fits(s,.25)||chatsToday(s,k)>=2||s.insights?.[k]!=null)return false;
 const [t,title,answer]=skillWords[k];
 if(growthTracks[t].score(s)<2)return false;
 if(s.chatDays[k]!==s.turn){s.chatDays[k]=s.turn;s.chatCount[k]=0;s.chatUsed[k]=[]}
 s.chatCount[k]++;
 (s.insights??={})[k]=s.turn;
 s.trip.actor=k;delete s.trip.scripted;delete s.trip.length;chat=null;
 const gained=befriend(s,k,5);
 s.history.push([9,'專長對話',title]);
 event(s,faces[k],title,answer,'好感 +'+gained);
 advance(s,.25);
 return true;
}
function talentJournal(s){
 return '<details class="journal"><summary>專長對話　'+Object.keys(s.insights||{}).length+' / 8</summary>'+
  skillWords.map(([t,q,a],k)=>{
   const known=s.insights?.[k]!=null,track=growthTracks[t];
   return duetFace(k,known?'「'+a+'」':track.score(s)>=2?'✦ '+q+'<br><small>'+schedule(k)+'</small>':'還差 '+(2-track.score(s))+' 點'+track.name);
  }).join('')+'</details>';
}
function closeFriend(s,k){
 if(s.insights?.[k]===s.turn-1)return skillWords[k][3];
 const seen=pairGreeting(s,k);if(seen)return seen;
 if(s.oldPage&&(s.turn+k)%5===0)return returningLines[k];
 if(nature(s)!=null&&(s.turn+k)%7===1&&hearts(s,k)>=2){
  return traitGreetings[k][nature(s)];
 }
 return '';
}
const traitGreetings=[
 ['我今天有跟人換班。記得妳說過，不用每次都一個人。','我把值班表抄了兩份，不信妳看。','妳又想知道塔頂有多高了？','等妳開第二間店，我得多點一盞燈。'],
 ['連路邊的草也分到妳一口水呀。','花期記得比我的月曆還準。','想看種子裡面？拿這一顆。','妳想種一整片花田？婆婆幫妳留種。'],
 ['妳替我留的位子，今天也空著嗎？','我的貨單有妳一道筆跡，算錯都難。','又要我畫一張沒走過的航線？','下一艘船上，給妳空兩箱。'],
 ['別光顧著問人家吃了沒。妳呢？','帳對過三次了。魚乾那筆我沒動。','妳去翻那個櫃子。我在外面把風。','先說好。分店店長也是我。'],
 ['妳一遞手帕，我反而想哭了。','火候我都記了。妳也太會盯秒針。','怎麼又帶了一把沒見過的草來？','妳敢報名，我就敢跟妳比。'],
 ['那一爐小麵包，我也學妳留了一份。','我照妳的順序揉，今天全都一樣大。','妳想聽聽麵糰發起來的聲音嗎？','下一爐，我們送到島上好不好？'],
 ['妳輕輕關門的聲音，我認得。','妳連誤差都替我圈起來了。','今晚那一顆，還沒有名字。','有天我們把星圖掛到每一艘船上。'],
 ['妳手上也有傷。藥自己留一點。','妳算的風向，又中了。','想知道網裡有什麼？先把袖子捲起來。','今天這網大的，幫妳留了。']
];
