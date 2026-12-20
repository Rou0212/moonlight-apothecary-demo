const app=document.querySelector('#app');
const scene=document.querySelector('#scene');
document.querySelector('#lights').innerHTML=Array.from({length:25},(_,i)=>
 '<i style="left:'+((i*37)%100)+'%;top:'+(32+i*29%50)+'%;animation-delay:-'+i*.71+'s"></i>').join('');
const storageKey='mistport-v1';
let bookmark=null;
let game=null, panel='', message='', saved=true, archive=[], resume=null,pixel=true;
try{
 const stored=JSON.parse(localStorage.getItem(storageKey)||'null');
 if(stored){
  bookmark=stored.bookmark||null;
  resume=restore(stored.game);
  archive=stored.archive||[];pixel=stored.pixel??true;
  restoreDiary(resume);
 }
}catch{saved=false}
function save(){
 if(game?.excerpt)return;
 if(game)resume=game;
 try{localStorage.setItem(storageKey,JSON.stringify({game:resume,archive,pixel,bookmark}));saved=true}
 catch{saved=false}
}
let audio, music=false, beat=0;
function ping(note,len=.6,vol=.05,delay=0){
 if(!music||!audio)return;
 const osc=audio.createOscillator(),env=audio.createGain(),t=audio.currentTime+delay;
 osc.frequency.value=440*2**((note-69)/12);
 env.gain.setValueAtTime(.0001,t);
 env.gain.exponentialRampToValueAtTime(vol,t+.025);
 env.gain.exponentialRampToValueAtTime(.0001,t+len);
 osc.connect(env).connect(audio.destination);
 osc.start(t);osc.stop(t+len+.02);
}
function melody(){
 if(!music||document.hidden)return;
 const notes=[76,79,83,86,83,79,74,78,81,83,78,74,72,76,79,83,88,86,71,74,78,81,78,74];
 if(beat%6===0)ping([52,50,48,47][beat/6],2.8,.037);
 ping(notes[beat],1.8,.032);
 beat=(beat+1)%notes.length;
}
setInterval(melody,460);
function toggleSound(){
 if(!window.AudioContext)return;
 audio??=new AudioContext();
 music=!music;
 if(music){audio.resume();melody()}else audio.suspend();
}
const money=n=>n.toLocaleString('en-US');
const tile=(i,size=48,item=false)=>item&&i>=9?`<span class="tile item friendshipIcon" style="--sz:${size}px;background-image:url(assets/lesson-pixel-${i}.webp);background-size:100% 100%"></span>`:`<span class="tile ${item?'item':''}" aria-hidden="true" style="--sz:${size}px;background-position:${i%3*50}% ${Math.floor(i/3)*50}%"></span>`;
const btn=(label,cmd,cls='',off=false)=>`<button class="${cls}" data-cmd="${cmd}" ${off?'disabled':''}>${label}</button>`;
const sound=()=>`<button class="sound ${music?'':'muted'}" aria-label="${music?'關閉':'開啟'}音樂與音效" title="音樂與音效" data-cmd="sound">♫</button>`;
const styleButton=()=>btn(pixel?'切換手繪店景':'切換像素店景','style','styleChoice');

