// The job describes the life the player built. The companion at the ship
// still comes exclusively from choices(s), including the original debt rule.
const careers=[
 ['月光大魔女','深夜，一群見習生提著失敗的鍋子來敲門。我把自己的第一口焦鍋放到桌上。「今晚就從這一鍋開始。」'],
 ['霧汐鎮的守護者','我把第一份巡診表釘在市集。隔天，每一欄旁邊都多了一個手寫的名字。他們說，也得有人照顧妳。'],
 ['星海探險家','我帶著一整本採集簿出海。還沒抵達第一座島，就在空白的封底記下了第十三種香味。'],
 ['皇家御用藥師','王城送來一只金藥箱。我在箱蓋裡刻了霧汐鎮的地址。每逢退潮，那裡還是我最常出診的地方。'],
 ['金幣魔女','第一艘掛著月亮旗的商船靠岸時，我翻到帳本第一頁。兩百六十枚星幣。旁邊一個貓爪印。'],
 ['貓咪藥房店主','我把門檻鋸低了半截。第一天來了七隻貓和一個不敢進門的孩子。小壯親自把孩子領了進來。']
];
const beginner=['見習魔女','我在空白的藥譜寫下日期。今天，我還想再試一次。'];
function careerMeasures(s){
 const friends=s.affinity.filter(n=>n>=30).length;
 return [
  [['隱藏香調',aromaCount(s),5],['調藥讀書',s.skill,3]],
  [['三心夥伴',friends,4],['完成訂單',s.orders+s.completed,6]],
  [['首次採集',foundCount(s),5],['小滿號航程',s.sailing||0,2]],
  [['調藥讀書',s.skill,4],['不同香調',aromaCount(s),3],['店舖評價',Math.floor(s.reputation),85]],
  [['累積收入',s.earned,46000],['完成訂單',s.orders+s.completed,8]],
  [['小壯好感',s.affinity[3],60],['小壯故事',s.bonds[0],3]]
 ];
}
function careerOptions(s){
 return careerMeasures(s).flatMap((tests,i)=>tests.every(([,n,min])=>n>=min)?[i]:[]);
}
function currentCareer(s){
 if(s.ending!=null&&Number.isInteger(s.careerAtEnd))return s.careerAtEnd;
 const choices=careerOptions(s);
 return choices.includes(s.aim)?s.aim:choices[0]??-1;
}
function ambitions(s){
 const rows=careerMeasures(s),available=careerOptions(s),picked=currentCareer(s);
 return '<p class="minor">達成條件就能選擇年末職業。若有多項符合，未指定時會採用清單中第一項。職業和拆信夥伴分開決定。</p>'+
 rows.map((tests,i)=>{
  const ready=available.includes(i);
  return '<article class="careerRow"><div><b>'+careers[i][0]+'</b>'+tests.map(([tag,n,min])=>'<small>'+(n>=min?'✓ ':'')+tag+'　'+money(n)+' / '+money(min)+'</small>').join('')+'</div>'+
   (ready&&s.ending==null?btn(i===picked?'已選定':'選這條路','aim '+i,i===picked?'active':'',i===picked):'<small>'+(ready?'達成':'尚未達成')+'</small>')+'</article>';
 }).join('')+btn(s.turn>=yearDays?'回到信封':'回成長手記',s.turn>=yearDays?'close':'growth','full');
}
function careerLink(s){
 const n=careerOptions(s).length;
 return btn('職業方向　・　'+(careers[currentCareer(s)]?.[0]||beginner[0])+'　›<small>'+(n?'已達成 '+n+' 種，可查看或改選':'查看六種職業的條件')+'</small>','careers','full aimLink');
}
const returningLines=[
 '昨天半夜，我在值班簿上看見妳的筆跡。可是，那是去年的簿子。',
 '妳去年沒來過吧？這盆花倒是記得妳，一開門就朝妳轉。',
 '妳的地址還是那樣寫嗎？咦，我怎麼說了「還是」？',
 '這張椅子坐起來剛剛好。跟夢裡妳替我搬的一模一樣。',
 '這個火候……我們是不是站在同一口鍋邊，等過好久？',
 '麵包多烤了一份。我怎麼記得，每年今天妳都會來？',
 '那顆星的名字我明明沒說，妳怎麼已經寫在紙上了？',
 '這個結是誰教妳的？別說，我想起來了。上一次，是妳教我。'
];
const secretStory=['落在明天的郵戳',
 '小壯從兩個杯墊中間翻出一封信。封面寫著「給第二次開門的人」。郵戳是明年今天。',
 '我認得這個爪印。右邊少了一小角，是我第一次幫妳蓋章的時候，印泥乾了。',
 '我把書籤貼在信紙上。兩道墨痕正好合成一行字。',
 '「如果這次，妳還是回到這裡，記得把第一張椅子留給自己。」',
 '我一直以為，是媽媽怕我一個人守著藥房。',
 '妳仔細看。這個「藥」字，右邊多一撇。全鎮只有一個人會這樣寫。',
 '我拿起筆。在旁邊寫了一個「藥」字。又多了一撇。'];
