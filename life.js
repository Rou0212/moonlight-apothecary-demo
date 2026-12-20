// Street vignettes follow the actual roster, not a second simulation clock.
// A visitor can stop either speaker at any time without changing story progress.
const streetPairs={
 '5,7':[
  ['魚咬鉤了！','……幫我拉。'],
  ['又睡著了？','在等魚下班。'],
  ['雨把麵包淋濕啦。','給魚吃，算我的。'],
  ['熱麵包給你。','手指有救了。'],
  ['霧裡有艘船。','是我家的小舟。']
 ],
 '3,7':[
  ['那條，留給我。','先幫我顧浮標。'],
  ['醒醒。魚來了。','哪一條……？'],
  ['濕魚乾也行。','那就叫魚。'],
  ['箱子借我。','好，分你一半。'],
  ['我聞到魚了。','鼻子借我一下。']
 ],
 '3,2':[
  ['袋子裡是魚？','是你家的帳單。'],
  ['攤子都收了。','我還有罐魚鬆。'],
  ['傘往這邊。','圍巾濕了嗎？'],
  ['好冷。','斗篷借你。'],
  ['跟著我走。','你認得路？']
 ],
 '0,6':[
  ['又熬夜了？','再量一次塔影。'],
  ['往海面上看。','那顆星在動！'],
  ['星圖要濕了。','借我躲一下！'],
  ['小心腳下。','好滑！'],
  ['燈看得清嗎？','還差一點。']
 ],
 '0,2':[
  ['今天的橘子呢？','這顆最甜。'],
  ['往北走嗎？','先看看指針。'],
  ['進塔躲雨吧。','等等，先收貨。'],
  ['暖手爐給你。','下回帶茶來。'],
  ['跟著燈走。','看見了。']
 ],
 '1,4':[
  ['葉子翻過來。','哇，整排小芽！'],
  ['留一點給蜜蜂。','這朵不摘。'],
  ['看看樹底下。','透明蘑菇！'],
  ['先拂掉積雪。','花苞還在！'],
  ['聽見水聲嗎？','橋就在前面。']
 ],
 '1,5':[
  ['薄荷夠不夠？','夠烤一整盤！'],
  ['休息一下。','吃塊麵包吧。'],
  ['躲樹下吧。','籃子也要躲！'],
  ['手伸出來。','好暖喔。'],
  ['別離太遠。','牽著我吧。']
 ]
};
const streetSolo={
 4:['少一片花瓣……','起泡了！'],
 5:['最後一爐。','好香！'],
 6:['偏了兩度。','這回對了。']
};
const streetSky={晴:'clear',雨:'rainy',雪:'snowy',霧:'foggy'};
// The town can only know what the player has witnessed. Use the existing
// order of the two speakers, even when their route numbers differ.
function sharedScene(s,key){
 if(s.turn%3!==1)return null;
 const [a,b]=key.split(',').map(Number);
 if(!Number.isInteger(b))return null;
 const i=actors.indexOf(a),j=actors.indexOf(b);
 if(!(s.bonds[i]>=1&&s.bonds[j]>=1))return null;
 if(key==='3,7'&&s.bonds[0]>=2){
  if(s.paperFound)return ['今晚來吃飯。','要帶魚嗎？'];
  return fork(s,0,['結怎麼鬆？','碰這一頭。'],['有撈到紙嗎？','再撒一網。'],null);
 }
 if(key==='1,4'&&s.bonds[5]>=2)return fork(s,5,['湯好香呀。','澄露教的。'],['第幾鍋呀？','第五鍋！'],null);
 if(key==='0,6'&&s.bonds[6]>=2)return fork(s,6,['看到星星了？','兩個人都看見。'],['風鈴響了？','是貓鈴。'],null);
 return null;
}
function streetScene(s,locals){
 const sky=s.trip.place<=2?streetSky[weather(s)]:'inside';
 const dusk=phase(s.hour)===2,key=locals.join(',');
 const variant={rainy:2,snowy:3,foggy:4}[sky]??(key==='0,6'||key==='1,4'?Number(dusk):(s.turn+phase(s.hour))%2);
 const pair=streetPairs[key];
 // A scripted guest may temporarily share a scene with a different resident.
 const lines=pair?(sharedScene(s,key)||pair[variant]):locals.length===1?streetSolo[locals[0]]:null;
 return {lines,solo:locals.length===1,sky,dusk,kind:sky};
}