function expressiveFace(face,mood,size=96){
 const tone=mood&&Object.prototype.hasOwnProperty.call(emotes,mood)?mood:'';
 const portraitId=[0,1,2,9].includes(face)?({smile:0,shock:2,sad:1}[tone]??face):face;
 return '<span class="face'+(tone?' mood-'+tone:'')+'">'+faceIcon(portraitId,size)+
  (tone?'<span class="emote" aria-hidden="true">'+emotes[tone]+'</span>':'')+'</span>';
}
// Bump the art revision with a new collection so live scenes, preloads
// and replay in the journal always display the same illustrations.
const artRevision='?v=look2';
const cgUrl=pic=>'assets/cg/'+pic+'.webp'+artRevision;
const atlasUrl=sheet=>'assets/story12/'+sheet+'.webp'+artRevision;
function artImage(pic,kind='pathArt'){
 if(!Object.prototype.hasOwnProperty.call(illustrations,pic))return '';
 const atlas=story12Atlas[pic];
 if(atlas)return '<span class="'+kind+' cgAtlas" role="img" aria-label="'+illustrations[pic]+'" style="aspect-ratio:16/9;background-image:url('+atlasUrl(atlas.sheet)+');background-size:300% 400%;background-position:'+atlas.cell%3*50+'% '+Math.floor(atlas.cell/3)*100/3+'%;background-repeat:no-repeat"></span>';
 return '<img class="'+kind+'" '+(kind==='cg'?'fetchpriority="high"':'loading="lazy"')+' src="'+cgUrl(pic)+'" alt="'+illustrations[pic]+'">';
}
function taleCard(s,text,pic,actions=''){
 const [speaker,title,,receipt]=s.queue[0],p=s.trip?.place;
 const landscape=s.trip?.cave?'cavern':p===7&&ebb(s)?'shore lowtide':landscapes[p]||'doorway';
 const cg=artImage(pic,'cg'),detail=detailPages.has(shotKey(title,text));
 const catShot=anlinTitles.has(title);
 const angle=catShot?' catCut ':'';
 const portrait=catShot&&speaker!==narrator?expressiveFace(speaker,readMood(s.queue[0][2])[0],64):'';
 const media=cg?'<span class="storyLens'+angle+'" data-shot="'+pic+'">'+cg+sceneFx(pic,detail)+'</span>':
  '<span class="view '+landscape+' light'+phase(s.hour)+'"></span>';
 const style='tale'+(cg?' artwork':'');
 const open=actions?'<section role="dialog" aria-label="'+title+'" class="'+style+' withReplies">':
  '<button class="'+style+'" data-cmd="next">';
 const end=actions?'</span><div class="answers">'+actions+'</div></section>':
  '<i aria-hidden="true">▸</i></span></button>';
 const dateTag=title===anlinTales[0][0]?'<span class="anlinDate">2 月 12 日</span>':'';
 return '<div class="storyShade">'+open+'<span class="scenePrint">' +media+dateTag+'</span>'+
  '<span class="caption'+(portrait?' catVoice':'')+'">'+portrait+(speaker===narrator?'':'<b>'+names[speaker]+'</b>')+
  '<span>'+text+'</span>'+(receipt?chipify(receipt):'')+end+'</div>';
}
function memoryCard([face,title,line,reward]){
 const [,text]=readMood(line);
 return artImage(pictureFor([face,title,line]))+
  row(faceIcon(face),title+(face===narrator?'':'　'+names[face]),text+(reward?'<br>'+chipify(reward):''));
}
// Keep a full spoken label even when a tiny picture replaces the item name.
const escapeText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function chipify(msg){
 if(!msg)return '';
 const chip=(body,full,type='')=>'<span class="chip '+type+'" title="'+escapeText(full)+'"><span class="forSpeech">'+escapeText(full)+'</span><span aria-hidden="true">'+body+'</span></span>';
 const parts=String(msg).replace(/〔收到\s*|〕/g,'').replace(/，星露 \+1/g,'').replace('大型委託完成！交付','已交付').replace('潮眠藻救回一鍋！','潮眠藻護鍋・')
  .replace(/（含節慶加購 (\d+) 瓶）/,'・節慶 +$1').replace(/，收到\s*(\d+) 幣/,'・收入 $1 幣')
  .split(/・|　|、/).map(v=>v.trim()).filter(Boolean);
 return parts.map(part=>{
  if(/^採集 \d+ 次$/.test(part))return '';
  const number=part.match(/[+×]?\s*\d+(?:\.\d+)?/)?.[0].replaceAll(' ','')||'';
  const item=ingredients.find(([n])=>part.startsWith(n+' '));
  if(item&&number)return chip(item[3]+number,part);
  const bottle=recipes.findIndex(([n])=>part.startsWith(n+' ×')||part.startsWith('已交付'+n));
  if(bottle!==-1)return chip(tile(bottle,25,true)+(part.startsWith('已交付')?number+' ✓':number),part,'vialChip');
  if(part.startsWith('✦ ')&&!part.includes('圖鑑')){
   const found=wilds.find(([n])=>part==='✦ '+n);
   if(found)return chip(found[1]+' '+found[0],part,'discovery');
  }
  if(part.startsWith('潮眠藻'))return chip(kelpIcon+(number||' 護鍋'),part);
  if(part.startsWith('✦ 圖鑑'))return chip('✦ 新圖鑑',part,'discovery');
  if(part.startsWith('火候過頭'))return chip('煉製失敗',part,'missed');
  if(part.startsWith('引航星燈'))return chip(tile(8,25,true)+' 已點亮',part);
  if(/回程 \d/.test(part))return chip('回程 '+number+'h',part);
  if(/好感/.test(part))return chip(escapeText(part.replace(/好感 /,'♥').replace('好感已滿','♥ 滿')) ,part,'heartChip');
  if(number){
   for(const [key,unit] of [['星露','💧'],['經驗','✨'],['來客','👥'],['售出','🧪'],['謝禮','🪙+'],['收入','🪙+'],['營業','🕐'],['共 ','🕐']]){
    if(part.startsWith(key))return chip(unit+number+(unit==='🕐'?'h':''),part);
   }
  }
  return chip(escapeText(part.replace('升到 ','↑ ').replace('已回到藥房，選擇已記入手帳。','✓ 記入手帳')),part);
 }).join('');
}
function fieldResult(s,msg){
 const voyageLine=voyage.some(step=>step[4]===msg);
 if(voyageLine)return '<p class="bottleStory">'+msg+'</p>';
 // Keep the characters' remarks and quiz explanations intact.
 const [quote,prize,detail]=String(msg).match(/^(.*?」)\s*([^　]*)(?:　(.*))?$/)?.slice(1)||[];
 if(quote)return '<p>'+quote+'</p>'+chipify(prize.replace(/^收到/,'').replace('，','・'))+(detail?'<p class="box">'+detail+'</p>':'');
 if(msg.startsWith('轉動黃銅星盤'))return chipify('星砂 × 1・'+msg.split('，').at(-1));
 return '<div class="fieldResult" role="status">'+chipify(msg)+'</div>';
}
const priceNotes=['優惠成交後，下次用原價或優惠開店，會有一位熟客先買。','原價能穩定累積評價，也能迎接熟客。','加價時熟客不回購，長期加價會減少來客。'];
function priceChoices(s){
 return '<div class="priceChoices">'+['優惠 85%','原價','加價 125%'].map((title,i)=>
  '<button data-cmd="price '+i+'" aria-pressed="'+(s.price===i)+'" class="'+(s.price===i?'active':'')+'" title="'+priceNotes[i]+'" aria-describedby="priceHint'+i+'">'+title+'</button>').join('')+
  priceNotes.map((t,i)=>'<small class="priceTip" role="tooltip" id="priceHint'+i+'">'+t+'</small>').join('')+'</div>';
}
function playNotes(){
 const topics=[
 ['第一天，先煮晴橙露','每天 9:00 至 21:00，每月 7 天。先煉晴橙露，交一瓶給小壯，下午開店賣剩下的。新藥預設上架。點「已上架」可撤下。','每次讀書或煉藥花 2 小時。累積 200 點經驗升一級，兩本書各開放新的一章，最多五章。'],
 ['散步與探索','點地面或地名走路，也能用搖桿、方向鍵或 WASD。靠近後按下方按鈕或 E 互動。散步、調查不扣時間。','景點裡的金光藏著線索。走近看看，點左上角的地名可翻閱集章冊。「行動」可採集、辦事或切到近景。退潮時穿過月影海岸的鳥居還能探訪洞窟。','從鎮上或螢草林深處進入迴音林。每日首次進入花 1 小時，當天可免費重返。每晚提燈回復兩格，走過的路和音符會記在地圖上。'],
 ['採集、補料與天氣','材料不夠就點「找材料」。採集每次 1 小時，每趟首次採集得一份星露。港口材料攤每天 9:00 至 17:00 輪賣三種材料，各限購兩份。','點日期下的天氣看四季採集簿。季節、時間和天氣符合時，限定材料會隨採集帶回，每種每天一份，市集不賣。','月影海岸退潮後可穿過鳥居，到洞窟採潮汐晶。漲潮會自動回岸。外島有晚香花、夜露菇和星砂，霧天還有白霧果。'],
 ['煉藥、星露與潮眠藻','快煉、手作都花 2 小時。手作選一味先下鍋，其餘材料會自動加入。裝瓶前都可以調整，關閉不耗材。','研磨、火候和攪拌每答對一項就多一顆星，成功率提升 2%。雨雪天火力加一檔，最高旺火。二星、三星成功時額外獲得 1、2 點經驗。','三星且第一味選對，就會煉出隱藏香調。每種初次成功都能獲得一份星露，配方會記在圖鑑裡。失敗留下的餘燼炭，會自動讓下一次有失敗風險的手作提高 5% 成功率。','一般藥水每鍋三瓶。成功時自動用一份星露多做一瓶。失敗也會耗材，有潮眠藻就自動用一份救回整鍋。引航星燈限一盞，不能出售。','9:00 至 17:00 到港口問阿湛「今天撈到什麼？」第一次一定有潮眠藻，之後每天一次，兩顆心後機率從 30% 升至 50%。','在採集簿用一份限定素材製成花草露，下一鍋原本有失敗風險的藥必定成功，採集紀錄保留。'],
 ['開店、評價與圖示','🕐 時間　👥 來客　🤝 成交率　🧪 瓶數　🪙 星幣　★ 評價　💧 星露　✨ 經驗　♥ 好感','一次開店 1 至 4 小時，13:00 至 17:00 人最多。評價愈高，客人愈常來。流行藥水售價 ×1.2，客人會先買。',...priceNotes],
 ['訂單、節慶與還款','每月 7 日 21:00 前要親自交月單，會預留一瓶。傍晚有時會收到大型委託，接單兩天內可提前交貨。到期時備齊就自動交貨，缺貨只解除預留。','4、7、10、12 月第 2 天有節慶，上架指定藥水，每次開店可多賣至多三瓶。','點右上角看帳本。12 月 7 日 21:00 自動結算，只算現金和已還款。'],
 ['外出、赴約與送禮','外出會預留回程時間。點人物聊天，每個話題 15 分鐘。每天首次聊天好感 +3，聊到喜愛話題再 +3。每月可送一次喜歡的藥，送禮 +12、月單 +6、大型委託 +8。送禮和交單都不耗時間。','手帳「同行的人」可以赴約、重讀。赴約需計入等候及來回，故事 1 小時、謝禮 200 幣，部分選項另花 2 小時。第 2 章需兩顆心（20 點），第 3 章需四顆心（45 點）。第二章的回答會改變後續劇情，錯過月份仍可補。'],
 ['行程與窗邊的便條','點左上角的日期，先看看開店幾小時還能赴約。點時數只會選好提醒，到了貨架再確認營業。','夥伴第二章的兩種選擇都增加 10 點好感。隔天翻開手帳，看看對方留下的便條。米菈的留燈湯要完成第二章並達到三顆心才能學。'],
 ['成長手記與節慶評選','調藥、經營、探索、共感各自累積，滿兩點就能在對應頁面看到提示。手帳會記下妳的專長和稱號。','節慶當天從手帳或貨架參加評選，選定後會收到鎮民的評語和紀念章。每場只能選一次，不花材料和時間。','完成一整年後，下一段旅程可以帶上書籤。稱號和最早發現的香調會留在書籤上。'],
 ['街坊的每日活動','麵包店每天兩份委託選一份，交一瓶藥換兩份材料，不動用預留的藥。研究所轉星盤可得星砂，藥舖答對可得星露，答錯不耗材料。每項每天一次，各花 1 小時。'],
 ['最後一封信','還清後可和完成三章支線的夥伴一起拆信。想邀大家一起登船，再確認小壯、嶼禾、蒔婆婆的故事都已完成，交過至少八張月單，也點亮了引航星燈。']
 ];
 return '<div class="helpNotes">'+topics.map(([name,...lines],i)=>'<details'+(i===0?' open':'')+'><summary>'+name+'</summary>'+lines.map(s=>'<p>'+s+'</p>').join('')+'</details>').join('')+'</div>';
}