const secretEnd=[
 ['把信寄回第一天','我在背面補了一行。「有人會陪妳吃飯。別急著一個人還清所有的債。」','封口多了一道爪印。小壯說，擔保人也得簽名。'],
 ['把椅子搬到門外','小壯先跳了上去，給我留了半個位子。兩個人第一次一起等藥房開門。','那張椅子一直放在門口。下雨的時候，會有兩個人搶著把它搬回來。']
];
const secretReady=s=>s.oldPage&&Object.keys(s.pairs||{}).length>0;
function secretEntry(s){
 if(!s.oldPage)return '';
 return btn((s.secret!=null?'重讀　':'✦ ')+(secretReady(s)?secretStory[0]:'書籤背後的信')+'<small>'+(secretReady(s)?'上一段旅程的回信':'接待任一組共同來訪後開啟')+'</small>','secret','full aimLink',!secretReady(s));
}
function secretPage(s){
 if(!secretReady(s))return '';
 const done=secretEnd[s.secret];
 return '<small>信封上的署名　'+escapeText(s.oldPage.title)+'</small>'+
 '<p>'+secretStory[1]+'</p>'+duetFace(3,secretStory[2])+'<p>'+secretStory[3]+'</p><blockquote>'+secretStory[4]+'</blockquote><p>'+secretStory[5]+'</p>'+duetFace(3,secretStory[6])+'<p>'+secretStory[7]+'</p>'+
 (done?'<div class="decision"><b>'+done[0]+'</b><p>'+done[1]+'</p></div>':secretEnd.map(([name],i)=>btn(name,'post '+i,'green full')).join(''))+btn('回手帳','book','full');
}
// Keep shelf mementos separate from the live inventory and chapter gates.
let shelfMemory={vials:[],aromas:[],fairs:[],careers:[],stories:[],letters:[],years:0};
const keepUnique=(list,value)=>{if(!list.includes(value))list.push(value)};
function rememberYear(s){
 if(!s||s.excerpt||s.ending==null||s.recordedYear)return;
 const career=currentCareer(s);s.careerAtEnd=career;
 s.recordedYear=++shelfMemory.years;
 if(career>=0)keepUnique(shelfMemory.careers,career);
 recipes.forEach((_,i)=>{
  if(discovered(s,i))keepUnique(shelfMemory.vials,i);
  if(hasAroma(s,i))keepUnique(shelfMemory.aromas,i);
 });
 for(const d of s.keepsakes)keepUnique(shelfMemory.fairs,d);
 for(const [i,d] of Object.entries(s.pairs||{}))keepUnique(shelfMemory.stories,Number(i)*10+d.choice);
 if(s.secret!=null)keepUnique(shelfMemory.letters,s.secret);
 const year={n:s.recordedYear,ending:s.ending,title:(careers[career]||beginner)[0],nature:disposition(s)[0],line:endingMemory(s)};
 shelfMemory.yearsLog=[year,...(shelfMemory.yearsLog||[])].slice(0,12);
}
function endingMemory(s){
 const entries=Object.entries(s.pairs||{}).sort((a,b)=>b[1].turn-a[1].turn);
 const actor=actors[endingIds.indexOf(s.ending)];
 const memory=entries.find(([i])=>duets[i].who.includes(actor))||entries[0];
 const fair=Object.entries(s.fairReviews||{}).filter(([,v])=>v.place===1).pop();
 const details=[];
 if(memory){
  const [i,r]=memory,d=duets[i],a=d.answers[r.choice];
  details.push('我又想起「'+d.title+'」那一天。'+a[2]);
 }
 if(fair)details.push(fairs.find(f=>f.m===Number(fair[0])).title+'的首獎緞帶，還繫在那只瓶子上。');
 if(s.secret!=null)details.push(secretEnd[s.secret][2]);
 else if(s.oldPage)details.push('去年那枚書籤還在。今年，我在背面添了一行新的字。');
 if(!details.length)details.push('這一年，我交出了 '+s.orders+' 張月單，記下 '+aromaCount(s)+' 種香調。有些事，到明年還想再做一次。');
 return details.join('');
}
function memoryLink(){
 return shelfMemory.years||archive.length?btn('歷年收藏　・　'+archive.length+' 個結局　›','memories','full'):'';
}
function memoryShelf(s){
 const v=shelfMemory;
 const block=(title,list)=>'<details class="journal"><summary>'+title+'　'+list.length+'</summary><p>'+list.join('、')+'</p></details>';
 return '<p class="minor">完成旅程後留下的收藏。舊圖鑑可翻閱，這一年的配方和材料要親自取得。</p>'+
 block('已收集的結局',archive.map(i=>endings[i][0]))+block('走過的職業',v.careers.map(i=>careers[i][0]))+
 '<details class="journal"><summary>歷年藥水　'+v.vials.length+' / '+recipes.length+'</summary>'+v.vials.map(i=>row(tile(i,44,true),recipes[i][0],v.aromas.includes(i)?'✦ '+handNotes[i][0]:recipes[i][6])).join('')+'</details>'+
 block('節慶紀念品',v.fairs.map(m=>fairs.find(f=>f.m===m).token))+
 block('來訪故事',v.stories.map(code=>{const d=duets[Math.floor(code/10)];return d.title+'・'+d.answers[code%10][0]}))+
 (v.letters.length?block('書籤裡的信',v.letters.map(i=>secretEnd[i][0])):'')+
 (v.yearsLog||[]).map(y=>'<article class="decision"><small>第 '+y.n+' 年　・　'+endings[y.ending][0]+'</small><b>'+escapeText(y.title)+'　'+escapeText(y.nature)+'</b><p>'+escapeText(y.line)+'</p></article>').join('')+
 btn(s.turn>=yearDays?'回結局':'回手帳',s.turn>=yearDays?'close':'book','full');
}
function journalFinale(s){
 const [title,text]=careers[currentCareer(s)]||beginner;
 const [mood,,,line]=disposition(s);
 return '<section class="growthEnd"><small>澄露的手記</small><b>'+title+'　・　'+mood+'</b><div>'+text+'</div><div>'+line+growthAfter[s.ending]+'</div><div>'+endingMemory(s)+'</div></section>';
}
