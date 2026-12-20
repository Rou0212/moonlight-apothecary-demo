// All four talents come from durable accomplishments, never time spent in a menu.
// This also gives an old save its full credit when the journal opens.
const growthTracks=[
 {name:'調藥',icon:7,panel:'lab',task:'發現隱藏香調',gift:'聞香辨料',title:'月光調香師',
  score:aromaCount,cap:handNotes.filter(Boolean).length,hint:growthAroma,
  cat:'「一揭鍋蓋，妳連誰家的薄荷都聞得出來。」'},
 {name:'經營',icon:0,panel:'shop',task:'交月單或大型委託',gift:'預看跌價',title:'港口商人',
  score:s=>s.orders+s.completed,cap:24,hint:growthPrice,
  cat:'「我還沒翻到那一頁，妳就知道該補什麼貨了。」'},
 {name:'探索',icon:6,panel:'fields',task:'初採限定材料或集章',gift:'採集預報',title:'星海採集家',
  score:s=>foundCount(s)+stampCount(s),cap:wilds.length+Object.keys(districts).length,hint:growthField,
  cat:'「妳鞋底那點泥，我在地圖上都找不到。」'},
 {name:'共感',icon:8,panel:'paths',task:'讀完新的夥伴章節',gift:'讀懂心意',title:'霧汐鎮的守護者',
  score:s=>s.bonds.reduce((total,n)=>total+n,0),cap:routes.flat().length,hint:growthHeart,
  cat:'「妳還記得他們隨口說過的事。那我的魚乾呢？」'}
];
function growthProfile(s){
 const scores=growthTracks.map(t=>t.score(s));
 // Compare proportions instead of raw totals. A tie earns its own title.
 const rates=scores.map((n,i)=>n/growthTracks[i].cap),high=Math.max(...rates);
 const lead=rates.indexOf(high);
 if(!scores.some(n=>n>=2))return {scores,title:'見習魔女',cat:'「先把今天最想做的那件事做好。鍋子我顧。」'};
 if(rates.lastIndexOf(high)!==lead)return {scores,title:'百味魔女',cat:'「到底哪件事才是妳的本行？算了，明天都陪妳去。」'};
 return {scores,...growthTracks[lead]};
}
function growthAroma(s){
 const list=handNotes.flatMap((note,i)=>note&&recipeReady(s,i)&&!hasAroma(s,i)?[i]:[]);
 if(!list.length)return aromaCount(s)===growthTracks[0].cap?'每一種香調都有了名字。':'學會新配方後，再聞聞鍋裡的香氣吧。';
 const i=list.find(k=>!missing(s,k).length)??list[0];
 const [first,grind]=handTargets(s,i);
 return '手作'+recipes[i][0]+'，先放'+ingredients[first][0]+'，再試試'+grindNames[grind]+'。';
}
function growthPrice(s){
 const shelf=s.stock.flatMap((_,i)=>sellable(s,i)?[i]:[]);
 if(!shelf.length)return '架上沒有可售藥水。先備貨，再來看看售價會怎麼變。';
 // Use current pricing, trend and reservations. Never record a real sale in a preview.
 const i=shelf.sort((a,b)=>glutFactor(s,a)-glutFactor(s,b)||sellable(s,b)-sellable(s,a))[0];
 const first=priceOf(s,i),name=recipes[i][0],n=Math.min(3,sellable(s,i));
 const future={...s,glut:s.glut.slice()};
 if(s.turn+1<yearDays&&day(s)!==7&&glutFactor(s,i)<.95){
  future.glut[i]*=.7;
  return name+'今天先撤下，若定價不變，明早每瓶 '+first+' → '+priceOf(future,i)+' 幣。';
 }
 if(n===1)return name+'只剩一瓶可售，今天掛牌 '+first+' 幣。';
 future.glut[i]=(s.glut[i]||0)+n-1;
 return name+'若連賣 '+n+' 瓶，首瓶 '+first+' 幣，第 '+n+' 瓶 '+priceOf(future,i)+' 幣。';
}
function growthField(s){
 // Forecast a feasible departure, including both walks and the hour of gathering.
 // Check the game's own weather, daylight and tide predicates at arrival.
 for(let turn=s.turn;turn<Math.min(yearDays,s.turn+4);turn++){
  for(let depart=turn===s.turn?s.hour:9;depart<=19;depart+=.25){
   for(const [id,[name,,p,,test]] of wilds.entries()){
    if(s.specimens?.[id]||depart+2*travel[p]+1>21)continue;
    const candidate={turn,hour:depart+travel[p],trip:{place:p,cave:p===7&&id===3}};
    if(test(candidate)){
     const date=turn===s.turn?'今天':month(candidate)+' 月 '+day(candidate)+' 日';
     const place=candidate.trip.cave?'月影海岸的鳥居後':places[p];
     return date+' '+clock(depart)+' 出發，'+clock(candidate.hour)+' 到'+place+'採'+name+'。';
    }
   }
  }
 }
 return foundCount(s)===wilds.length?'採集簿已滿。下回想拿哪一種調花草露？':'這幾天找不到新材料，沿路蓋幾枚章吧。';
}
function growthHeart(s){
 // An ordinary visit lets us hand over a gift. A booked story visit does not.
 const candidates=[];
 for(const [route,k] of actors.entries()){
  const stage=s.bonds[route],n=s.affinity[k];
  if(s.gifted[k]===month(s)||n>=100)continue;
  const next=milestones[required[stage]-1]||0;
  const gap=next-n;
  const item=giftItem(s,k);
  const i=item??favorite[k].find(j=>recipeReady(s,j));
  if(i==null)continue;
  const weight=(item!=null?4:0)+(gap>0&&gap<=12?2:gap>0?1:0);
  candidates.push({k,i,weight,gap,ready:item!=null});
 }
 const friend=candidates.sort((a,b)=>b.weight-a.weight)[0];
 if(!friend)return '今天把藥留給客人吧。朋友們更想聽妳聊聊近況。';
 const {k,i,gap,ready}=friend;
 const gift=ready?'手邊有一瓶可以帶去。':reserved(s,i)?'別忘了先補貨，手邊的都留給訂單了。':'要留一瓶嗎？';
 return people[k].name+'喜歡'+recipes[i][0]+'。'+(gap>0&&gap<=12&&ready?'出門送一瓶，就夠下一章的好感了。':gift);
}
function growthHint(s,panel){
 const t=growthTracks.find(t=>t.panel===panel);
 if(!t||!s||s.turn>=yearDays||s.trip||t.score(s)<2)return '';
 return '<aside class="growthClue"><b>✦ '+t.gift+'</b> '+t.hint(s)+'</aside>';
}
function growthButton(s){
 return btn('<span>✦ 澄露的成長手記</span><span>'+growthProfile(s).title+' ›</span>','growth','full growthLink');
}
function growthPage(s){
 const profile=growthProfile(s);
 return '<section class="growthBook"><div class="growthHead">'+portrait(3,'record')+
  '<div><b>'+profile.title+'</b><div>'+profile.cat+'</div></div></div>'+
  '<small>每項累積 2 點可得到提示。年底依完成比例最高的專長留下稱號。</small>'+
  growthTracks.map((t,i)=>{
   const n=profile.scores[i],open=n>=2;
   return '<div class="growthTrack">'+tile(t.icon,38)+'<div><div class="growthLabel"><b>'+t.name+'</b><span>'+n+' / '+t.cap+'</span></div>'+
    '<progress max="'+t.cap+'" value="'+n+'" aria-label="'+t.name+'"></progress>'+
    '<small>'+t.task+' ＋1</small></div>'+
    btn(t.gift+' ›<small>'+(open?'查看提示':'還差 '+(2-n)+' 點')+'</small>',t.panel,open?'green':'')+'</div>';
  }).join('')+'<small>並列第一可獲得「百味魔女」。稱號不影響和誰一起拆信。</small>'+
  btn('回手帳','book','full')+'</section>';
}
function growthDusk(s){
 if(!s.lastDay)return '';
 if(s.turn===1)return '<small>✦ 翻翻手帳，看看澄露今天學會了什麼。</small>';
 if(s.lastDay.day!==7||s.turn===yearDays)return '';
 return '<small>✦ 月末手記　'+growthProfile(s).title+'</small>';
}
// The second half of a keepsake belongs to the companion chosen at the end.
// The lost-shop ending must work on the road, too.
const growthAfter=[
 '推車的第二個抽屜，剛好放得下這本手記。',
 '我把新門牌翻到背面，把這句話刻了上去。',
 '小壯用爪子按住書角。「寫完了？飯都要涼了。」',
 '嶼禾讀完，拿燈塔章蓋了個歪歪的句號。',
 '蒔婆婆拿一朵藍花，壓在寫完的那一頁。',
 '小滿號起錨時，大家在頁尾各留了一個名字。',
 '菲菲說她也寫了。她的那一頁，聞得到奶油香。',
 '洛恩從下一個港口，寄回了一段續篇。',
 '米菈在頁邊補了一行。「下次換我記，妳試喝。」',
 '諾亞替那晚畫了張星圖，正好放在扉頁。',
 '阿湛幫我穿了條藍繩。往後翻到這裡，就能找到岸。'
];
function growthFinale(s){
 if(s.ending==null)return '';
 const profile=growthProfile(s);
 const lines={lab:'今年，我學會把一段回家的路，裝進小小的瓶子裡。',
  shop:'每次聽見門鈴，我都能猜到，來的人今天想帶走哪一瓶。',
  fields:'我畫了張新地圖。最細的那條線，是我想再走一次的小路。',
  paths:'好多話，都是我把藥收起來、坐下來以後，才聽見的。'};
 const verse=lines[profile.panel]||(profile.title==='百味魔女'?'這一年的味道有好多種。我替每一種都留了一個小瓶子。':'下一頁還是空的。我先寫下了明天想做的第一件事。');
 return '<section class="growthEnd"><b>澄露的手記　✦　'+profile.title+'</b><div>'+verse+growthAfter[s.ending]+'</div></section>';
}