function recap(s){
 const d=s.lastDay;
 if(!d)return '';
 const net=d.earned-d.spent;
 return d.month+'/'+d.day+' 小結'+(d.partial?'（更新後）':'')+'　售 '+d.sold+' 瓶'+(d.orders?'・交單 '+d.orders+' 張':'')+'　淨額 '+(net>0?'+':'')+money(net)+' 幣'+(d.sales?'<br>★ '+d.from+' → '+d.to+'　小壯「'+catReport(d)+'」':'');
}
const townNotes=[
 '白帆燈塔換了新透鏡。嶼禾託人送來一籃蜜橙。','菲菲收集空瓶，說是想聽聽哪一個會回話。','螢草林開始冒新芽。蒔婆婆教大家只剪頂上兩片葉子。',
 '燈塔在找舊航海誌的缺頁，拾到請交給嶼禾。','魚攤老闆說，最近總有一條紅線往海上飄。','薄荷已經蓋住小徑旁的石頭，採集時留意腳下。',
 '諾亞上午和傍晚都在燈塔，說海面也有一片星空。','晚香花開了，有人把花盆一字排到門廊外。','秋颱將近，碼頭的船都繫上了雙結。',
 '請各家備好最熟悉的香味，起霧時一起開窗。','洛恩的指南針終於轉了。下午去燈塔，傍晚去港口找他。','上午到港口找菲菲，下午她會去螢草林送麵包。'
];
function rushCard(s){
 const r=s.rush;
 if(!r)return '';
 const {k,qty,pay,who,due,accepted}=r;
 const ready=s.stock[k]>=qty;
 const deadline=dateOf(due);
 return '<div class="commission"><b>✉ 大型委託　'+(accepted?'已接單':'等候回覆')+'</b>'+
 row(tile(k,50,true),people[who].name+' 要 '+recipes[k][0]+' × '+qty,'酬金 '+pay+' 幣・好感 +8<br>庫存 '+s.stock[k]+' 瓶'+(accepted?'・已預留 '+heldForRush(s,k)+' 瓶':''))+
 '<small>'+(accepted?'交貨至 ':'接單至 ')+deadline+'　'+(accepted?'到期自動交貨':'接單後 2 天內交貨')+'</small>'+
 (accepted?btn(ready?'交付 '+qty+' 瓶':'還缺 '+(qty-s.stock[k])+' 瓶，去煉藥',ready?'sendRush':'lab','green full'):btn('接下委託','takeRush','green full'))+
 btn(accepted?'取消並解除預留':'婉拒委託','declineRush','full')+'</div>';
}
function festivalCard(s){
 const f=festival(s)||fairs.find(f=>f.m>month(s)||(f.m===month(s)&&day(s)===1));
 if(!f)return '';
 return '<div class="commission seasonal">'+row(tile(f.k,48,true),(festival(s)?'今日・':'預告・')+f.title+'　'+f.m+' 月 2 日','熱賣　'+recipes[f.k][0]+'・每次最多 +3 瓶',btn('備貨','lab'))+'</div>';
}
function calendar(s){
 return '<h3>節慶紀念品　'+s.keepsakes.length+' / 4</h3>'+fairs.map(f=>row(tile(f.k,42,true),f.m+' 月 2 日　'+f.title,recipes[f.k][0]+' 熱賣・'+(s.keepsakes.includes(f.m)?'已收藏「'+f.token+'」':s.turn>(f.m-1)*7+1?'已結束':f.night?'19:00 相聚':'09:00 相聚'))).join('');
}
const lateFair=s=>s?.closing&&fairs.some(f=>f.night&&f.title===s.queue[0]?.[1]);
function gathering(s,f){
 const [face,title,line]=s.queue[0],who=faces.indexOf(face);
 const [mood,words]=readMood(line),step=f.lines.length-s.queue.filter(item=>item[1]===f.title).length+1;
 const confetti=Array.from({length:18},(_,j)=>'<i style="left:'+((j*37+2)%99)+'%;animation-delay:-'+(j*1.63)+'s"></i>').join('');
 const figure=who===7?'<span class="sprite fisherSprite"></span>':sprite(who===-1?7:who);
 return '<section class="gather view '+f.view+' season'+f.m+'"><div class="sprinkle" aria-hidden="true">'+confetti+'</div>'+
 '<div class="festTitle badge"><small>'+f.m+' 月 2 日　霧汐鎮</small><h2>✦ '+title+' ✦</h2><small>'+recipes[f.k][0]+'・開店加購最多 3 瓶</small></div>'+
 '<div class="guest">'+figure+'</div>'+
 btn(expressiveFace(face,mood,108)+'<div class="grow"><b>'+names[face]+'</b>　<small>'+step+' / '+f.lines.length+'</small><p>'+words+'</p>'+(step===f.lines.length?'<small>收到「'+f.token+'」</small>':'')+'</div><span>▸</span>','next','dialog')+'</section>';
}
function notice(s){
 const k=s.trend,m=month(s);
 const next=routes.flat().filter(step=>step[0]===m+1).map(step=>step[1]).join('〉〈');
 return fairEntry(s)+marketNote(s)+festivalCard(s)+row(tile(k,64,true),recipes[k][0]+'　售價 × 1.2',recipes[k][6]+'。本月上架後客人優先選購，目前每瓶 '+priceOf(s,k)+' 幣。',btn('煉藥','lab','green'))+
 '<h3>霧汐鎮消息</h3><p>'+townNotes[m-1]+'</p>'+
 (next?'<div class="box">下月故事預告　〈'+next+'〉</div>':'')+
 btn('前往貨架','shop','full');
}
function closeOfDay(s){
 const d=s.lastDay,most=Math.max(...d.sales);
 const best=most?d.sales.flatMap((n,i)=>n===most?[recipes[i][0]]:[]).join('、'):'';
 return `<div class="shade dayEnd"><button class="badge tally" data-cmd="dismiss">
 <small>${d.month} 月 ${d.day} 日　✦　${d.rested?'提早休息':'打烊小結'}${d.partial?'（更新後）':''}</small>
 <span class="dailyNet">淨收支　${d.earned>=d.spent?'+':''}${money(d.earned-d.spent)} 幣</span>
 <span>收入 ${money(d.earned)}　支出 ${money(d.spent)}　交單 ${d.orders} 張</span>
 <span>來客 ${d.guests||0} 位　售出 ${d.sold} 瓶${best?'　最暢銷・'+best:''}</span>
 <span>店舖評價　★ ${d.from} → ${d.to}</span>
 ${d.discoveries?.length?'<small>✦ 圖鑑解鎖　'+d.discoveries.map(i=>recipes[i][0]).join('、')+'</small>':''}
 ${d.wild?.length?'<small>❧ 採集　'+d.wild.join('、')+'</small>':''}
 ${d.finalBrew?'<small>'+d.finalBrew+'</small>':''}
 ${d.rush?'<small>'+d.rush+'</small>':''}
 ${growthDusk(s)}<span class="verdict">${portrait(3,'record')}<span>${supper(s)&&s.turn%3===0?supper(s):catReport(d)}</span></span>
 <small>${s.turn===yearDays?'拆開最後一封信':s.turn===afterFebruary&&!s.anlin?'2 月 12 日　✦　門外多了一雙腳印':'繼續遊戲・'+month(s)+' 月 '+day(s)+' 日 9:00'}　▸</small></button></div>`;
}
function cover(){
 return `<div class="cover"><h1>月光藥房</h1><div class="subtitle serif">霧汐鎮的第十三盞燈</div>
 <div class="flex">${resume?btn('繼續遊戲','resume','gold'):''}${btn('開始新旅程',resume?'confirm':'new',resume?'':'gold')}</div>
 ${btn('✦ 選段試玩　›','samples','demoButton')}</div>
 <header>${styleButton()}${sound()}</header>`;
}
function home(s){
 if(decorEditing(s))return decorLayer(s);
 const index=order(s);
 const note=s.filled?'本月已交單':recipes[index][0]+' × 1';
 const hint=s.turn===0&&s.hour===9?'先煉一鍋晴橙露吧。':s.turn===83?'今天 21:00 結算借款。':s.hour>20?'今天可以提早休息了。':'';
 const hot=festival(s)?.k??s.trend,r=s.rush;
 return `${decorLayer(s)}${catHome(s)}${knockButton(s)}<button class="houseEdit" data-cmd="decor">${decorIcon(4)}裝潢</button><header><div class="badge"><button class="planClock" data-cmd="plan"><div class="date serif">${month(s)} 月 ${day(s)} 日　${localClock(s.hour)}</div>
 <small>Lv.${level(s)} ・ 剩 ${21-s.hour}h　${planTag(s)} ›</small></button><button class="weatherLink" data-cmd="fields">${skyLabel(s)}　›</button></div>
 <div class="nav">${btn('✦ '+money(s.cash)+' 幣<br><small>待還 '+money(loan(s)-s.paid)+'<br>評價 ★ '+s.reputation+'</small>','ledger','badge')}${sound()}</div></header>
 <div class="notices">${btn('<div class="flex">'+tile(r?r.k:index,32,true)+'<div><small>'+(r?(r.accepted?'已接大單':'✉ 大型委託'):'本月訂單')+'</small><br>'+(r?(Math.floor(r.due/24)===s.turn?clock(r.due%24)+' 截止':recipes[r.k][0]+' × '+r.qty):note)+'</div></div>','order',r?'note urgent':'note')}
 ${btn('<div class="flex">'+tile(hot,32,true)+'<div><small>'+(festival(s)?.title||'市集公告')+'</small><br>'+recipes[hot][0]+(festival(s)?' +3':' ×1.2')+'</div></div>','notice','note trend')}</div>
 ${message||hint||!saved?'<div class="toast" role="status">'+(message?chipify(message):hint)+(saved?'':'　此處無法自動存檔')+'</div>':''}
 <footer>${[['煉藥','lab',7,'2 小時'],['開店','shop',0,'1–4 小時'],['外出','map',6,'逛城鎮'],['讀書','study',5,'2 小時'],['手帳','book',8,canSign(s)?'✉ 待簽名':s.letterDay&&Object.values(s.letterDay).includes(s.turn-1)?'✉ 新便條':actors.some((_,i)=>appointment(s,i)?.ok)?'✦ 赴約':'查看'],['休息','rest',null,'提早打烊']].map(([title,id,i,time])=>btn((i===null?'<span class="moonRest">☾</span>':tile(i,42))+'<span>'+title+'<small>'+time+'</small></span>',id,'',id==='study'&&!fits(s,2)||id==='map'&&!fits(s,1))).join('')}</footer>`;
}
function row(icon,title,info,button=''){
 return `<div class="row">${icon}<div class="grow"><b>${title}</b><small>${info}</small></div>${button}</div>`;
}
function dialog(s){
 const [face,title,line]=s.queue[0],f=fairs.find(item=>item.title===title);
 if(f&&title===f.title)return gathering(s,f);
 const [mood,text]=readMood(line),pic=pictureFor(s.queue[0]),reward=s.queue[0][3];
 if(pic||face===narrator)return taleCard(s,text,pic);
 return btn(expressiveFace(face,mood,125)+'<div class="grow"><b>'+names[face]+'</b>　<small>'+title+'</small><p>'+text+'</p>'+(reward?chipify(reward):'')+'</div><span>▸</span>','next','dialog');
}
function kelpRow(s){
 return row(kelpIcon,'潮眠藻 × '+s.kelp,'失敗時自動救回 1 鍋',btn('找阿湛','fisher'));
}
function fisherPage(s){
 return `<div class="fisherCard">
  <div class="catchArt"><img src="assets/zhan.webp" alt="阿湛坐在魚箱上，手裡拿著一瓶潮眠藻"><span class="sprite fisherSprite" aria-hidden="true"></span></div>
  <h3>阿湛　<small>港口漁夫　♥ ${hearts(s,fisher)}/5</small></h3>
  <p>「我在等魚下班。牠下班了，我也就能回家。」</p>
  <div>阿湛嫌搬魚要來回跑六趟，乾脆一次扛三箱。省下來的時間，他全拿去坐在碼頭看浮標。小壯知道，挨著他坐就有魚吃。</div>
  ${row(kelpIcon,'潮眠藻 × '+s.kelp,'失敗時自動救回 1 鍋')}
  <p class="box">港口 9–17 點・問「今天撈到什麼？」<br>首次必得　每天 1 次　30% → ♥♥ 50%${s.catchDay===s.turn?'<br>今天已收網，明天再來吧。':''}</p>
  ${s.trip?btn('繼續聊天','close','green full'):btn('前往地圖','map','green full')}
 </div>`;
}
// The brew counters are the source of truth, even after selling the final bottle.
const bottleStories=[
 '連下七天雨的那年，菲菲把一滴晴橙露抹在麵包上。小壯在窗邊追著那塊陽光，從早餐睡到午茶。',
 '阿湛說這一瓶裝的是離岸三里的風。問他怎麼捉的，他說只要在船上張著口袋，睡一覺就好。',
 '嶼禾睡不著時總要數燈。有一晚，他把安夢香擱在床邊，數到第三盞就夢見天亮。',
 '洛恩每到一座島，就請人對著瓶口哼一句歌。現在掀開貝殼，偶爾還能聽見有人唱錯了，笑著重來。',
 '米菈嫌霧裡的石階太滑，把藥滴在鞋尖。隔天一早，林子裡多了一串亮晶晶的貓腳印。',
 '第一場夏夜燈會遇上大雨。蒔婆婆把一瓶螢火酒倒進溪裡，整條河替大家提了一夜的燈。',
 '諾亞用它修復一封泡爛的信。最先浮出來的，竟是信紙背面一張偷偷畫下的睡貓。',
 '澄露小時候寄出過一封沒寫地址的信。隔天，信飛回她枕邊，信封上多了一個沾著魚油的掌印。',
 '星砂沉到底，月光貝才慢慢張開。燈芯裡飄出熟悉的橘子香，海上那艘找不到岸的船，終於轉過了頭。',
 '小壯嘴上說不稀罕，卻總把這罐糖放在離自己最近的窗台。','嶼禾把茶留在燈室，他說暖意會陪他等到天亮。','菲菲把新配方夾在食譜裡，旁邊畫了一艘小船。','蒔婆婆說春天藏在種子裡，也藏在願意等待的人心裡。','洛恩每次出海都帶這瓶鹽糖，想起家時就吃一小顆。','阿湛用藍繩打了個回家結，願每張漁網都能回岸。','米菈把這份湯留給晚歸的客人，無論那扇門何時敲響。','諾亞說用它畫過的星圖，即使在深夜也看得清。'
];
let bottlePage=0,albumFrom='book';
const plate=i=>String(i+1).padStart(2,'0');
function albumButton(s){
 return btn('✦ 藥水圖鑑　'+discoveredCount(s)+' / '+recipes.length,'album','full albumLink');
}
function bottleArt(i,paint){
 if(i>=9)return '<span class="vial friendshipIcon" role="img" aria-label="'+recipes[i][0]+(paint?'手繪圖':'像素圖')+'" style="background-image:url(assets/lesson-'+(paint?'paint':'pixel')+'-'+i+'.webp);background-size:100% 100%"></span>';
 return '<span class="vial '+(paint?'paint':'dots')+'" role="img" aria-label="'+recipes[i][0]+(paint?'手繪圖':'像素圖')+'" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*50+'%"></span>';
}
function album(s){
 const total=discoveredCount(s);
 return '<div class="albumInfo"><b>✦ '+(total===recipes.length?'全數收集':'已收錄')+'　'+total+' / '+recipes.length+'</b><small>'+(total===recipes.length?'每一頁都填滿了。小壯在末頁蓋了個爪印。':'第一次煉製成功，就能翻開這一頁。')+'</small></div>'+
 '<div class="albumGrid">'+recipes.map(([name,min],i)=>{
  const open=discovered(s,i);
  return btn('<small>№ '+plate(i)+'</small>'+(open?bottleArt(i,true):'<span class="mystery">?</span>')+
   '<b>'+(open?name:'未收錄')+'</b><small>'+(hasAroma(s,i)?'✦ '+handNotes[i][0]:open?'煉成 '+s.made[i]+' 次':i>=9?'友情配方':'Lv.'+min+' 起')+'</small>',open?'bottle '+i:'locked','leaf',!open);
 }).join('')+'</div>'+
 '<div class="albumNav">'+btn(albumFrom==='lab'?'回煉藥鍋':albumFrom==='book'?'回手帳':'回結局',albumFrom)+
 (s.turn<yearDays&&albumFrom!=='lab'?btn('前往煉藥鍋','lab','green'):'')+'</div>';
}
function bottleEntry(s,i){
 if(!discovered(s,i))return album(s);
 const [name,min,,,needs,,use]=recipes[i];
 const ids=recipes.flatMap((_,k)=>discovered(s,k)?[k]:[]),idx=ids.indexOf(i);
 const first=s.firstBrew?.[i],date=Number.isFinite(first)?dateOf(first)+' 初煉':'';
 const fans=people.filter((_,k)=>favorite[k].includes(i)).map(p=>p.name);
 return '<div class="folio"><div class="bottleHeading"><small>№ '+plate(i)+'　·　Lv.'+min+'</small><h3>'+name+'</h3><span>'+use+'</span></div>'+
 '<div class="duo">'+[true,false].map(paint=>'<figure>'+bottleArt(i,paint)+'<figcaption>'+(paint?'手繪':'像素')+'</figcaption></figure>').join('')+'</div>'+
 '<p class="bottleStory">'+bottleStories[i]+'</p>'+(i===15&&signatureOf(s)?'<div class="autograph">'+signatureOf(s)+'</div>':'')+
 '<div class="details"><b>配方</b>　'+needs.map(k=>ingredients[k][0]).join('、')+'<br><b>原價</b>　'+(i===8?'劇情物品，無法販售':retail(i)+' 幣／瓶')+
 (fans.length?'<br><b>喜愛</b>　'+fans.join('、'):'')+
 '<small>'+date+(date?'　':'')+'成功煉製 '+s.made[i]+' 次</small>'+handRecord(s,i)+'</div></div>'+
 '<div class="albumNav">'+btn('‹ 上一頁','bottle '+ids[idx-1],'',idx===0)+btn('圖鑑目錄','album','green')+btn('下一頁 ›','bottle '+ids[idx+1],'',idx===ids.length-1)+'</div>';
}
let wanted=0;
const materialName=k=>ingredients[k][0];
const shortageText=(s,i)=>missing(s,i).map(materialName).join('、');
const marketPreview=s=>wares(s).map(k=>materialName(k)+(stockAtMarket(s,k)?'':'（售完）')).join('、');
function marketNote(s){
 const open=s.hour+travel[0]<17;
 return '<div class="box dockNote"><b>港口材料攤　'+(s.hour>=17?'已收攤':'9:00～17:00')+'</b><br>'+
  marketPreview(s)+'<br><small>'+(s.glut.some(x=>x>=3)?'攤商說：最近有些藥水供應多，輪流上架會更好。<br>':'')+(open?'每日換貨・每款限購 2 份':'今日已趕不上，可外出採集')+'</small></div>';
}
function market(s){
 const closed=s.hour>=17;
 return '<div class="stallTop"><b>'+day(s)+' 日　'+clock(s.hour)+'</b><span>✦ '+money(s.cash)+' 幣</span></div>'+
 '<p>'+(closed?'今日已收攤，明早換貨。現在仍可在港口採集。':'17:00 收攤・購買不耗時')+'</p>'+
 wares(s).map(k=>{
  const [name,price,,icon]=ingredients[k],n=stockAtMarket(s,k);
  const needed=s.trip.recipe!=null&&missing(s,s.trip.recipe).includes(k);
  return row('<span class="supplyIcon">'+icon+'</span>',name+(needed?'・缺料':''),'手上 '+s.bag[k]+' 份　攤上 '+n+' 份',
   btn(closed?'已收攤':!n?'售完':price>s.cash?'錢不夠':'買 1 份<br>'+price+' 幣','buy '+k,'green',!canBuy(s,k)));
 }).join('')+btn('回港口','close','full');
}
function sources(s,i){
 const lack=missing(s,i);
 const sites=[...new Set(lack.map(k=>ingredients[k][2]))];
 const sale=lack.filter(k=>stockAtMarket(s,k)>0);
 return row(tile(i,54,true),recipes[i][0],lack.length?'還缺 '+shortageText(s,i):'材料齊全')+
 '<h3>去哪裡採？</h3>'+sites.map(p=>{
  const time=2*travel[p]+1;
  const here=lack.filter(k=>ingredients[k][2]===p);
  return row('',places[p],here.map(k=>materialName(k)+' × '+harvest(s,k)).join('、')+'<br>往返含採集 1 次共 '+time+' 小時',
    btn(fits(s,time)?'前往':'時間不足','visit '+p,'green',!fits(s,time)));
 }).join('')+marketNote(s)+
 (sale.length&&s.hour+travel[0]<17?btn('到港口買'+sale.map(materialName).join('、')+'・往返 1 小時','toMarket','full green'):'')+
 btn('回煉藥鍋','lab','full');
}
function lab(s){
 return planReminder(s,2)+routineEntry(s)+albumButton(s)+(s.infusion?'<p class="box">'+s.infusion+'花草露・下次有失敗風險時必成</p>':'')+
 '<div class="brewIntro"><div><b>每鍋 2 小時 ・ '+amount(s,0)+' 瓶</b><small>✦ 隱藏香調 '+aromaCount(s)+'/'+handNotes.filter(Boolean).length+'　星露 × '+s.dew+
 (s.ember?'　餘燼炭 × '+s.ember:'')+'</small></div>'+btn('材料袋','bag')+'</div>'+
 (s.kelp?kelpRow(s):'')+
 recipes.map(([name,min,,,needs],i)=>{
  if(!recipeKnown(s,i))return '';
  const lock=level(s)<min,lack=missing(s,i),done=i===8&&s.made[8];
  const detail='<span class="formula">'+needs.map(k=>'<span class="'+(s.bag[k]?'':'needItem')+'" title="'+materialName(k)+'"><span aria-hidden="true">'+ingredients[k][3]+'</span><span class="forSpeech">'+materialName(k)+'</span>'+(s.bag[k]?'×'+s.bag[k]:' 缺')+'</span>').join('')+'</span>';
  return row(tile(i,53,true),name+' <span class="brewPrice">'+(i===8?'劇情物品':(i===s.trend?'✦ ':'')+priceOf(s,i)+' 幣'+demandLabel(s,i))+'</span>',(i===8?'限煉一盞，無法販售<br>':'')+(done?'已收進手帳':detail+(i===8||lock?'':'庫存 '+s.stock[i]+'　')+(lock?'':'成功 '+rate(s,i)+'%'+(s.kelp&&rate(s,i)<100?'・潮眠藻保護':''))),
   done||lock?btn(done?'已點亮':'Lv.'+min,'brew '+i,'green',true):
   lack.length?btn('找材料','source '+i,'findMats'):
   handActions(s,i));
 }).join('');
}
function shop(s){
 const hold=!s.filled&&s.stock[order(s)]>heldForRush(s,order(s)),f=festival(s);

 const delta=reputationChange[s.price];
 return fairEntry(s)+planReminder(s,0)+(f?'<div class="box">✦ '+f.title+'　額外售出 '+recipes[f.k][0]+' × '+festivalSales(s)+'（上限 3 瓶，需上架）</div>':'')+
 (s.rush?btn('大型委託・'+recipes[s.rush.k][0]+' × '+s.rush.qty+(s.rush.accepted?'　已預留 '+heldForRush(s,s.rush.k)+' 瓶':'　查看'),'order','full'):'')+
 '<b>店舖評價　★ '+s.reputation+'</b>'+priceChoices(s)+
 '<div class="priceStats" aria-live="polite">'+
  [['★','每小時評價',(delta>0?'+':'')+delta+'/h'],['👥','每小時來客',visitors(s).toFixed(2)+'/h'],['🤝','成交率',odds(s)+'%'],['🧪','可售',stockCount(s)+' 瓶']].map(([icon,label,n])=>'<span title="'+label+'"><i aria-hidden="true">'+icon+'</i><span class="forSpeech">'+label+'</span>'+n+'</span>').join('')+'</div>'+
 '<div class="peakInfo"><span>13–17 點人最多</span><span>✦ '+recipes[s.trend][0]+' ×1.2'+(loyalCount(s)?'　熟客 +1':'')+'</span></div>'+
 '<div class="hoursGrid">'+[1,2,3,4].map(h=>btn('營業 '+h+' 小時<br><small>'+(fits(s,h)?'到 '+clock(s.hour+h):'時間不足')+(fits(s,h)&&planRisk(s,h)?'<br>'+planRisk(s,h):'')+'</small>','sell '+h,'green'+(planRisk(s,h)?' planWarning':'')+(currentPin(s)!=null&&s.plan.suggest===s.hour+h?' planSelected':''),!stockCount(s)||!fits(s,h))).join('')+'</div>'+
 (hold?btn('已保留 '+recipes[order(s)][0]+' × 1　交付訂單','order','full'):'')+
 (s.stock.some(Boolean)?s.stock.map((n,i)=>n&&i!==8?row(tile(i,48,true),(i===s.trend?'✦ ':'')+recipes[i][0]+' × '+n,priceOf(s,i)+' 幣／瓶'+demandLabel(s,i)+(glutFactor(s,i)<.95?'・市場供應充足':'')+(reserved(s,i)?'　已預留 '+reserved(s,i)+' 瓶':''),btn(s.shelf[i]?'已上架 ✓':'上架','shelf '+i,s.shelf[i]?'active':'')):'').join(''):'<p class="box">貨架空了，先去煉一鍋吧。</p>')+
 btn('前往煉藥鍋','lab','full');
}
function study(s){
 return row(tile(0,75),'澄露　Lv.'+level(s),'累積經驗 '+s.xp+'　'+(level(s)===8?'已達最高等級':'再 '+(200-s.xp%200)+' 點升級'))+
 '<p class="box">每章　🕐 2h　✨ +16　能力 +1</p>'+
 ['火候與月相','港邊的待客學'].map((title,i)=>{
  const n=i?s.charm:s.skill;
  return row(tile(i?4:7),title+'　'+n+'/5',(i?'成交率':'煉藥成功率')+' ＋2%',btn(n===5?'已讀完':canStudy(s,i)?'讀一章・2 小時':'需 Lv.'+(n+1),'studyNow '+i,'green',!canStudy(s,i)||!fits(s,2)));
 }).join('');
}
function orderPage(s){
 const i=order(s),r=recipes[i];
 return rushCard(s)+'<h3>本月訂單</h3>'+row(tile(i,74,true),people[client(s)].name+' 的委託・'+r[0]+' × 1　委託金 '+reward(s)+' 幣','需求 Lv.'+r[1]+'　庫存 '+s.stock[i]+' 瓶')+
 '<p class="box">7 日 21:00 前交付　♥ +6<br>自動預留 1 瓶・已交 '+s.orders+' / 12</p>'+
 btn(s.filled?'本月已交單':s.stock[i]>heldForRush(s,i)?'交付訂單':'先去煉製',s.stock[i]>heldForRush(s,i)?'deliver':'lab','green full',s.filled);
}
function ledger(s){
 const available=loan(s)-s.paid;
 return catLedger(s)+(s.lastDay?'<div class="box">'+recap(s)+'</div>':'')+
 (s.legacy?'<small>舊版庫存星燈已按原價折算 '+money(s.legacy)+' 幣，計入收入。</small>':'')+
 (s.credit?'<p class="box">舊存檔沿用已付款項，44,000 幣借款已依過去月份折抵 '+money(s.credit)+' 幣。</p>':'')+
 '<h3>白帆燈塔修繕借據</h3>已還 '+money(s.paid)+' ／ '+money(loan(s))+' 幣<meter min="0" max="'+loan(s)+'" value="'+s.paid+'"></meter>'+
 '<div class="box">開店資金　260 幣<br>銷售與委託　＋'+money(s.earned)+' 幣<br>材料與其他支出　－'+money(s.spent)+' 幣<br>已還款　－'+money(s.paid)+' 幣<hr>現金　'+money(s.cash)+' 幣</div>'+
 '<p class="box">年底自動用現金清償餘款。還差 '+money(Math.max(0,available-s.cash))+' 幣，平均每個剩餘小時需淨賺 '+Math.ceil(Math.max(0,available-s.cash)/((yearDays-1-s.turn)*12+21-s.hour))+' 幣。</p>'+
 btn('先還 '+money(Math.min(1000,available,s.cash))+' 幣','pay 1000','full',!available||!s.cash)+btn('盡量還款','pay '+debt,'green full',!available||!s.cash);
}
let readingRoute=0;
function book(s){
 return tryAgain(s)+fairEntry(s)+mailEntry(s)+growthButton(s)+btn('今日行程　・　試排開店與赴約','plan','full')+fieldBtn(s)+btn('✦ 同行的人　・　支線赴約與重讀','paths','full green meetBook')+albumButton(s)+anlinJournal(s)+'<div class="journalNav">'+[['材料袋','bag'],['帳本','ledger'],['市集公告','notice'],['故事回顧','story'],['風景明信片','postcards'],['玩法','help']].map(([n,c])=>btn(n,c)).join('')+'</div>'+
 row(tile(0,62),'澄露　Lv.'+level(s)+'　經驗 '+s.xp,'調藥 '+s.skill+'/5　待客 '+s.charm+'/5<br>月單 '+s.orders+'/12　大型委託 '+s.completed+' 張')+
 '<details class="journal"><summary>夥伴與喜好　'+actors.length+' 位</summary>'+actors.map((k,i)=>row(portrait(k,'record'),people[k].name+'　'+heartBar(s,k)+'　'+s.affinity[k]+' 點','喜歡'+favorite[k].map(j=>recipes[j][0]).join('、')+(s.gifted[k]===month(s)?'・已送禮':'')+'<br>'+schedule(k),k===fisher?btn('人物誌','fisher'):btn('支線','paths'))).join('')+'</details>'+
 (s.made[8]?row(tile(8,50,true),'引航星燈','已點亮，留給小滿號。'):'')+
 oldPage(s)+fairMementos(s)+'<details class="journal"><summary>節慶紀念品　'+s.keepsakes.length+' / 4</summary>'+calendar(s)+'</details>'+

 '<details class="journal"><summary>結局收藏　'+archive.length+' / '+endings.length+'</summary><p>'+endings.map(([title],i)=>archive.includes(i)?title:'？').join('　')+'</p><small>清償後可選擇拆信的夥伴。隱藏條件見「玩法」。</small></details><div class="journalNav options">'+styleButton()+btn('回標題','title')+'</div><small>'+(s.excerpt?'選段試玩不會寫入旅程存檔。':saved?'進度已存到這個瀏覽器。':'瀏覽器無法儲存進度。')+'</small>';
}
function contents(s){
 switch(panel){
  case 'growth':return ['澄露的成長手記',growthPage(s)];
  case 'plan':return ['今日行程',openPlan(s)+tryAgain(s)];
  case 'letters':return ['窗邊的便條',mailPage(s)+tryAgain(s)];
  case 'samples':return ['選段試玩',sampleShelf()];
  case 'review':return ['節慶評選',fairPage(s)+tryAgain(s)];
  case 'fields':return ['四季採集簿',fieldBook(s)];
  case 'venue':return [venueTitles[s.trip.place],venue(s)];
  case 'result':return [places[s.trip.place],fieldResult(s,message)+btn('知道了','close','green full')];
  case 'album':return ['藥水圖鑑',album(s)];
  case 'bottle':return ['藥水圖鑑',bottleEntry(s,bottlePage)];
  case 'confirm':return ['開始新旅程','<p>這會重設本輪進度和藥水圖鑑，已收集的結局會保留。</p>'+(bookmark?btn('帶上「'+escapeText(bookmark.title)+'」的書籤重來','inherit','full green')+'<small>保留上次的稱號紀念與一則香調線索。金幣、好感和能力重新累積。</small>':'')+btn('從頭開始','new','full')];
  case 'knock':return knockPage(s);

  case 'routine':return ['備貨開店',routinePage(s)];
  case 'runReport':return ['今日營業',routineReport(s)];
  case 'lab':return ['月光煉藥鍋',lab(s)];
  case 'craft':return ['手作 ・ '+recipes[brewDraft.i][0],craftPage(s)];
  case 'crafted':return [brewDraft.result.ok?'裝瓶完成':'鍋底的禮物',handReceipt(s)];
  case 'fisher':return ['港口人物誌',fisherPage(s)];
  case 'notice':return ['市集公告',notice(s)];
  case 'market':return ['港口材料攤',market(s)];
  case 'source':return ['尋找材料',sources(s,wanted)];
  case 'bag':return ['材料袋',fieldBtn(s)+marketNote(s)+kelpRow(s)+row(tile(6,42),'星露 × '+s.dew,'首採 +1　煉成時用一份，多 1 瓶')+ingredients.map(([n,p,l,icon],i)=>row('<span style="font-size:25px">'+icon+'</span>',n+' × '+s.bag[i],places[l]+' 採集 '+harvest(s,i)+' 份'+(s.hour<17&&stockAtMarket(s,i)?'　今日攤價 '+p+' 幣／份':''))).join('')+btn('回煉藥鍋','lab','full')];
  case 'shop':return ['今日貨架',shop(s)];
  case 'study':return ['窗邊書桌',study(s)];
  case 'order':return ['訂單夾',orderPage(s)];
  case 'ledger':return ['收支與還款',ledger(s)];
  case 'book':return ['魔女手帳',book(s)];
  case 'paths':return ['同行的人',pathsPage(s)];
  case 'reread':return [routeTitles[readingRoute],readPath(s,readingRoute)];
  case 'postcards':return ['風景明信片',postcards()];
  case 'story':return ['故事回顧',s.history.slice().reverse().map(memoryCard).join('')];
  case 'rest':return ['提早休息','<p>現在是 '+clock(s.hour)+'，還有 '+freeHours(s)+' 小時。'+(s.turn===83?'今天是最後一天，休息後會結算借款。':s.turn===afterFebruary-1?'打烊後，迎接 2 月 12 日的特別夜晚。':'休息後會進入 '+dateOf((s.turn+1)*24+9)+'。')+'</p>'+
  (!s.filled&&day(s)===7?'<p class="box">本月訂單尚未交付。</p>'+btn('查看月單','order','full'):'')+
  btn('確定打烊','sleep','green full')+btn('繼續今天','close','full')];
  case 'help':return ['小壯的開店筆記',playNotes()];

 }
}
function finale(s){
 const body=s.ending===null?'<small>'+chipify(message)+'<br>'+recap(s)+'</small><h2>'+(s.paid===loan(s)?'借據已清償':'還差 '+money(loan(s)-s.paid)+' 幣')+'</h2><p>小滿號的信，靜靜躺在櫃檯上。</p>'+choices(s).map(i=>btn(['打開信封','自己拆信','和小壯一起','和嶼禾一起','和蒔婆婆一起','邀大家一起登船','和菲菲一起','和洛恩一起','和米菈一起','和諾亞一起','和阿湛一起'][i],'finish '+i,'full gold')).join(''):
 '<small>'+(s.excerpt?'選段試玩　✦　結局預覽':'旅程結束　✦　結局收藏 '+archive.length+' / '+endings.length)+'</small><h2>'+endings[s.ending][0]+'</h2>'+growthFinale(s)+'<details class="endingLog"><summary>重讀最後一封信</summary>'+s.history.filter(r=>r[1]===endings[s.ending][0]).map(memoryCard).join('')+'</details><small>已還 '+money(s.paid)+' 幣　交單 '+s.orders+' 張　Lv.'+level(s)+'</small>'+(s.excerpt?'':btn('回到標題','title','gold full'));
 return '<div class="shade"><section class="final badge">'+tile(8,95)+body+tryAgain(s)+albumButton(s)+'</section></div>';
}
let brewing=false;