// A line for each of the two choices on each route. Keep future discoveries
// out of the greeting until chapter three has actually happened.
const betweenChapters=[
 ['窗台上那卷紙，我用魚罐頭壓好了。……空罐。我有洗。','昨晚我夢見那張紙又漂走了。醒來一伸爪，就碰到妳的袖子。'],
 ['我把鐘繩接長了。下回妳在樓下敲兩下，我就知道該帶幾顆橘子下去。','備用燈的油我添滿了。下次霧裡有人問路，換我回他一閃。'],
 ['船家說，種子放在船長室裡呢。我家老頭子出海都沒睡過那麼好的床。','那孩子每天蹲在藥房門口，問小芽睡飽了沒。妳小時候也這樣。'],
 ['今天揉麵糰，一不小心又捏了個橘子船頭。妳說它能逆著潮水回來嗎？','烤箱邊那張紙沾了麵粉，擦都擦不掉。還好，「留一半」三個字還在。'],
 ['靠窗那張桌子有隻腳短了一點。我拿舊船票墊著，剛剛好。','妳挑的海藍色信紙，寫錯一張我就摺一艘船。桌上快有一支船隊了。'],
 ['我把門鈴搖了三次，練習一聽見就熄火。……妳敢笑，我就掛到妳家去。','我把第五鍋那頁念給自己聽了。好奇怪，這回我連一個字都不想改。'],
 ['我的觀測簿多了一欄，叫「誰也看見了」。第一格已經填好妳的名字。','我把鈴鐺掛在望遠鏡旁。別笑，我在記錄一顆星聽起來像什麼。'],
 ['我打了十二個結。第十二個終於像盞燈了。前面那十一個……像蝦。','藍繩子還在胸前口袋裡。我補網的時候，手會自己去摸一下。']
];
const afterChapters=[
 ['帳本翻到那兩個印章就好。後面那幾筆魚乾的帳，明天再看。','今天也只准抱三秒。我數。……一。……一。妳別催。'],
 ['我又刻了一枚小船章。等我回來，妳把船蓋在燈塔旁邊，好嗎？','我把妳說的「一定要回來」寫在值班表上了。這一班我可不敢忘。'],
 ['抽屜裡的標籤別收太深呀。小孩子的手，頂多摸得到第一格。','陪婆婆坐一會兒吧。兩個人一起等，連茶都涼得慢些。'],
 ['那天分給我的杏仁帆，我又烤了兩片。這次換我分給妳。','小壯把那一口吃得好慢。我以為牠不愛吃，結果牠在等第二口！'],
 ['霧汐鎮三個字我寫得太大了。小弟要回信，得另外找個信封。','我把指南針擱在門口。它總往屋裡指，我就進去多坐了一會兒。'],
 ['我照著那朵花又畫了幾遍。怎麼每一朵都長得像妳的帽子？','明年洗鍋子的比賽，刷子我都挑好了。妳可別想叫小壯代打。'],
 ['我的星圖上只有「回家」這顆星，連不識字的小孩都指得出來。','我把指南針帶來了。今天要往哪裡迷路？'],
 ['箱子上那盞燈，從岸上都看得清楚。媽說那是她最喜歡的一箱。','空箱子裡的藥瓶會滾。我拿舊圍巾裹著，這下它也暖和了。']
];
function choiceGreeting(s,k){
 const i=actors.indexOf(k),stage=s.bonds[i];
 // A calendar-driven greeting is stable across reloads and costs no action.
 if((s.turn+i)%3===0){
  if(stage===2)return fork(s,i,...betweenChapters[i]);
  if(stage===3)return afterChapters[i][s.paths?.[i]?.[2]];
 }
 if((s.turn+i)%3!==1||!stage)return '';
 if(k===fisher&&s.bonds[0]>=2){
  if(s.paperFound)return '小壯來問，撈一張紙要多少魚。我說一條。牠拿尾巴在沙上畫了一條給我。';
  return fork(s,0,'小壯來學怎麼打活結，說要一拉就鬆。用爪子打結，還真有點難。','小壯說撈到紙捲就喊牠一聲。……牠就坐在我旁邊。');
 }
 if(k===1&&s.bonds[5]>=2)return fork(s,5,'米菈剛才端了碗湯來。還沒喝呢，她就先說，這一口要謝謝妳。','米菈把那一頁攤給我看了。那孩子呀，總算捨得拿自己的筆寫配方了。');
 if(k===0&&s.bonds[6]>=2)return fork(s,6,'諾亞要我別擦掉玻璃上那兩個小圈。他說一個是他畫的，一個是妳畫的。','諾亞問我，鈴聲能傳多遠。我想，得看是誰在等那一聲吧。');
 return '';
}
function streetGreeting(s,k){
 const line=closeFriend(s,k)||choiceGreeting(s,k);
 if(line)return line;
 const i=actors.indexOf(k);
 const prior=(s.bonds[i]===3&&echo(s,i))||callbacks[k][s.memory[k]];
 if(prior&&(s.talked[k]===s.turn||s.turn%2===1))return prior;
 const p=s.trip.place,h=phase(s.hour);
 const close=hearts(s,k);
 if(close>=4&&s.turn%3===1)return ['看到妳就放心了。今天陪我留一盞燈吧。','乖孩子，來坐我旁邊。妳的茶我一直溫著呢。','旅程再遠，回到港口總能見到妳。','回來啦。……不要誤會，我只是剛好在等飯。','妳來得正好，新配方我只想先給妳看。','給妳留了熱麵包！我們一起吃。','妳來了！我特地留了一顆星給妳。','喏，箱子擦乾淨了，坐吧。'][k];
 if(close>=2&&s.turn%3===0)return ['早知道妳會來，我多留了一顆橘子。','妳又來看婆婆啦，今天有精神嗎？','我給妳帶了點海上的新消息。','妳來得正好。魚攤那邊很熱鬧。','想聊聊昨天的配方嗎？','來啦！今天的麵包香不香？','我把上次那張星圖整理好了。','嗨，今天要不要一起等魚？'][k];
 if(weather(s)==='晴'&&s.turn%3===2)return people[k].hello[h];
 if(p===0){
  if(k===fisher)return weather(s)==='雨'?'浮標一跳一跳的。十次有九次是雨點，剩下那次嘛……我睡著了。':h?'小壯盯著魚，我盯著小壯。好像誰都沒在盯浮標。':'我才剛把魚餌掛上去，菲菲就開始替我喊加油了。';
  if(k===3)return h===2?'魚攤收了。我陪洛恩走一段，順便查查他袋子裡的味道。':'我替阿湛看一小時浮標，酬勞是一條魚。妳說是不是該先收訂金？';
  if(k===5)return '我來送早餐。阿湛說替他留到午餐，這是他今天醒來說的唯一一句話。';
  if(k===2)return '我走到哪兒，小壯就跟到哪兒。早知道把魚鬆放另一件斗篷裡了。';
 }
 if(p===1){
  if(weather(s)==='霧')return k===0?'今天霧厚，我把燈芯挑高了一點。妳站在這兒，看看光能走多遠。':'我在等霧散。這麼近，連嶼禾手裡的燈都只剩一個小光點。';
  if(k===0&&h===1)return '洛恩說這批橘子甜。妳幫我嚐嚐，他每回都這麼說。';
  if(k===2)return '每到下午，我都拿這枚指針來跟塔影對一對。今天又偏向妳家了。';
  if(k===6&&h===2)return '嶼禾一點燈，我就得重畫一遍星圖。下回得跟他借塊遮光布。';
 }
 if(p===2){
  if(weather(s)==='雨')return k===1?'下過雨才找得到透明蘑菇。看，葉子底下有一朵在滴水。':'我剛才差點把蘑菇當成水珠，還好婆婆看見了。';
  if(k===1&&h===1)return '我留了一小束薄荷給菲菲。明早妳路過麵包店，就聞得到了。';
  if(k===5)return '婆婆教我只摘尖上那兩片，明天這籃子裡的麵包就會有薄荷香。';
 }
 if(p===4)return '我剛把最後一盤麵包送進烤箱。靠窗的位置還空著，坐一下嗎？';
 if(p===5)return '星盤又偏了，我正順著塔頂的影子把它轉回來。';
 if(p===6)return '慢點走，我掉了一片花瓣。少這一片，整鍋藥的顏色都會不一樣。';
 return prior||people[k].hello[h];
}
function streetPose(scene,k,index){
 // The two lanes never cross. The fisher sits on his crate throughout.
 const seated=k===fisher,cat=k===3;
 const at=scene.solo?33:seated?71:index?79:21;
 const near=scene.solo?62:seated?71:index?65:cat?39:35;
 const position='--stall:'+at+'%;--near:'+near+'%;left:'+near+'%';
 const kind=(seated?'angler':cat?'pouncing':'strolling')+(index?' secondWalker':' firstWalker');
 const body=seated?'<span class="sprite fisherSprite"></span>':sprite(k);
 const shoes=cat||seated?'':'<span class="stepLeft"></span><span class="stepRight"></span>';
 const cast=body.replace('></span>','>'+shoes+'</span>');
 const shelter=scene.sky==='rainy'&&!cat?'<span class="streetUmbrella"></span>':'';
 const task=seated?'<span class="floater"></span><span class="snooze">z</span>':
  scene.solo&&k===4?'<span class="testFizz"></span>':
  scene.solo&&k===5?'<span class="breadSteam"></span>':
  scene.solo&&k===6?'<span class="starGleam">✦</span>':'';
 const breath=scene.sky==='snowy'?'<span class="coldBreath"></span>':'';
 const light=k===0||scene.sky==='foggy'||scene.dusk&&k===2?'<span class="streetLight"></span>':'';
 const line=scene.lines?.[index];
 const bubble=line?'<span class="streetLine">'+line+'</span>':'';
 return {kind,position,art:shelter+cast+task+breath+light+bubble};
}