// Each fair poses a small question. Both answers are open even to a beginner.
// Record the talent as it was on entry, so training later cannot rewrite a memory.
const fairQuestions={
 4:{prompt:'花環還缺一小角，孩子們把最後一截緞帶交給妳。要掛什麼？',entries:[
  [2,'繫一包種子，留給明年','春芽章',1,'那孩子把種子分給整條街，說明年要編個能繞鎮子一圈的花環。','妳畫的日照圖貼在窗邊，連最小的孩子都找得到播種的位置。'],
  [3,'替沒來的人留個蝴蝶結','等候章',5,'最後抵港的那個水手，在結上綁了一顆貝殼。他說他趕上了。','妳把結打得低了些，他的小女兒踮腳就能摸到。']
 ]},
 7:{prompt:'夏夜燈會還剩一張燈紙。最後一盞，要替誰點？',entries:[
  [1,'替忙到散場的攤販點燈','晚市章',2,'收攤後，大家把剩下的點心擺在燈下。這桌人第一次一起吃飯。','妳把攤位表翻過來當菜單，每人都在上頭簽了名。'],
  [3,'替不敢許願的人留盞空燈','悄悄話章',6,'我沒寫名字，只畫了一顆星。隔天，旁邊多了一顆。','妳把筆拴在背光的那一面，真的沒人看見我寫。']
 ]},
 10:{prompt:'豐收市集開鍋了。鎮民要選一份最想帶上船的秋天。',entries:[
  [0,'把鍋邊的香氣封進小瓶','暖湯章',7,'海上風很大。我一拔開瓶塞，耳邊居然又聽見了湯勺碰鍋的聲音。','妳留下那一丁點焦香，跟我家鍋底的味道一樣。'],
  [1,'把收成裝成兩人份的交換袋','分享章',3,'我拿一包魚乾換了兩顆橘子。別看我，另一顆是妳的。','妳連不識字的客人都想到了。袋子上的魚是我畫的。']
 ]},
 12:{prompt:'霧夜裡，藥房的窗子快看不清了。要留什麼記號讓人找得到門？',entries:[
  [2,'沿回家的石階繫上鈴鐺','引路章',0,'我從塔下走到門口，一共聽見十三聲。有一聲是小壯。','妳連漲潮會淹過的那兩階都特地繞開了。'],
  [0,'讓橘皮與薄荷的香氣飄出窗','歸香章',4,'別家都點燈，只有妳家聞得到。我走過兩次，第二次是故意的。','先聞見薄荷，拐彎才是橘香。這個順序，我記住了。']
 ]}
};
function fairToday(s){
 if(!s||s.trip||s.closing||s.queue.length||s.ending!=null||s.hour<9||s.hour>=21)return;
 const f=festival(s);
 if(f&&fairQuestions[f.m])return f;
}
function fairEntry(s){
 const f=fairToday(s);
 return f?btn('✦ '+f.title+'　'+(s.fairReviews?.[f.m]?'看鎮民的評語':'參加節慶評選')+' ›','review','full fairLink'):'';
}
function fairSubmit(s,i){
 const f=fairToday(s);
 if(!f||s.fairReviews?.[f.m]||!Number.isInteger(i))return false;
 const entry=fairQuestions[f.m].entries[i];
 if(!entry)return false;
 (s.fairReviews??={})[f.m]={choice:i,honed:growthTracks[entry[0]].score(s)>=2};
 return true;
}
function fairReceipt(s,f){
 const result=s.fairReviews?.[f.m],entry=fairQuestions[f.m].entries[result?.choice];
 if(!entry)return '';
 const [track,label,seal,judge,quote,extra]=entry;
 return '<article class="fairMemo"><div>'+portrait(judge,'record')+'<div><b>'+f.title+' · '+seal+'</b><small>'+label+'</small></div></div>'+
  '<p>'+people[judge].name+'「'+quote+'」</p>'+(result.honed?'<small>✦ '+growthTracks[track].name+'　'+extra+'</small>':'')+'</article>';
}
function fairPage(s){
 const f=fairToday(s),back=btn('回手帳','book','full');
 if(!f)return '<p>節慶當天，記得到藥房門口看看今年的題目。</p>'+back;
 const receipt=fairReceipt(s,f);
 if(receipt)return receipt+'<small>評選章已收進手帳。</small>'+back;
 const question=fairQuestions[f.m];
 return '<div class="growthHead">'+tile(f.k,48,true)+'<div><b>'+f.title+'</b><div>'+question.prompt+'</div></div></div>'+
  '<div class="fairChoices">'+question.entries.map(([track,label],i)=>{
   const t=growthTracks[track],honed=t.score(s)>=2;
   return btn('<span>'+label+'</span><small>'+t.name+(honed?' ✦ 拿手':'')+' ›</small>','fairSubmit '+i);
  }).join('')+'</div><small>今天選一次，不花時間和材料。用拿手的專長，會多收到一句悄悄話。</small>'+back;
}
function fairMementos(s){
 const cards=fairs.map(f=>fairReceipt(s,f)).filter(Boolean);
 return cards.length?'<details class="journal"><summary>鎮民評選章　'+cards.length+' / '+fairs.length+'</summary>'+cards.join('')+'</details>':'';
}