let sellingTimer=0;
function saleDone(){
 clearTimeout(sellingTimer);
 sellingTimer=0;
 brewing=false;
 render();
}
function sellEffect({sold,total,guests}){
 brewing=true;
 const n=Math.max(1,Math.min(sold,6));
 const walkers=Array.from({length:n},(_,j)=>{
  const k=[5,2,0,4,1,6,7][(game.turn+j)%7];
  return '<span class="walker'+(!sold?' leave':'')+'" style="--delay:'+j*290+'ms">'+portrait(k)+'<b>'+(sold?'🪙':'💭')+'</b></span>';
 }).join('');
 const amount=sold?'+'+money(total)+' 幣':guests?'未售出':'暫時沒有客人';
 app.innerHTML='<div class="shade selling"><button class="saleStage badge" data-cmd="skipSale" aria-label="略過開店動畫">'+
  '<span class="counter" aria-hidden="true">'+walkers+'</span><strong class="coins" role="status">'+amount+'</strong><span class="skipSale">▸</span></button></div>';
 sellingTimer=setTimeout(saleDone,1170+(n-1)*290);
}
let priceHold=0,showingPrice=false;
function hidePrices(){
 clearTimeout(priceHold);
 app.querySelector('.priceTip.peek')?.classList.remove('peek');
}
app.addEventListener('pointerdown',e=>{
 const b=e.target.closest('.priceChoices button');
 hidePrices();showingPrice=false;
 if(b)priceHold=setTimeout(()=>{
  if(!b.isConnected)return;
  showingPrice=true;
  app.querySelector('#'+b.getAttribute('aria-describedby')).classList.add('peek');
 },430);
});
app.addEventListener('contextmenu',e=>{if(e.target.closest('.priceChoices button'))e.preventDefault()});
for(const name of ['pointerup','pointercancel','pointerleave'])app.addEventListener(name,hidePrices);

