// 小壯的番外獨立於三章支線與年底結局，不收錢、不推進遊戲時鐘。
const anlinTales=[
 ['2 月 12 日　門外多了一雙腳印',[
  [narrator,'[圖:anlinknock]門只開了一條縫。小壯一隻腳跨進來，又退了出去。'],
  [3,'[圖:anlinnudge][想]再開大一點。'],
  [9,'[圖:anlinlaugh][笑]才出去一趟，你就胖成這樣啦？'],
  [3,'[圖:anlinpeek][氣]……後面還有一位。'],
  [narrator,'[圖:anlinface]一張橘白色的小臉探了進來。粉紅鼻子旁，沾了幾點橘。'],
  [9,'[圖:anlinkneel][驚]你去哪裡撿到牠的？'],
  [3,'[圖:anlindock]港口。那隻翻倒的魚簍底下。我走一步，牠就跟一步。'],
  [3,'[圖:anlinhesitate]走到這裡，倒不敢進來了。'],
  [narrator,'[圖:anlindoor]澄露把門敞開，往後退了一步。小壯也停下來等牠。'],
  [9,'[圖:anlincloth]來，讓我擦擦。嘴邊是不是沾了麵包屑？'],
  [narrator,'[圖:anlinpaw]手還沒碰到牠，軟軟的白爪子先按住了澄露的鼻尖。'],
  [3,'[圖:anlinsmirk][想]牠說那是花紋。'],
  [9,'[圖:anlinname][笑]好啦，不擦。……Anlin？'],
  [narrator,'[圖:anlinears]兩隻耳朵一下子豎了起來。'],
  [9,'[圖:anlinpalm]我怎麼一看見你，就知道要這樣叫你啊。'],
  [3,'[圖:anlinmeal]我只負責帶路。這半碗是我今天剛好吃不下。'],
  [9,'[圖:anlintomorrow][笑]那明天呢？'],
  [3,'[圖:anlinshare]……明天也剛好。'],
  [narrator,'[圖:anlinsleep]夜裡，Anlin 在澄露懷裡翻了個身。手一放下，就摸得到。'],
  [9,'[圖:anlingoodnight]歡迎回家，Anlin。明天早上見。']
 ]],
 ['紙箱裡的店長',[
  [narrator,'[圖:anlinbox]澄露才剛把藥瓶拿出來，空箱子就長出了一對橘色耳朵。'],
  [3,'[圖:anlinclaim][氣]那是我的。'],
  [9,'[圖:anlinspare]紙箱？'],
  [3,'[圖:anlintwo][羞]……那個位子。牠旁邊那個。']
 ]],
 ['窗邊留兩個位子',[
  [narrator,'[圖:anlinwindow]夕陽落進海裡。窗台上，一條橘尾巴悄悄靠住一條黑尾巴。'],
  [9,'[圖:anlinwait]小壯，今天怎麼沒去港口等船？'],
  [3,'[圖:anlinhome][想]我要等的那個，已經跟我回家了。']
 ]]
];
Object.assign(illustrations,{
 anlinknock:'半掩的門下伸進一隻濕漉漉的黑爪',anlinnudge:'小壯抬起前腳推門',anlinlaugh:'澄露掩著嘴逗小壯',
 anlinpeek:'小壯身後冒出兩隻橘耳朵',anlinkneel:'澄露蹲在門邊問小壯',anlinhesitate:'白爪停在門檻前',
 anlincloth:'澄露拿出手帕',anlinsmirk:'Anlin 舔著白爪，小壯歪著頭看牠',anlinname:'澄露伸手輕輕喚了一聲',
 anlinears:'兩隻橘耳朵豎了起來',anlinpalm:'Anlin 把臉頰靠在掌心',anlintomorrow:'櫥櫃裡還有一個小碗',
 anlinshare:'兩隻貓並肩吃飯',anlingoodnight:'澄露輕輕親了 Anlin 的額頭',anlinclaim:'小壯一爪按住紙箱',
 anlinspare:'澄露抱來另一個紙箱',anlintwo:'兩隻貓擠在同一個紙箱睡著了',
 anlinwait:'澄露陪窗邊的小壯看船',anlinhome:'橘白貓把臉貼上小壯的臉頰',
 anlindoor:'雨後的門口，小壯回頭等一隻橘白貓',anlinface:'Anlin 的粉紅鼻子和嘴邊小小的橘色斑點',
 anlindock:'小壯和 Anlin 一前一後走過魚簍',anlinpaw:'Anlin 把白手手伸到澄露的鼻子上',
 anlinmeal:'小壯把自己的晚餐推到 Anlin 面前',anlinsleep:'Anlin 窩在澄露懷裡睡著了，小壯也睡在身邊',
 anlinbox:'一隻橘白貓佔據了紙箱，小壯在旁邊探頭',anlinwindow:'小壯和 Anlin 靠在窗邊看夕陽'
});
const anlinTitles=new Set(anlinTales.map(([title])=>title));
for(const [title,script] of anlinTales){
 for(const [face,line] of script)indexShot([face,title,line]);
}
// Seven business days per month. The evening of 2/12 is an interlude
// between the February closing report and March mail, including legacy saves.
const afterFebruary=14;
function februaryInterlude(s){
 if(s.turn!==afterFebruary||s.anlin||s.trip||s.closing)return;
 const pending=s.queue.splice(0);
 const march=s.history.findIndex(row=>row[1]==='3 月　'+chapters[2][0]);
 const mail=march<0?[]:s.history.splice(march);
 visitAnlin(s);
 s.history.push(...mail);
 s.queue.push(...pending);
}
function anlinReady(s){
 return !!s&&!s.trip&&!s.closing&&!s.queue.length&&s.turn>=afterFebruary&&s.turn<yearDays;
}
function visitAnlin(s,chapter=0){
 const tale=anlinTales[chapter];
 if(!tale||!anlinReady(s)||(!s.anlin&&chapter))return;
 const [title,lines]=tale;
 s.anlin??={arrived:'2/12',seen:[]};
 const first=!s.anlin.seen.includes(chapter);
 for(const [face,line] of lines){
  if(first)event(s,face,title,line);
  else s.queue.push(...dialogPages([face,title,line]));
 }
 if(first)s.anlin.seen.push(chapter);
}
const anlinIcon=pose=>'<span aria-hidden="true" class="anlinIcon pose'+pose+'"></span>';
function anlinJournal(s){
 if(s.turn<afterFebruary)return '';
 if(!s.anlin)return btn('小壯番外　・　'+anlinTales[0][0],'welcomeCat 0','full green');
 return '<details class="journal anlinJournal"><summary>'+anlinIcon(1)+'Anlin 與小壯　'+s.anlin.seen.length+' / 3</summary>'+
  anlinTales.map(([title],i)=>s.anlin.seen.includes(i)?btn(title+'　▸','welcomeCat '+i,'full'):
   '<small>'+(i===1?'在藥房陪 Anlin 玩紙箱':'傍晚五點後，陪 Anlin 看海')+'</small>').join('')+'</details>';
}
let greetingCat=false;
function catHome(s){
 if(s.turn<afterFebruary)return '';
 if(!s.anlin)return '<button class="doorPaws" data-cmd="welcomeCat 0"><svg viewBox="0 0 28 28" aria-hidden="true"><ellipse cx="5" cy="12" rx="2.6" ry="3.5"/><ellipse cx="11" cy="7" rx="2.7" ry="3.8"/><ellipse cx="18" cy="7" rx="2.7" ry="3.8"/><ellipse cx="24" cy="12" rx="2.6" ry="3.5"/><path d="M6 20Q14 5 22 20Q25 26 17 24Q14 23 11 24Q3 26 6 20"/></svg>回看 2/12</button>';
 const nest=decorNest(s);
 const sleepy=s.hour>=17||s.hour>=12&&s.hour<14;
 const atNest=nest&&(sleepy||nest.type==='box'&&s.hour>=14);
 const pose=greetingCat?1:sleepy?2:s.hour<10?3:0;
 const button='<button class="anlinPet'+(atNest?' inBed':'')+(greetingCat?' hello':'')+'" data-cmd="petCat" aria-label="Anlin" aria-expanded="'+greetingCat+'"'+
  (atNest?' style="left:'+nest.x+'%;top:'+nest.y+'%"':'')+'>'+anlinIcon(pose)+'</button>';
 if(!greetingCat)return button;
 const caption=sleepy?'Anlin 伸出一隻白手手，輕輕搭在你手上。':'Anlin 抬起頭，拿鼻尖碰了碰你。';
 return button+'<div class="petNote" role="group" aria-label="陪陪 Anlin"><span>'+caption+'</span><div>'+
  btn('玩紙箱','welcomeCat 1')+(s.hour>=17?btn('看夕陽','welcomeCat 2'):'')+btn('抱一抱','cuddleCat')+btn('摸摸頭','petCat')+'</div></div>';
}
function catCommand(s,key,arg){
 const wasOpen=greetingCat;
 greetingCat=false;
 if(!anlinReady(s))return false;
 if(key==='welcomeCat'){
  visitAnlin(s,Number(arg));message='';
  ping(76,.4,.04);ping(83,.55,.034,.18);
 }else if(key==='petCat'&&s.anlin){
  greetingCat=!wasOpen;
  message=wasOpen?'Anlin 瞇起眼睛，呼嚕呼嚕。':'';
  ping(79,.35,.03);ping(76,.4,.024,.12);
 }else if(key==='cuddleCat'&&s.anlin){
  s.queue.push([narrator,'Anlin','[圖:anlinsleep]Anlin 在懷裡翻了個身。再抱一下，就一下。']);
  message='';
 }else return false;
 return true;
}
