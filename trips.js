const landscapes=['harbor','beacon','woods','doorway','bakery','observatory','violet','shore','island'];
const people=[
 {name:names[4],role:'守塔人',hello:['第一班船剛出港。妳要一起升旗嗎？','這個台階曬得剛剛好，來坐一下。','妳也睡不著嗎？陪我數一圈燈吧。'],
  topics:[['今天海上有幾艘船？','十二艘。妳看，最小的那一點是漁火。咦……它旁邊怎麼又亮了一點？'],['要幫忙擦燈嗎？','好啊，妳擦左邊，我擦右邊。等我們在中間碰頭，就可以去吃橘子了。']]},
 {name:names[5],role:'採藥人',hello:['慢慢走，鞋尖上還沾著早露呢。','來，坐婆婆身邊。這兒的樹蔭最涼快。','別急著點燈，等一下，整片草地會自己亮起來。'],
  topics:[['怎麼認出夜露菇？','看傘底，像縫了一圈小月亮的就是。別跟紅色的那種弄混啦。'],['這座橋是誰蓋的？','我和老伴呀。他鋸木頭，我扶梯子。橋修好那天，他走了七趟才敢過來牽我的手。']]},
 {name:'洛恩',role:'旅行商人',hello:['早安，船一靠岸，我就幫妳留了一罐好蜜。','我這指南針今天又鬧脾氣了。','天黑了，妳看得見海上那條銀色的路嗎？'],
  topics:[['指南針怎麼了？','指著妳的藥房不肯動。我猜它也聞到了鍋底那點焦糖味。'],['上次去了哪裡？','一座用貝殼寄信的小島。把貝殼貼在耳邊，還聽得見寄信的人在笑。']]},
 {name:names[3],role:'藥房代理店長',hello:['這麼早叫我出門，魚乾最好有兩份。','我在顧攤。眼睛閉起來也能顧。','我沒有在等妳。我只是在這裡坐得比較久。'],
  topics:[['陪我逛一圈？','可以。先去魚攤，再去魚攤，最後繞回魚攤。路線我都排好了。'],['圍巾歪了，幫你綁？','……只准綁一次。上次那個蝴蝶結，整條街的海鷗都在笑。']]},
 {name:'米菈',role:'紫羅蘭藥舖的藥師',hello:['我來找第一朵開的晚香花。妳也起得真早。','妳的袖口沾到花粉了。別動，我幫妳撥掉。','今晚的螢火蟲比我的試藥瓶還亮。'],
  topics:[['要比試煉藥嗎？','好啊，同一把薄荷，妳做晴橙露，我做涼風飲。請小壯當裁判……等等，牠只喝魚湯吧？'],['妳怎麼不怕失敗？','誰說我不怕？我把第一個燒黑的鍋子留著。每次看到它，就知道自己進步了多少。']]},
 {name:'菲菲',role:'麥香麵包店的麵包師',hello:['早安！第一爐剛好出爐，猜猜今天包了什麼？','我送完麵包啦。要不要掰一半一起吃？','最後一顆還熱著，特地藏在籃子底下給妳的。'],
  topics:[['今天烤了什麼？','蜜橙小船！兩片杏仁當帆。剛剛有隻黑貓把帆舔走了，剩一排小木盆。'],['最近有什麼消息？','每天門縫裡都多一張訂單，寫著「送到第十三盞燈下」。可我沿著碼頭只數到十二盞。']]},
 {name:'諾亞',role:'星月研究所的學者',hello:['啊，早安。原來我看了一整晚的星圖。','我正在量塔影的長度，能借妳的影子比一下嗎？','妳來得正好，今晚的星星比圖上多一顆。'],
  topics:[['在找哪一顆星？','會跟著船走的那一顆。昨晚我追了半天，才發現是嶼禾提著燈在巡岸。'],['有看到你的眼鏡嗎？','我找了好久！……就在我臉上？咳，這件事請別寫進手帳。']]},
 {name:'阿湛',role:'港口漁夫',hello:['早啊。小聲點，魚還在睡。……嗯，我也是。','妳來得正好。幫我看一下浮標，我要翻個身。','今晚的魚特別有耐心。兩個鐘頭了，我們誰都沒動。'],
  topics:[['今天撈到什麼？',''],['肌肉怎麼練的？','每天扛六箱魚上岸。後來嫌跑六趟太累，就改成一次扛三箱。……怎麼越偷懶，袖子越緊？']]}
];
const newTopics=[[["燈塔的鐘聲","那是給返航的船聽的。妳來敲一次吧，聲音很遠。"],["午餐吃了嗎","一顆橘子。另一顆留在窗台給妳。"],["修燈的工具","這柄小刷子是父親留下的。握柄已經被我磨亮了。"],["休假想去哪","我想坐一趟不用值班的船。"],["海上的信號","兩長一短，是平安抵達。"],["今天的風","風往鎮上吹，回港的船會順利些。"],["害怕黑暗嗎","小時候怕。後來發現燈是為別人點的，反而沒那麼怕了。"],["帶點熱茶來","謝謝。上次的茶喝完，我終於睡了半晚。"],["霧天看得見嗎","今天要多留一盞備用燈。"],["一起看夕陽","再數完這幾盞，妳就陪我坐一下。"],["下雨要小心","石階很滑，走內側。"],["今年的願望","大家能平安回港，妳的藥房也能長久開著。"]],[["怎麼照顧新芽","根要留著，明年它還會回來。"],["午睡的好地方","橋邊那棵樹，風剛剛好。"],["以前種過什麼","曾經滿院都是藍花，老伴總嫌花比菜還多。"],["採藥籃借妳","真貼心。我這把老骨頭今天好像也輕了些。"],["可以交換種子嗎","一包給妳，一包留給來年的春天。"],["林子有什麼變了","孩子，季節先藏在樹皮和泥土裡。"],["採藥時要注意什麼","留一半給林子，也留一半給下一個人。"],["年輕時的故事","我第一次煮藥，鍋裡連婆婆送的湯匙都煮進去了。"],["雨後的蘑菇","雨水剛退，翻開葉片看看。"],["今天的草木聞起來","妳把眼睛閉起來，試試看能不能認出薄荷。"],["雪下的根","雪像被子，底下的小芽還在睡。"],["來年想種什麼","妳替我想個名字，我就把花種在門邊。"]],[["指南針的新方向","它似乎不指北方，只指我想去的地方。"],["今天帶了什麼","一罐海島蜂蜜。別讓小壯拿去黏魚乾。"],["下次要去哪座島","據說那兒的潮水會把信帶回原址。"],["旅途的食物","把鹽糖分成幾小袋，路上遇到朋友就給一包。"],["有沒有故鄉","每次走進這個港口，我都覺得離家近了。"],["行囊裡的紀念品","只有一塊磨得發亮的小石頭，是弟弟給的。"],["想留在鎮上嗎","偶爾想。尤其聞到妳鍋裡的橘香。"],["分享一張船票","先留著，哪天想出海就來找我。"],["雨天的航程","今早船晚了，我在碼頭多喝了兩杯茶。"],["港口的夜色","在外海看過很多燈，還是這一排最親切。"],["起霧怎麼認路","聽鐘聲，然後慢慢走。"],["最想寄出的信","一封不用寄地址也能到家的信。"]],[["今天有魚乾嗎","沒有？那本店今天的氣氛很難救。"],["摸摸你的頭","唔。三秒。不要得寸進尺。"],["你的紅圍巾","妳敢把它送去洗，我就坐在洗衣籃裡。"],["店長今天忙什麼","已完成監督窗台、監督魚罐、監督午睡。"],["最喜歡的窗台","靠海那一格。中午有陽光，誰也別想搶。"],["想一起吃飯嗎","如果是魚，我可以考慮陪妳。"],["幫我顧藥鍋","我會盯著。糊掉之前再叫妳，可能。"],["小貓的小習慣","每次睡覺都轉三圈。妳不要一直觀察我。"],["雨天的圍巾","都濕了。下回妳負責撐傘。"],["海風吹得好大","過來一點。不是我冷，是妳要被吹走了。"],["下雪想去哪","妳的被窩。這不是問句。"],["今年的願望","希望藥房永遠有一個不用上鎖的窗台。"]],[["失敗的鍋子","要不要看？我拿它種了三盆薄荷，完全不浪費。"],["新配方的顏色","淡紫就好，太深代表火候過了。"],["怎麼控制火候","等第一個泡泡，再慢慢轉小火。"],["今天比不比","今天投降，我想好好吃頓午餐。"],["關於以前的師父","她總說煮藥的手不可急，等香味先開口。"],["妳最喜歡哪一味","晚香花。它在夜裡才肯露出香氣。"],["一起試新配方","好啊，妳測溫度，我記下氣泡的樣子。"],["藥舖的架子","最上層那一排空瓶，是特地留給新發現的。"],["雨天的火候","潮氣重，要把火稍微挑高一點。"],["今晚留燈嗎","留著。有人深夜來找藥，才知道這裡還開著。"],["雪季的藥草","先把草葉晾乾，別急著磨碎。"],["未來的藥房","我想做一本大家都能讀懂的配方簿。"]],[["杏仁帆怎麼做","要斜著插，烤好才像被海風吹起。"],["分一半給我嗎","當然！妳不問我也會留一半。"],["第一爐的鐘聲","麵包店的鐘一響，整個港口都知道早上到了。"],["想學烤麵包","我教妳揉麵團，妳教我煮薄荷糖好不好？"],["新口味試吃","橘皮加了一點鹽，像早晨的海風。"],["忙到幾點","最後一爐烤完就休息，窗邊已經留了妳的位置。"],["紙船的故事","我一直留著那張紙。現在看著它，心裡暖暖的。"],["店裡的空瓷碟","我每天擦一次，等有人回來領麵包。"],["下雨的早餐","來一塊熱麵包吧，雨天也能有小太陽。"],["黃昏想吃什麼","最後一個麵包掰成兩半，吃完再回家。"],["冬天的肉桂香","烤箱一開，手就不冷了。"],["想做的麵包","一個大大的月亮，好讓大家一起分。"]],[["今天的星圖","妳看這一點，比昨天亮了些。"],["眼鏡又忘了嗎","沒有！……等等，妳說的哪一副？"],["星圖怎麼保存","用月光貝研成墨，遇水才不會褪色。"],["要不要休息","再畫一條線就好。真的只有一條。"],["父親教過的航線","他說抬頭找不到星星時，也可以低頭看海。"],["研究所的窗戶","靠北那扇特地留著，冬天能看見最清楚的星群。"],["借我看看望遠鏡","小心，這是我剛擦過的鏡片。"],["一顆多出來的星","它總在燈熄滅的時候出現，我還沒找到原因。"],["雨天怎麼觀星","先畫下雲的移動，等雲縫出現。"],["傍晚的天空","還有一些沒畫完的光，妳要一起看嗎？"],["雪天的星圖","雪反射的光很亮，今天適合整理舊筆記。"],["研究的願望","每個迷路的人都能找到一顆自己的星。"]],[["藍繩怎麼打結","這個叫回家結，拉一下就開，浪再大也不散。"],["今天釣到大魚嗎","釣到一條很大的夢。魚還在海裡。"],["手臂好壯","扛魚箱不用跑那麼多趟嘛。"],["午餐是什麼","我帶了兩顆飯糰。妳拿一個，我可以少吃一口。"],["怎麼看潮水","看石頭上的濕痕，比看我的手錶準。"],["這艘船是你的嗎","我自己修的。除了漏水以外，非常完美。"],["老家的故事","媽媽總在門口等，藍繩一出現就知道我回來了。"],["休息也能抓魚嗎","只要魚願意幫忙，一切都好說。"],["雨天的魚網","魚網比我還濕，先掛一會兒。"],["傍晚要收網了嗎","再等五分鐘。魚和我都有點捨不得走。"],["雪天還出海嗎","今天不出船，幫妳找點港邊的材料。"],["今年想做什麼","修一張能躺著釣魚的椅子。"]]];
for(const [k,list] of newTopics.entries())people[k].topics.push(...list);
function dailyTopics(s,k){
 if(s.topicDay[k]===s.turn&&s.topicOffers[k])return s.topicOffers[k];
 const pool=people[k].topics.flatMap((_,j)=>j===0&&k===fisher?[]:j===10&&weather(s)!=='雨'?[]:j===12&&!(['霧','雪'].includes(weather(s)))?[]:j===11&&phase(s.hour)!==2?[]:[j]);
 const recent=s.recentTalk[k]||[],pivot=(s.turn*3+k*5)%pool.length;
 const rotated=pool.slice(pivot).concat(pool.slice(0,pivot));
 const used=s.chatDays[k]===s.turn?s.chatUsed[k]||[]:[];
 const choose=rotated.filter(j=>!recent.includes(j)&&!used.includes(j));
 s.topicDay[k]=s.turn;return s.topicOffers[k]=choose.concat(rotated.filter(j=>!choose.includes(j)&&!used.includes(j))).slice(0,2);
}
const callbacks=[
 ['昨夜我又數了一次。第十三盞燈看來也在等我們點名。','今天我先把右半邊擦好了。左半邊還留給妳呢。'],
 ['這朵傘底的小月亮，和我上次教妳認的一樣吧？','上回說完那座橋的事，我也去走了七趟。還是很想他。'],
 ['這回我用布包住了指南針。妳一來，它又在口袋裡打轉了。','妳聽，是那座小島寄來的笑聲。我特地留了這枚貝殼給妳。'],
 ['今天走新路線。從魚攤的另一邊開始。','上次妳綁的圍巾還沒鬆。……我沒有特地護著那個結。'],
 ['我帶了兩把薄荷。今天就比一場？','我把那口燒黑的鍋洗乾淨了。正好拿來種薄荷。'],
 ['這次我多烤了一片杏仁帆。噓，別讓小壯知道。','第十三盞燈的訂單，我一直用妳給的空瓶收著。'],
 ['今天我先確認過，嶼禾的提燈在塔裡。這回真的是星星。','我給眼鏡繫了條繩子。妳看，它這次就在……啊，又戴著了。'],
 ['我把網留在老地方了。妳要不要看看，今天海裡又送了什麼來？','我把袖子剪掉了。這樣下個月就不用再買新衣服。']
];
const catchLines={
 first:'魚一條也沒釣到，倒是撈了瓶潮眠藻。送妳吧。鍋子快燒焦時放一片，連火都會打瞌睡。',
 gift:'這簇潮眠藻剛好纏在我的浮標上。喏，給妳。讓它去妳的鍋裡睡吧。',
 empty:'半隻拖鞋。另一半要是明天也撈上來，我就有新鞋了。',
 again:'今天的網已經收過啦。來，箱子分妳一半，一起等明天。'
};
const kelpIcon='<img class="kelpIcon" alt="" src="assets/kelp.webp">';
let chat=null;
const portrait=(k,extra='')=>k===fisher?'<span class="headshot fisherFace '+extra+'"></span>':'<span class="headshot '+extra+'" style="background-position:'+k*100/6+'% 50%"></span>';
function faceIcon(face,size=48){
 if(face===narrator||face===child)return '<span class="taleMark" aria-hidden="true">'+(face===child?'孩子':'旁白')+'</span>';
 if(face===9)return '<span class="tile calm" style="--sz:'+size+'px"></span>';
 if(face===3||face>=6)return portrait(faces.indexOf(face),'record');
 return tile(face,size);
}
const dateLine=s=>month(s)+' 月 '+day(s)+' 日　'+clock(s.hour);
const projected=(s,i)=>({...s,hour:s.hour+travel[i]});
const goods=i=>findsAt(i).map(k=>ingredients[k][0]).join('、');
const companions=i=>actors[i];
function locationHint(s,k){
 const place=shifts[phase(s.hour)].findIndex(group=>group.includes(k));
 if(place>=0)return '現在在'+places[place];
 for(let j=1;j<=2;j++){
  const t=(phase(s.hour)+j)%3,loc=shifts[t].findIndex(group=>group.includes(k));
  if(loc>=0)return s.turn===83&&phase(s.hour)+j>=3?'本年度已離開':(phase(s.hour)+j>=3?'明日':'')+slots[t]+'在'+places[loc];
 }
}
function schedule(k){
 const locations=shifts.map(groups=>groups.findIndex(group=>group.includes(k)));
 if(locations[0]>=0&&locations.every(location=>location===locations[0]))return '全天・'+places[locations[0]];
 return locations.flatMap((location,t)=>location<0?[]:[slots[t]+'・'+places[location]]).join('<br>');
}
const heartBar=(s,k)=>'<span class="heartBar" aria-label="好感 '+hearts(s,k)+' 顆心"><b>'+'♥'.repeat(hearts(s,k))+'</b>'+'♡'.repeat(5-hearts(s,k))+'</span>';
function meetingLabel(s,i){
 const stage=s.bonds[i],step=routes[i][stage];
 return step?storyPlace(step[2])+'・'+(i===0?'下午或傍晚':periodName(step[3])):'';
}
function routeHint(s,i){
 const stage=s.bonds[i],k=actors[i],step=routes[i][stage];
 if(!step)return '全章完成・還清後可一起拆信';
 const gap=stage?milestones[required[stage]-1]-s.affinity[k]:0;
 return '〈'+step[1]+'〉'+step[0]+' 月起<br>'+meetingLabel(s,i)+(gap>0?'<br>還差 '+gap+' 點好感':'');
}
function pathsPage(s,inBook=false){
 const list=actors.map((k,i)=>{
  const stage=s.bonds[i],ap=appointment(s,i);
  const chosen=s.paths?.[i]?.[1];
  const detail=chosen==null?'':'<div class="savedPath">'+routes[i][1][5][chosen].label+'</div>';
  const info='喜歡 '+favorite[k].map(j=>recipes[j][0]).join('、')+(s.gifted[k]===month(s)?'・已送禮':'')+'<br>'+schedule(k);
  const letter=s.letterDay?.[i]<s.turn&&noteText(s,i);
  const [track,question,answer]=skillWords[k];
  const insightLine=s.insights?.[k]!=null?answer:growthTracks[track].score(s)>=2?question:'';
  const title=people[k].name+'　'+routeTitles[i];
  const time=ap?.ok?(ap.wait?'等 '+ap.wait+'h・':'')+clock(ap.start)+' 見面 → '+clock(ap.end)+' 回店'+(ap.extra?'<br>多陪 2h，最晚 '+clock(ap.latest)+' 出發':''):ap?'今天已錯過':'';
  return {i,rank:ap?.ok?(ap.wait?1:0):stage===3?4:ap?2:3,html:
   '<article class="thread">'+row(portrait(k,'record'),title,heartBar(s,k)+'　'+stage+' / 3 章<br>'+info)+
   '<div>'+routeHint(s,i)+'</div>'+detail+(insightLine?'<details><summary>專長對話</summary><p>'+insightLine+'</p></details>':'')+(time?'<small>'+time+'</small>':'')+
   '<div class="threadTools">'+(ap?.ok?btn(ap.wait?'等候並赴約':'現在赴約','attend '+i,'green'):stage<3?btn('查看地圖','map'):'')+
   (stage?btn('重讀故事','reread '+i):'')+(k===fisher?btn('人物誌','fisher'):'')+(letter?btn('窗邊的便條','letters '+i):'')+'</div></article>'};
 });
 return '<div class="outingNote"><b>'+dateLine(s)+'</b><span>每章 🕐 1h　🪙 200</span><small>🕐 等候及往返另計</small></div>'+
 list.sort((a,b)=>a.rank-b.rank).map(x=>x.html).join('')+(inBook?'':btn('回手帳','book','full'));
}
function readPath(s,i){
 return btn('‹ 回到同行的人','paths')+routes[i].slice(0,s.bonds[i]).map(([,title],stage)=>{
  const chosen=s.paths?.[i]?.[stage];
  const lines=s.history.filter(r=>r[1]===title);
  const text=lines.map(([face,,line])=>{
   const [,words]=readMood(line);
   const illustration=artImage(pictureFor([face,title,line]));
   return illustration+'<p class="memoryLine '+(face===narrator?'setting':'')+'">'+(face===narrator?'':'<b>'+names[face]+'</b>　')+words+'</p>';
  }).join('');
  return '<details class="chapterRead" '+(stage===s.bonds[i]-1?'open':'')+'><summary>第 '+(stage+1)+' 章　'+title+'</summary>'+
   (chosen==null?'':'<div class="savedPath">'+routes[i][stage][5][chosen].label+'</div>')+(text||'舊存檔未收錄這一章的逐句對話。')+'</details>';
 }).join('');
}
const giftThanks=[
 '今晚，也許我能一覺睡到第一班船進港。','這林子裡悶得很，正好！來，妳也喝一口。','這瓶潮音蜜，夠我在海上聽一路的歌了。','……橘子味的。留給我，妳不准分給海鷗。','有了霧行水，下回就能早點到林子裡採花。','把它擱在櫥窗裡，晚歸的人也能看見麵包店。','拾光墨！我終於能讀那張舊星圖了。','海風都裝好了？那我可以在這裡多躺一會兒了。'
];
const haulNote=(s,i)=>goods(i)+' 各 '+haul[i]+' 份'+(i===2&&s.bonds[2]?'、薄荷 +1':'')+' ＋ 星露';
const fieldBtn=s=>btn('四季採集簿　'+foundCount(s)+' / '+wilds.length,'fields','full green');
function forecast(s){
 const cells=[];
 for(let j=0;j<4&&s.turn+j<yearDays;j++){
  const d={turn:s.turn+j};
  cells.push('<div><small>'+(j?month(d)+'/'+day(d):'今天')+'</small><strong>'+weather(d)+'</strong><small>'+tide(d)+'–'+(tide(d)+3)+' 時</small>'+(day(d)===4?'<small>滿月</small>':'')+'</div>');
 }
 return '<div class="forecast">'+cells.join('')+'</div><small>🌊 下排為退潮時間<br>滿月 4 日 17:00 起</small>';
}
function voyageCard(s){
 const n=s.sailing||0,step=voyage[n];
 if(!step)return '<p class="box">3/3　重讀見故事回顧</p>';
 const [p,m,k,title]=step,need=voyageNeed(s);
 return '<article class="box"><b>小滿號航線　'+(n+1)+'/3</b><p>'+places[p]+'・'+title+'<br>'+m+' 月起，'+(k===8?'攜帶引航星燈，會保留':'使用'+recipes[k][0]+' × 1')+'</p>'+
 (need?'<small>'+need+'</small>':btn(title+'　🕐 1h','sail','green full'))+'</article>';
}
function fieldBook(s){
 const n=foundCount(s);
 return '<h3>'+skyLabel(s)+'　'+tideLine(s)+'</h3>'+forecast(s)+
 '<h3>限定材料　已採 '+n+' / '+wilds.length+'</h3>'+
 (n===wilds.length?'<div class="box">四季採集家　小壯在最後一頁蓋了一枚墨色爪印。</div>':'')+
 (s.infusion?'<div class="box">已備好'+s.infusion+'花草露</div>':'')+
 wilds.map(([name,,p,rule,,desc],j)=>{
  const item=s.specimens?.[j],first=item&&{turn:item.first};
  return row('',name+(item?' × '+item.qty:''),places[p]+'・'+rule+
   (item?'<br>'+month(first)+' 月 '+day(first)+' 日初採。'+desc:'')+(item?.last===s.turn?'<br>今日已採':''),
   item?.qty&&!s.infusion&&!s.trip?'<div><small>消耗 1 份，採集紀錄保留<br>下一鍋有失敗風險時必成</small>'+btn('製露','infuse '+j)+'</div>':'');
 }).join('')+voyageCard(s)+btn('回地圖','map','full green');
}
// Short atlas label, real-world inspiration, and the witch's field note.
const scenicViews={
 harbor:['卡西港','法國・普羅旺斯卡西港','有一艘漆成天藍色的小木船。每天賣橘子的攤子一開，它就靠岸了。'],
 beacon:['波特蘭頭燈塔','美國・緬因州波特蘭頭燈塔','風把崖上的小花吹得貼著地面。守燈人的紅屋頂，從海上很遠就看得見。'],
 woods:['屋久島','日本・屋久島白谷雲水峽','老杉樹的根抱著長滿苔蘚的石頭。橋那頭的瀑布下，偶爾會亮起幾點螢光。'],
 bakery:['里斯本貝倫','葡萄牙・里斯本貝倫區','櫃檯前的藍白花磚，襯著剛出爐的金黃蛋塔。'],
 observatory:['阿塔卡瑪','智利・阿塔卡瑪沙漠','從圓頂的縫隙望出去，銀河像落在遠方的山脊上。'],
 violet:['佛羅倫斯','義大利・佛羅倫斯聖母新殿藥房','拱頂畫著花葉，木櫃上一排瓷罐，只有一罐裝著糖。'],
 shore:['宮島','日本・宮島嚴島神社','水漫過沙洲，鳥居下只剩一條搖晃的光。'],
 lowtide:['宮島','日本・宮島潮間帶','潮水退去，鳥居下露出亮晶晶的鹽花。'],
 cavern:['斯塔法島','蘇格蘭・斯塔法島芬格爾洞','海水退去，石柱下露出一格格六角形的石階。每走一步，都聽得見海浪的回音。'],
 island:['法羅群島','法羅群島・加薩達魯爾村','屋頂長滿青草，瀑布從崖邊一路落進海裡。']
};
function postcards(){
 const special={shore:'月影海岸・漲潮',lowtide:'月影海岸・退潮',cavern:'潮汐洞窟'};
 return '<p>霧汐鎮的風景明信片</p>'+Object.entries(scenicViews).map(([view,[,from,note]])=>{
  const label=special[view]||places[landscapes.indexOf(view)];
  return '<figure class="postcard"><img loading="lazy" src="assets/'+view+'.webp?v=coast1" alt="'+label+'"><figcaption><b>'+label+'</b><small>靈感來自 '+from+'</small>'+note+'</figcaption></figure>';
 }).join('')+btn('回手帳','book','full green');
}
function venue(s){
 const p=s.trip.place,late=!fits(s,1),stamp='<p>今日已完成</p>';
 let body='';
 if(p===4)body=s.today.errand?stamp:'<div class="outingNote"><b>每日 2 選 1　🕐 1h</b><small>保留月單與大型委託用藥。</small></div>'+posted(s).map(j=>{
  const [text,k,g]=errands[j];
  return '<article class="box">'+text+'<p>'+recipes[k][0]+' × 1 → '+ingredients[g][0]+' × 2</p>'+btn(freeBottle(s,k)?'交付'+recipes[k][0]:s.stock[k]?'已留給訂單':'庫存不足','errand '+j,'full green',late||!freeBottle(s,k))+'</article>';
 }).join('');
 if(p===5)body=forecast(s)+(s.today.observed?stamp:btn('轉動星盤　✨ 星砂 × 1　🕐 1h','observe','full green',late));
 if(p===6){
  const [name,tip]=lessons[s.turn%lessons.length];
  body=s.today.quiz?stamp:'<div class="outingNote"><b>'+name+'　・　米菈的示範</b><span>'+tip+'</span></div>'+btn('一起試藥　1h・星露 +1','practice','green full',late);
 }
 if(p===7)body='<div class="outingNote"><b>🌊 '+tideLine(s)+'</b><span>🌊 退潮 → 潮汐晶</span></div>';
 if(p===8)body='<div class="outingNote"><b>晚香花　夜露菇　星砂</b><span>起霧時另有白霧果。</span></div>';
 return (late?'<p>已預留回程，剩餘不足 1h。</p>':'')+body+([5,7,8].includes(p)?voyageCard(s):'')+btn('回到'+places[p],'close','full');
}
const fieldSpecials=(s,i)=>availableWilds(s,i).map(j=>wilds[j][0]).join('、');
function townPage(s){
 const points=[[34,73],[82,26],[16,28],[49,53],[17,53],[51,23],[81,53],[20,94],[81,95]];
 const pins=points.map(([x,y],i)=>{
  const home=i===3,ok=home||fits(s,travel[i]*2);
  return '<button class="pin '+(home?'homePin':'')+'" data-cmd="'+(home?'close':'visit '+i)+'" '+(ok?'':'disabled')+' style="left:'+x+'%;top:'+y+'%">'+(home?'月光藥房':places[i])+'</button>';
 }).join('');
 const rows=[0,1,2,4,5,6,7,8].map(i=>{
  const at=projected(s,i),ok=fits(s,travel[i]*2),names=present(at,i).map(k=>people[k].name).join('、');
  const story=fits(s,travel[i]*2+1)&&storiesAt(at,i).length;
  const rare=fits(s,travel[i]*2+1)&&fieldSpecials(at,i);
  const feature=rare?''+rare:i===7?'🌊 '+tideLine(s):i===8?'晚香花、夜露菇、星砂':venueTitles[i]||goods(i);
  return '<button class="destination" data-cmd="visit '+i+'" '+(ok?'':'disabled')+'><span class="view '+(i===7&&ebb(at)?'shore lowtide':landscapes[i])+' light'+phase(s.hour)+'"></span><span class="grow"><strong>'+places[i]+'</strong>　'+(ok?'往返 '+travel[i]*2+'h':'時間不足')+
  '<span>'+(story?'<em>新故事</em> ':'')+(names?names+'・':'')+(rare?'<em>'+feature+'</em>':feature)+'</span></span><b>›</b></button>';
 }).join('');
 return '<div class="town phase'+phase(s.hour)+'"><div class="atlasPage"><div class="line townHead"><h2>霧汐鎮</h2><span>'+dateLine(s)+'</span>'+btn('回街上','map','mapHome')+'</div><div class="atlasBody"><div><div class="district">'+pins+'</div><div class="skyTab">'+btn(skyLabel(s)+'　'+tideLine(s)+'　›','fields','full green')+'</div></div><div class="destList"><p>'+btn('四季採集簿','fields','meetLink')+btn('支線赴約','paths','meetLink')+'</p><div class="ways">'+rows+'</div></div></div></div></div>';
}
function atmosphere(s,i){
 if(i>=3&&i<=6)return '';
 const type=weather(s),symbol=type==='雪'?'❄':type==='雨'?'':type==='霧'?'':({春:'❀',夏:'✧',秋:'🍂',冬:'✧'})[seasonOf(s)];
 return '<div class="weather w'+type+'" aria-hidden="true">'+Array.from({length:type==='雨'?50:type==='霧'?0:14},(_,k)=>'<i style="left:'+((k*37)%103)+'%;--rest:'+((k*71)%96)+'%;animation-delay:-'+(k*.91%6)+'s">'+symbol+'</i>').join('')+'</div>';
}
function fieldBar(s,i,status,guest,star){
 const room=fits(s,1),rare=room&&fieldSpecials(s,i);
 const info=fieldNames(s,i);
 const task=venueTitles[i]?btn(venueTitles[i],'venue','venueBtn'):'';
 const tideBtn=i!==7?'':s.hour<tide(s)?btn('等退潮<br>'+(tide(s)-s.hour)+'h','waitTide','venueBtn'):'';
 if(i===3)return '<div class="tripbar badge"><div class="grow"><b>洛恩在藥房門口</b></div>'+btn('回藥房','return','gold')+'</div>';
 const lead=rare?''+rare:star.length?''+star.map(k=>people[k].name).join('、')+' 有新故事':info||venueHints[i]||storyPlace(i);
 const detail=i===7?'🌊 '+tideLine(s):info?(s.trip.gathers?'已採 '+s.trip.gathers+' 次':'首採 💧 星露 +'+(extraDew(s)?2:1)+''):'🕐 1h';
 const gathered=s.trip.receipt;
 const feedback=gathered&&!gathered.startsWith('✦')?'<div class="tripLoot badge" role="status">'+chipify(gathered)+'</div>':'';
 return feedback+'<div class="tripbar badge"><div class="grow"><b>'+(status||(i===7?(ebb(s)?'退潮・':'漲潮・'):'')+lead)+'</b><small>'+((rare||status)&&info?info+'<br>':'')+detail+'　剩 '+freeHours(s)+'h</small>'+guest+'</div><div class="fieldActions">'+task+tideBtn+
  (info?btn('採集<br>1h','gather','',!room):'')+(s.trip.fromStreet?btn('回街上<br>'+travel[i]+'h','streetBack'):'')+btn('回藥房<br>'+travel[i]+'h','return','gold')+'</div></div>';
}
const sprite=k=>`<span aria-hidden="true" class="sprite" style="background-position:${k%4*100/3}% ${k<4?0:100}%"></span>`;
function personButton(s,k,idx,scene){
 const star=fits(s,1)&&sideStory(s,s.trip.place,k),short=heartsShort(s,actors.indexOf(k));
 const n=people[k].name,tip=short?'再 '+short+' 顆心開啟下一章':'';
 const pose=streetPose(scene,k,idx);
 return `<button class="resident r${k} ${star?'storyStar':''} ${pose.kind}" aria-label="和${n}對話${star?'，有新故事':tip}" data-cmd="talk ${k}" data-actor="${k}" style="${pose.position}">
 <span class="avatar" aria-hidden="true">${pose.art}</span>
 <span class="nametag">${star?'':''}${n}${short?' <small title="'+tip+'">差 '+short+' ♥</small>':''}</span></button>`;
}
function lessonOffer(s,k){
 if(k===4&&!s.taught[k]&&hearts(s,k)>=3&&s.bonds[5]<2){
  const invitation=s.bonds[5]?'七月起，傍晚來螢草林陪我試一鍋。':'三月起，上午來螢草林找我比一場吧。';
  return '<small class="choiceNote">焦黑的殘頁　「'+invitation+'」</small>';
 }
 return lessonReady(s,k)?btn('學習'+recipes[lessonId(k)][0],'learn','gold'):'';
}
function conversationActions(s,k,topic){
 const decision=pendingReply(s);
 if(decision)return '<div class="choiceNote">'+(s.trip.scripted&&s.trip.decision===1?'回答會影響第 3 章':'想怎麼回答？')+'</div>'+
  decision.map(({label,bill,gain,extra},j)=>{
   const late=!fits(s,1+extra),same=decision.every(d=>d.gain===gain);
   const tags=[same?'':'<span class="heart">♥</span> +'+gain,bill?'🪙 −'+bill:'',extra?'🕐 +'+extra+'h':''].filter(Boolean).join('　');
   return btn(label+'<small>'+tags+(late?'・時間不足':'')+'</small>','reply '+j,'choiceBtn',s.cash<bill||late);
  }).join('');
 if(s.queue.length>1)return '<button type="button" data-cmd="next" class="turnPage gold" aria-label="繼續對話">▸</button>';
 if(s.trip.invite)return btn('回藥房　'+clock(s.hour+travel[s.trip.place]),'next','gold');
 if(s.queue.length&&!shifts[phase(s.hour)][s.trip.place].includes(k))return btn('道別','next','gold');
 if(s.queue.length)return btn('繼續聊','follow','gold')+btn('結束對話','next');
 const quit=btn('再見','bye','bye');
 if(!present(s,s.trip.place).includes(k))return quit;
 if(chat.gift||topic||chat.lesson)return btn('繼續聊','ask -1')+quit;
 const topics=skillButton(s,k)+[...(k===fisher&&s.catchDay!==s.turn?[0]:[]),...dailyTopics(s,k)].map(j=>{
  return btn(people[k].topics[j][0]+' · 15 分','ask '+j,'',!talkReady(s,k,j));
 }).join('')+(chatsToday(s,k)>=2?'<small>今天聊過兩個話題了，明天再來吧。</small>':'')+lessonOffer(s,k);
 if(s.affinity[k]>=100||s.gifted[k]===month(s))return topics+btn(s.affinity[k]>=100?'好感已滿':'本月已送禮','give','give',true)+quit;
 const known=favorite[k].filter(i=>recipeReady(s,i)||s.stock[i]>0);
 const gifts=(known.length?'':'<small>還做不出對方喜歡的藥水，學會後再來送吧。</small>')+known.map(i=>{
  const ready=giftReady(s,k,i);
  const label='送'+recipes[i][0]+(ready?' × 1':reserved(s,i)?'（已留單）':'（缺貨）');
  return btn(label,'give '+i,'give',!ready);
 }).join('');
 return topics+gifts+quit;
}
const extraThanks={4:'好涼！這回比賽我投妳一票。等等，妳也用了薄荷梗嗎？',5:'明早把它抹在麵包上，妳來吃第一片吧！',6:'今晚我把星圖收起來，試著睡到天亮。'};
function speak(s){
 const story=s.queue[0],k=story?s.trip.actor:chat.id;
 const who=people[k],topic=story?null:who.topics[chat.topic];
 const line=story?story[2]:chat.lesson?'這是我一直很喜歡的配方。把它記在妳的藥簿裡吧，我也準備了一份材料給妳。':chat.gift?(chat.item===favorite[k][0]?giftThanks[k]:extraThanks[k]):chat.catchResult?catchLines[chat.catchResult]:topic?topic[1]:streetGreeting(s,k);
 const received=!story&&['first','gift'].includes(chat.catchResult);
 const main=actors.indexOf(k),chapter=s.trip.decision!==undefined?s.trip.decision+1:s.bonds[main];
 const title=story?''+story[1]+(s.trip.scripted&&chapter?' '+chapter+'/3':''):chat.lesson?'學會'+recipes[chat.lesson][0]:chat.gift?'送出'+recipes[chat.item][0]:topic?topic[0]:who.role;
 const face=story?story[0]:faces[k];
 const [mood,words]=readMood(line),pic=story?pictureFor(story):'';
 if(story&&(face===narrator||pic))return taleCard(s,words,pic,s.queue.length>1?'':conversationActions(s,k,topic));
 const head=face>=narrator?faceIcon(face):expressiveFace(face,mood);
 const reward=story?story[3]:[chat.gained?'好感 +'+chat.gained:'',received?'潮眠藻 × 1':'',chat.material!=null?ingredients[chat.material][0]+' × 1':'',chat.lesson?'配方解鎖・'+recipes[chat.lesson][0]:''].filter(Boolean).join('・');
 const progress=!story&&sideStory(s,s.trip.place,k);
 return `<section role="dialog" aria-label="與${who.name}對話" class="conversation badge">
  ${k===fisher&&!story?btn(head+'<span>人物誌</span>','fisher','viewFisher'):head}
  <div class="words"><div><strong>${names[face]}</strong><small>${title} ${story?'':heartBar(s,k)}</small></div>
  <p aria-live="polite">${words}</p>
  ${reward?'<div class="taleReward" role="status">'+chipify(reward)+'</div>':''}
  <div class="answers">${progress?btn(''+progress[1]+'　🕐 1h'+(progress[5].some(a=>a.extra)?(fits(s,3)?'（可多陪 2h）':'（多陪 2h 需 17:00 抵達）'):''),'beginStory '+k,'gold',!fits(s,1)):''}${conversationActions(s,k,topic)}</div></div></section>`;
}
function outing(s){
 const i=s.trip.place;
 const location='<div class="badge"><h2>'+storyPlace(i)+'</h2><small>'+dateLine(s)+'・'+skyLabel(s)+'</small></div>';
 if(s.queue.length||chat){
  return '<section class="outing talking light'+phase(s.hour)+'">'+paintedView(s)+
   '<div class="arrival">'+location+sound()+'</div>'+speak(s)+'</section>';
 }
 const star=fits(s,1)?storiesAt(s,i):[];
 const guest=star.filter(k=>!present(s,i).includes(k)).map(k=>btn('找'+people[k].name+'　🕐 1h','guest '+k,'meetLink')).join('');
 const tracking=s.trip.recipe;
 const status=tracking==null?'':recipes[tracking][0]+(missing(s,tracking).length?'還缺'+shortageText(s,tracking):'已備齊');
 const stand=i===0?btn(s.hour<17?'材料攤':'已收攤','market','stallBtn',s.hour>=17):'';
 const locals=present(s,i).filter(k=>people[k]),scene=streetScene(s,locals);
 const crowd=locals.map((k,idx)=>personButton(s,k,idx,scene)).join('');
 return `<section class="outing ${i===7&&ebb(s)?'shore lowtide':landscapes[i]} season-${seasonOf(s)} light${phase(s.hour)}">
 <div class="view panorama"></div><div class="sky"></div><div class="specks" aria-hidden="true"></div>${atmosphere(s,i)}
 <div class="arrival">${location}${stand}${sound()}</div>
 <div class="crowd street ${scene.kind}">${crowd}</div>
 ${fieldBar(s,i,status,guest,star)}
 </section>`;
}