function brewEffect(i){
 brewing=true;
 app.innerHTML='<div class="shade mixing" role="status"><div class="badge"><div class="kettle" style="--liquid:'+recipes[i][5]+'">'+tile(7,98)+'<i></i><i></i><i></i><i></i></div>正在調製'+recipes[i][0]+'…</div></div>';
 setTimeout(()=>{brewing=false;render()},850);
}
function render(){
 stopWalking?.();
 groupIllustration(game);
 document.querySelector('main').classList.toggle('pixel',pixel);
 const s=game;
 scene.hidden=!!s?.trip||['map','directory','mist'].includes(panel)||lateFair(s)||!!(s&&s.queue.length&&festival(s)?.title===s.queue[0][1]);
 document.querySelector('#lights').hidden=scene.hidden;
 document.querySelector('#signature').textContent=s&&s.turn<yearDays?'店舖評價 '+s.reputation+'　✦　訂單 '+s.orders+'/12':'霧汐鎮　✦　月光藥房';
 scene.className=s?.closing?'night':s?['morning','','night'][phase(s.hour)]:'';
 const area=!panel&&!chat&&canRoam(s)&&!s.trip.nearView?areaFor(s):null;
 let html=!s?cover():s.closing&&!lateFair(s)?closeOfDay(s):panel==='map'||panel==='mist'||area?walkPage(s,panel==='mist',area):s.trip?outing(s):panel==='directory'?townPage(s):s.queue.length?dialog(s):s.turn===yearDays?finale(s):home(s);
 if(panel&&!['map','directory','mist'].includes(panel)){
  const [title,body]=contents(s);
  html='<div inert>'+html+'</div><div class="shade" id="backdrop"><section role="dialog" aria-label="'+title+'" class="panel"><div class="line"><h2>'+title+'</h2>'+btn('×','close','close')+'</div>'+growthHint(s,panel)+body+'</section></div>';
 }
 app.innerHTML=html;
 if(panel==='map'||panel==='mist'||area)mountWalk(s,panel==='mist',area);
 if(panel==='craft')updateCraft(s);
 // Fetch just the next illustration while the player reads the current line.
 if(!panel&&s?.queue.length>1){
  const next=s.queue.slice(1,6).map(pictureFor).find(id=>Object.prototype.hasOwnProperty.call(illustrations,id));
 if(next&&next!==pictureFor(s.queue[0]))new Image().src=story12Atlas[next]?atlasUrl(story12Atlas[next].sheet):cgUrl(next);
 }
}
function command(cmd){
 if(sellingTimer&&cmd==='skipSale'){saleDone();return}
 if(brewing)return;
 const sale={};
 const [key,arg]=cmd.split(' '),i=Number(arg);
 const s=game;
 
 if(s?.closing&&key!==(lateFair(s)?'next':'dismiss'))return;
 if(s&&pendingReply(s)&&key!=='reply'&&key!=='sound')return;
 const scroll=app.querySelector('.panel')?.scrollTop||0;
 const prev=panel;
 if(s?.trip?.receipt&&key!=='gather')delete s.trip.receipt;
 panel='';
 if(!diaryCommand(s,key,arg,prev)&&!catCommand(s,key,arg)&&!decorCommand(s,key,arg)&&!knockCommand(s,key,arg)&&!routineCommand(s,key,arg,prev)&&!boatCommand(s,key,arg))switch(key){
  case 'album':
   if(prev!=='bottle')albumFrom=prev==='lab'?'lab':s.turn===yearDays?'close':'book';
   panel='album';break;
  case 'bottle':
   if(discovered(s,i)){bottlePage=i;panel='bottle'}else panel='album';
   break;
  case 'new':game=beginYear(false);message='';break;
  case 'title':game=null;break;
  case 'resume':
   game=resume;message='';
   if(game.trip&&game.mist?.inside)panel='mist';
   else if(game.inTown&&!game.trip&&!game.queue.length&&!game.closing)panel='map';
   break;
  case 'map':if(s&&!s.trip&&!s.queue.length&&s.turn<yearDays)panel='map';break;
  case 'directory':if(prev==='map')panel='directory';break;
  case 'streetTalk':{
   const p=Math.floor(i/10),k=i%10;
   if(prev!=='map'||!places[p]||!present(projected(s,p),p).includes(k)||!setOut(s,p)){panel=prev;break}
   s.trip.fromStreet=true;chat={id:k,topic:-1};break;
  }
  case 'enterWoods':
   if(prev!=='map'||!fits(s,2*travel[2]+Number(s.mist?.day!==s.turn))||s.trailDay===s.turn||!setOut(s,2)){panel=prev;break}
   s.trip.fromStreet=true;
   if(enterMist(s))panel='mist';
   break;
  case 'panorama':if(canRoam(s))s.trip.nearView=true;break;
  case 'trail':if(canRoam(s))delete s.trip.nearView;break;
  case 'deepWoods':
   if(!chat&&canRoam(s)&&s.trip.place===2&&enterMist(s))panel='mist';
   break;
  case 'mistExit':if(s?.mist)s.mist.inside=false;break;
  case 'sound':toggleSound();break;
  case 'style':pixel=!pixel;break;
  case 'close':if(prev==='mist')s.mist.inside=false;else if(prev==='directory')panel='map';break;
  case 'dismiss':
   s.closing=false;message='';
   februaryInterlude(s);
   break;
  case 'sleep':message=action(s,'rest');break;
  case 'infuse':if(infuse(s,i))message='已備好'+s.infusion+'花草露';panel='fields';break;
  case 'waitTide':
   if(s.trip?.place===7&&s.hour<tide(s)&&!chat&&!s.queue.length&&fits(s,tide(s)-s.hour))advance(s,tide(s)-s.hour);
   break;
  case 'cave':
   if(s.trip?.place===7&&ebb(s)&&!chat&&!s.queue.length){
    s.trip.cave=!s.trip.cave;delete s.trip.nearView;
   }
   break;
  case 'quiz':case 'observe':case 'errand':case 'sail':
   if(prev==='venue'){
    const note=localTask(s,key,i);if(note){message=note;panel='result'}
   }
   break;
  case 'gather':
   message=action(s,'gather');
   if(message?.startsWith('✦')){panel='result';ping(86,.55,.045)}
   break;
  case 'reply':reply(s,i);break;
  case 'next':
   s.queue.shift();
   if(s.trip?.invite&&!s.queue.length){goHome(s);message='已回到藥房，選擇已記入手帳。'}
   break;
  case 'attend':chat=null;attend(s,i);break;
  case 'guest':chat=null;meetLocal(s,i);break;
  case 'reread':readingRoute=i;panel='reread';break;
  case 'shelf':s.shelf[i]=!s.shelf[i];panel='shop';break;
  case 'price':s.price=i;panel='shop';break;
  case 'pay':pay(s,i);panel='ledger';break;
  case 'takeRush':takeRush(s);panel='order';break;
  case 'sendRush':if(s.rush?.accepted&&s.stock[s.rush.k]>=s.rush.qty)message=resolveRush(s);break;
  case 'declineRush':message=resolveRush(s,true);break;
  case 'deliver':{
   const k=client(s),before=s.affinity[k],receipt=deliver(s);
   if(receipt)message=receipt+'　'+people[k].name+(before===100?' 好感已滿':' 好感 +'+(s.affinity[k]-before));
   break;
  }
  case 'finish':
   finish(s,i);
   if(!s.excerpt&&s.ending===i){if(!archive.includes(i))archive.push(i);leaveBookmark(s)}
   break;
  case 'source':wanted=i;panel='source';break;
  case 'buy':
   if(prev==='market'&&!chat&&buyMaterial(s,i))ping(81,.32,.05);
   panel='market';break;
  case 'toMarket':case 'visit':
   if(setOut(s,key==='toMarket'?0:i)){
    chat=null;if(prev==='map')s.trip.fromStreet=true;if(prev==='source')s.trip.recipe=wanted;
    if(key==='toMarket')panel='market';
   }
   break;
  case 'beginStory':
  case 'talk':
   if(!s.trip||!present(s,s.trip.place).includes(i)||s.queue.length)return;
   chat=null;if(key==='beginStory')meetLocal(s,i);
   if(!s.queue.length)chat={id:i,topic:-1};
   break;
  case 'follow':s.queue.shift();chat={id:s.trip.actor,topic:-1};break;
  case 'give':{
   if(!chat)return;
   const item=Number.isInteger(i)?i:giftItem(s,chat.id);
   const material=hearts(s,chat.id)>=3?personalGifts[chat.id]:null;
   const gain=give(s,chat.id,item);
   if(gain===undefined)return;
   chat={id:chat.id,gained:gain,item,gift:true,topic:-1,material};break;
  }
  case 'learn':{
   if(!chat)return;const k=chat.id,id=learnRecipe(s,k);if(id==null)return;chat={id:k,topic:-1,lesson:id,material:personalGifts[k]};break;
  }
  case 'ask':
   if(!chat||i>=0&&(!talkReady(s,chat.id,i)||!present(s,s.trip.place).includes(chat.id)||!(dailyTopics(s,chat.id).includes(i)||chat.id===fisher&&i===0)))return;
   chat.gift=false;chat.lesson=null;chat.material=null;
   chat.topic=i;
   chat.catchResult=chat.id===fisher&&i===0?checkNet(s):null;
   chat.gained=remember(s,chat.id,i);
   if(['first','gift'].includes(chat.catchResult)){ping(79,.55,.04,.15);ping(84,.65,.04,.28)}
   break;
  case 'bye':chat=null;break;
  case 'streetBack':case 'return':
   if(!s.trip||chat||s.queue.length)return;
   {
    const k=s.trip.recipe;
    const dest=s.trip.place;
    message=action(s,'visit',dest);
    if(!s.trip){
     if(key==='streetBack'&&!s.queue.length&&!s.closing){panel='map';s.streetPos=townStops[dest].slice(0,2)}
     else delete s.streetPos;
    }
    if(k!=null)message=recipes[k][0]+(missing(s,k).length?'還缺'+shortageText(s,k):'的材料已備齊');
   }
   break;
  case 'craft':panel=beginRemembered(s,i)?'craft':'lab';break;
  case 'handHint':case 'handTune':{
   panel=prev;
   if(prev!=='craft'||!brewDraft)return;
   const step=key==='handHint'?-1:Math.floor(i/10);
   if(step===-1)brewDraft.guide=!brewDraft.guide;
   else if(step>=0&&step<4)brewDraft.mix[step]=i%10;
   ping(62+step*4,.17,.035);updateCraft(s,step);return;
  }
  case 'handCork':{
   if(prev!=='craft'||!brewDraft){panel=prev;return}
   const {mix,i:index}=brewDraft;
   if(!handReady(index,mix)){panel='craft';return}
   message=action(s,'brew',index,Math.random,brewDraft);
   if(!message){panel='lab';break}
   if(!s.closing&&!s.queue.length)panel='crafted';
   ping(76,.45,.045,.08);ping(brewDraft.result.ok?84:60,.6,.04,.23);
   break;
  }
  case 'brew':case 'sell':case 'studyNow':
   message=action(s,key==='studyNow'?'study':key,i,Math.random,sale);
   if(key==='brew'||key==='sell'){ping(79,.5,.06,.12);ping(83,.7,.04,.24)}
   break;
  default:panel=key;
 }
 
 if(game){
  // Keep an invitation or a fresh note within reach, even after closing.
  if(!panel&&!game.trip&&!game.queue.length&&!game.closing&&game.turn<yearDays){
   if(['next','dismiss'].includes(key)&&game.letterDay&&Object.values(game.letterDay).includes(game.turn-1)&&game.mailSeen!==game.turn){
    game.mailSeen=game.turn;panel='letters';
   }else if(key==='sell'&&currentPin(game)!=null){panel='plan'}
  }
  game.inTown=panel==='map'||panel==='directory';
  if(prev==='map'&&key==='close')delete game.streetPos;
 }
 ping(72,.25,.025);
 // Browsing the title screen or returning from an excerpt must not
 // rewrite a full journey, even if it came from an earlier version.
 if(game||key==='style')save();
 if(!panel&&message&&(key==='brew'||key==='sell')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  if(key==='brew'){brewEffect(i);return}
  if(sale.sold!=null){sellEffect(sale);return}
 }
 render();
 if(panel&&prev===panel&&panel!=='bottle'&&app.querySelector('.panel'))app.querySelector('.panel').scrollTop=scroll;
}
app.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(button&&button.closest('.priceChoices')&&showingPrice&&e.detail){showingPrice=false;return}
 if(button?.dataset.cmd&&!button.disabled)command(button.dataset.cmd);
 else if(!button&&e.target.closest('.conversation')&&game?.queue.length>1)command('next');
 else if(e.target.id==='backdrop')command('close');
});
document.addEventListener('keydown',e=>{
 if(sellingTimer&&['Escape','Enter',' '].includes(e.key)){e.preventDefault();saleDone();return}
 if(game?.closing&&!lateFair(game)&&['Escape','Enter',' '].includes(e.key)&&!e.repeat){e.preventDefault();command('dismiss');return}
 if(e.key==='Escape'&&panel)command('close');
 else if(e.key==='Escape'&&chat)command('bye');
 else if(e.key==='Escape'&&game?.trip&&game.queue.length)command('next');
 else if((e.key==='Enter'||e.key===' ')&&game?.queue.length&&!e.repeat&&!e.target.closest('button')){
  e.preventDefault();command('next');
 }
});
render();
