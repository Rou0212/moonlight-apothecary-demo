const app=document.querySelector('#app');
const scene=document.querySelector('#scene');
document.querySelector('#lights').innerHTML=Array.from({length:25},(_,i)=>
 '<i style="left:'+((i*37)%100)+'%;top:'+(32+i*29%50)+'%;animation-delay:-'+i*.71+'s"></i>').join('');
const storageKey='mistport-v1';
let bookmark=null;
let game=null, panel='', message='', saved=true, archive=[], resume=null,pixel=false;
try{
 const stored=JSON.parse(localStorage.getItem(storageKey)||'null');
 if(stored){
  bookmark=stored.bookmark||null;
  resume=restore(stored.game);
  archive=stored.archive||[];pixel=stored.pixel??false;
  if(stored.shelfMemory)Object.assign(shelfMemory,stored.shelfMemory);
  restoreDiary(resume);
  rememberYear(resume);
 }
}catch{saved=false}
function save(){
 if(game?.excerpt)return;
 if(game)resume=game;
 try{localStorage.setItem(storageKey,JSON.stringify({game:resume,archive,pixel,bookmark,shelfMemory}));saved=true}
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
// Appearance is independent of command parameters and layout classes.
const primaryActions=new Set('new inherit resume sell brew handCork rtGo sleep deliver sendRush takeRush studyNow gather buy learn dcPlace dcDone dcGather attend doorGift practice observe errand sail'.split(' '));
const exitActions=new Set('title close bye return streetBack unpin declineRush skipSale'.split(' '));
function btn(label,cmd,cls='',off=false){
 const key=cmd.split(' ')[0],styles=cls.split(/ +/);
 // Older screens pass appearance hints together with layout classes.
 // Normalize only the control label. Never edit dialogue, commands or save data.
 label=String(label).replace(/[　 ]*›(?=$|<)/g,'').replace(/^‹ /,'');
 if(key==='welcomeCat')label=label.replace('　・　','<br>');
 if(styles.includes('planLink'))label=label.replace('　','<br>').replace('＋2h → ','＋2h 回店 ').replace(/(\d+:\d+) → (\d+:\d+)/,'$1 見　$2 回');
 const back=exitActions.has(key)&&!label.startsWith('進入')||/^(?:回手帳|回藥房|回去|回街上|回來訪簿|回地圖|回煉藥鍋|回成長手記|回到|收起|取消|道別|結束對話)/.test(label);
 const action=back?'textBack':primaryActions.has(key)||styles.includes('primary')?'primary':'standard';
 const tokens=styles.filter(c=>c&&!['primary','gold','green'].includes(c));
 if(!styles.includes('dialog')&&!styles.includes('viewFisher'))tokens.push('uiButton',action);
 return '<button class="'+tokens.join(' ')+'" data-cmd="'+cmd+'" '+(off?'disabled':'')+'>'+label+'</button>';
}
const sound=()=>`<button class="uiButton standard sound ${music?'':'muted'}" aria-label="${music?'關閉':'開啟'}音樂與音效" title="音樂與音效" data-cmd="sound">♫</button>`;
const styleButton=()=>btn(pixel?'切換手繪店景':'切換像素店景','style','styleChoice');

function expressiveFace(face,mood,size=96){
 const tone=mood&&Object.prototype.hasOwnProperty.call(emotes,mood)?mood:'';
 const portraitId=[0,1,2,9].includes(face)?({smile:0,shock:2,sad:1}[tone]??face):face;
 return '<span class="face'+(tone?' mood-'+tone:'')+'">'+faceIcon(portraitId,size)+
  (tone?'<span class="emote" aria-hidden="true">'+({smile:'笑',shock:'驚',sad:'💧',shy:'羞',angry:'氣',think:'想'})[tone]+'</span>':'')+'</span>';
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
 const [speaker,title,,receipt]=s.queue[0];
 const cg=artImage(pic,'cg'),detail=detailPages.has(shotKey(title,text));
 const catShot=anlinTitles.has(title);
 const angle=catShot?' catCut ':'';
 const portrait=catShot&&speaker!==narrator?expressiveFace(speaker,readMood(s.queue[0][2])[0],64):'';
 const media=cg?'<span class="storyLens'+angle+'" data-shot="'+pic+'">'+cg+sceneFx(pic,detail)+'</span>':
  paintedView(s);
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
 const chip=(body,raw,type='',full=raw.replace(/^✦ /,''))=>'<span class="chip '+type+'" title="'+escapeText(full)+'"><span class="forSpeech">'+escapeText(full)+'</span><span aria-hidden="true">'+body+'</span></span>';
 const parts=String(msg).replace(/〔收到\s*|〕/g,'').replace(/，星露 \+1/g,'').replace('大型委託完成！交付','已交付').replace('潮眠藻救回一鍋！','潮眠藻護鍋・')
  .replace(/（含節慶加購 (\d+) 瓶）/,'・節慶 +$1').replace(/，收到\s*(\d+) 幣/,'・收入 $1 幣')
  .split(/・|　|、/).map(v=>v.trim()).filter(Boolean);
 return parts.map(part=>{
  if(/^採集 \d+ 次$/.test(part))return '';
  const number=part.match(/[+×]?\s*\d+(?:\.\d+)?/)?.[0].replaceAll(' ','')||'';
  const item=ingredients.find(([n])=>part.startsWith(n+' '));
  if(item&&number)return chip(item[0]+number,part);
  const bottle=recipes.findIndex(([n])=>part.startsWith(n+' ×')||part.startsWith('已交付'+n));
  if(bottle!==-1)return chip(tile(bottle,25,true)+(part.startsWith('已交付')?number+' 已交':number),part,'vialChip');
  if(part.startsWith('✦ ')&&!part.includes('圖鑑')){
   const found=wilds.find(([n])=>part==='✦ '+n);
   if(found)return chip(found[0],part,'discovery');
  }
  if(part.startsWith('潮眠藻'))return chip(kelpIcon+(number||' 護鍋'),part);
  if(part.startsWith('✦ 圖鑑'))return chip('新圖鑑',part,'discovery');
  if(part.startsWith('火候過頭'))return chip('煉製失敗',part,'missed');
  if(part.startsWith('引航星燈'))return chip(tile(8,25,true)+' 已點亮',part);
  if(/回程 \d/.test(part))return chip('回程 '+number+'h',part);
  if(/好感/.test(part))return chip(escapeText(part.replace(/好感 /,'♥').replace('好感已滿','♥ 滿')) ,part,'heartChip');
  if(number){
   for(const [key,unit] of [['星露','💧'],['經驗','✨'],['來客','👥'],['售出','🧪'],['謝禮','🪙+'],['收入','🪙+'],['營業','🕐'],['共 ','🕐']]){
    if(part.startsWith(key))return chip(unit+number+(unit==='🕐'?'h':''),part);
   }
  }
  return chip(escapeText(part.replace(/^✦ /,'').replace('已回到藥房，選擇已記入手帳。','已記入手帳')),part);
 }).join('');
}
function fieldResult(s,msg){
 const voyageLine=voyage.some(step=>step[4]===msg);
 if(voyageLine)return '<p class="bottleStory">'+msg+'</p>';
 // Keep the characters' remarks and lesson notes intact.
 const [quote,prize,detail]=String(msg).match(/^(.*?」)\s*([^　]*)(?:　(.*))?$/)?.slice(1)||[];
 if(quote)return '<p>'+quote+'</p>'+chipify(prize.replace(/^收到/,'').replace('，','・'))+(detail?'<p class="box">'+detail+'</p>':'');
 if(msg.startsWith('轉動黃銅星盤'))return chipify('星砂 × 1・'+msg.split('，').at(-1));
 return '<div class="fieldResult" role="status">'+chipify(msg)+'</div>';
}
const priceNotes=['成交後，下次熟客先買 ×1','原價・評價穩定累積'];
function priceChoices(s){
 return '<div class="priceChoices">'+['優惠 85 折','原價'].map((title,i)=>
  '<button data-cmd="price '+i+'" aria-pressed="'+(s.price===i)+'" class="uiButton standard '+(s.price===i?'active':'')+'" title="'+priceNotes[i]+'" aria-describedby="priceHint'+i+'">'+title+'</button>').join('')+
  priceNotes.map((t,i)=>'<small class="priceTip" role="tooltip" id="priceHint'+i+'">'+t+'</small>').join('')+'</div>';
}
function playNotes(){
 const topics=[
  ["第一天，先煮晴橙露", "每日 09:00–21:00", "每月 7 天", "先煉晴橙露，交 1 瓶給小壯", "下午開店，賣剩下的藥水", "新藥自動上架，點「已上架」可撤下", "讀書、煉藥每次 2h", "升到 Lv.2 需 "+firstLevelXP+" 點經驗", "之後每 "+levelStep+" 點升 1 級", "升級各書開 1 章，每本最多 5 章"],
  ["外出與採集", "點地面、地名或拖搖桿移動", "鍵盤可用 WASD 或方向鍵", "靠近按互動鍵或 E", "「快選」可直達地點", "散步 0h，拜訪計入往返", "抵達後可聊天、採集或辦事", "潮汐晶見月影海岸「石碑航線」"],
  ["採集、補料與天氣", "缺料時點「找材料」", "採集 1h，每趟首採 💧＋1", "港口攤位 09:00–17:00", "每日 3 款，每款限購 2 份", "點天氣查四季採集簿", "季節、時段與天氣符合就自動帶回", "限定材料每種每日 1 份，市集無售", "外島產物見「霧海外島 ／ 小滿號」"],
  ["煉藥、星露與潮眠藻", "手作先選 1 味，其餘自動入鍋", "裝瓶前可重選，關閉不耗材", "研磨、火候、攪拌各答對 1 項", "★＋1，成功率＋2%", "雨雪天提高 1 檔，最高旺火", "成功加成　2 星 ✨1、3 星 ✨2", "三星且首味正確，成功可得隱藏香調", "每種香調首次成功 💧＋1，記入圖鑑", "煉製失敗會留下餘燼炭", "下次有風險的手作自動使用", "成功自動用 💧1 多做 1 瓶", "失敗仍耗材，有潮眠藻自動用 1 份救鍋", "引航星燈限 1 盞，不可販售", "阿湛收網資訊見「港口人物誌」", "花草露見「四季採集簿 ／ 製露」"],
  ["開店、評價與圖示", "🕐 時間　👥 來客　🤝 成交率", "🧪 瓶數　🪙 星幣　★ 評價", "💧 星露　✨ 經驗　♥ 好感　🌊 退潮", "⚠ 重要提醒", "每次營業 1–4h，評價越高客人越多", "連開至少 2h，至少有 1 位客人", "流行藥水的倍率與優先順序見市集公告", "長按原價或優惠看提示"],
  ["訂單、節慶與還款", "月單須親自交付，期限見訂單夾", "大型委託可能在傍晚抵達", "接單後可提前交貨，期限見訂單夾", "到期缺貨只解除預留", "4、7、10、12 月的第 2 天有節慶", "指定藥每次營業最多多售 3 瓶", "競賽見「成長手記與節慶競賽」", "點右上角資金查看帳本", "12/7 21:00 自動結算", "只計現金與已還款"],
  ["外出、赴約與送禮", "外出預留回程，每個話題 15 分", "每人每日首聊基本 ♥＋3", "額外好感見成長手記", "當日首次聊中喜愛話題再 ♥＋3", "每人每月可送 1 次喜歡的藥", "送禮 ♥＋12，送禮與交單 0h", "交單好感見訂單夾", "「夥伴 ／ 同行的人」可赴約或重讀", "額外耗時見作答前提示", "第 2 章需 2 心（20 點）", "第 3 章需 4 心（45 點）", "錯過月份仍可補"],
  ["行程與窗邊的便條", "點左上日期試排行程", "可先設提醒，看看營業後能否赴約", "第 2 章任一回答皆為 ♥＋10", "隔天可讀窗邊的便條", "留燈湯需米菈第 2 章及 3 心"],
  ["夥伴與職業", "雙人來訪需兩人都符合條件", "隔日可讀後續", "在「成長手記」查看職業條件", "達標後可選職業，拆信前可改", "職業與拆信對象分開決定", "帶書籤後，接待 1 組來訪可開信"],
  ["成長手記與節慶競賽", "調藥、經營、探索、共感分開累積", "門檻與加成見「成長手記」", "專長對話每人 1 次，花 15 分", "計入該人當天 2 次聊天", "節慶當天從市集公告或貨架參賽", "分數看主題專長與當季成果", "完成旅程可在下次帶書籤", "保留上次職業與最早發現的香調", "手作對應藥水時預選第一味"],
  ["街坊的每日活動", "三項各限每日 1 次，每次 1h", "麵包店 2 選 1，藥水 1 換材料 2", "不使用預留藥水", "研究所轉星盤得星砂", "藥舖與米菈試藥得星露"],
  ["最後一封信", "還清並完成夥伴 3 章，可一起拆信", "邀大家登船另須完成以下條件", "小壯、嶼禾、蒔婆婆支線全完成", "交付至少 8 張月單，點亮引航星燈"]
 ];
 return '<div class="helpNotes">'+topics.map(([name,...lines],i)=>'<details'+(i===0?' open':'')+'><summary>'+name+'</summary>'+lines.map(s=>'<p>'+s+'</p>').join('')+'</details>').join('')+'</div>';
}

function recap(s){
 const d=s.lastDay;
 if(!d)return '';
 const net=d.earned-d.spent;
 return d.month+'/'+d.day+' 小結'+(d.partial?'（更新後）':'')+'<br>🧪'+d.sold+(d.orders?'・交單 '+d.orders+' 張':'')+'<br>淨額 '+(net>0?'+':'')+money(net)+' 幣'+(d.sales?'<br>★ '+d.from+' 至 '+d.to+'<br>小壯「'+catReport(d)+'」':'');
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
 return '<div class="commission"><b>大型委託　'+(accepted?'已接單':'等候回覆')+'</b>'+
 potionRow(tile(k,50,true),people[who].name+' 要 '+recipes[k][0]+' × '+qty,'酬金 '+pay+' 幣・好感 +8<br>庫存 '+s.stock[k]+' 瓶'+(accepted?'・預留 '+heldForRush(s,k)+' 瓶':''))+
 '<small>'+(accepted?'交貨至 ':'接單至 ')+deadline+'<br>'+(accepted?'到期備齊即交貨':'接單後 2 天內交貨')+'</small>'+
 (accepted?btn(ready?'交付 '+qty+' 瓶':'還缺 '+(qty-s.stock[k])+' 瓶，去煉藥',ready?'sendRush':'lab','full'):btn('接下委託','takeRush','full'))+
 btn(accepted?'取消並解除預留':'婉拒委託','declineRush','full')+'</div>';
}
function festivalCard(s){
 const f=festival(s)||fairs.find(f=>f.m>month(s)||(f.m===month(s)&&day(s)===1));
 if(!f)return '';
 return '<div class="commission seasonal">'+potionRow(tile(f.k,48,true),(festival(s)?'今日・':'預告・')+f.title+'　'+f.m+' 月 2 日','熱賣　'+recipes[f.k][0]+'・每次最多 +3 瓶',btn('備貨','lab'))+'</div>';
}
function calendar(s){
 return '<h3>節慶紀念品　'+s.keepsakes.length+' / 4</h3>'+fairs.map(f=>potionRow(tile(f.k,42,true),f.m+' 月 2 日　'+f.title,recipes[f.k][0]+' 熱賣・'+(s.keepsakes.includes(f.m)?'已收藏「'+f.token+'」':s.turn>(f.m-1)*7+1?'已結束':f.night?'19:00 相聚':'09:00 相聚'))).join('');
}
const lateFair=s=>s?.closing&&fairs.some(f=>f.night&&f.title===s.queue[0]?.[1]);
function gathering(s,f){
 const [face,title,line]=s.queue[0];
 const [mood,words]=readMood(line),step=f.lines.length-s.queue.filter(item=>item[1]===f.title).length+1;
 const confetti=Array.from({length:18},(_,j)=>'<i style="left:'+((j*37+2)%99)+'%;animation-delay:-'+(j*1.63)+'s"></i>').join('');
 return '<section class="gather season'+f.m+'">'+paintedView(s,festivalPaint[f.m])+'<div class="sprinkle" aria-hidden="true">'+confetti+'</div>'+
 '<div class="festTitle badge"><small>'+f.m+' 月 2 日　霧汐鎮</small><h2>'+title+'</h2><small>'+recipes[f.k][0]+'・開店加購最多 3 瓶</small></div>'+
 btn(expressiveFace(face,mood,108)+'<div class="grow"><b>'+names[face]+'</b>　<small>'+step+' / '+f.lines.length+'</small><p>'+words+'</p>'+(step===f.lines.length?'<small>收到「'+f.token+'」</small>':'')+'</div><span aria-label="繼續對話">▸</span>','next','dialog')+'</section>';
}
function notice(s){
 const k=s.trend,m=month(s);
 const next=routes.flat().filter(step=>step[0]===m+1).map(step=>'<span>〈'+step[1]+'〉</span>').join('');
 return fairEntry(s)+marketNote(s)+festivalCard(s)+potionRow(tile(k,64,true),recipes[k][0]+'　售價 × 1.2','本月優先選購　🪙'+priceOf(s,k)+'／瓶',btn('煉藥','lab',''))+
 '<h3>霧汐鎮消息</h3><p>'+townNotes[m-1]+'</p>'+
 (next?'<div class="box">下月故事預告<br>'+next+'</div>':'')+
 btn('前往貨架','shop','full');
}
function closeOfDay(s){
 const d=s.lastDay,most=Math.max(...d.sales);
 const best=most?d.sales.flatMap((n,i)=>n===most?[recipes[i][0]]:[]).join('、'):'';
 return `<div class="shade dayEnd"><button class="badge tally" data-cmd="dismiss">
 <small>${d.month} 月 ${d.day} 日・${d.rested?'提早休息':'打烊小結'}${d.partial?'（更新後）':''}</small>
 <span class="dailyNet">淨收支　${d.earned>=d.spent?'+':''}${money(d.earned-d.spent)} 幣</span>
 <span>收入 ${money(d.earned)}　支出 ${money(d.spent)}</span><span>交單 ${d.orders} 張</span>
 <span>👥 ${d.guests||0}　🧪 ${d.sold}${best?'<br>暢銷・'+best:''}</span>
 <span>店舖評價　★ ${d.from} 至 ${d.to}</span>
 ${d.discoveries?.length?'<small>圖鑑解鎖　'+d.discoveries.map(i=>recipes[i][0]).join('、')+'</small>':''}
 ${d.wild?.length?'<small>採集　'+d.wild.join('、')+'</small>':''}
 ${d.finalBrew?'<small>'+chipify(d.finalBrew)+'</small>':''}
 ${d.rush?'<small>'+d.rush+'</small>':''}
 ${growthDusk(s)}<span class="verdict">${portrait(3,'record')}<span>${supper(s)&&s.turn%3===0?supper(s):catReport(d)}</span></span>
 <small>${s.turn===yearDays?'拆開最後一封信':s.turn===afterFebruary&&!s.anlin?'2 月 12 日番外':'繼續遊戲・'+month(s)+' 月 '+day(s)+' 日 9:00'}</small></button></div>`;
}
function cover(){
 return `<div class="cover"><h1>月光藥房</h1><div class="subtitle serif">霧汐鎮的第十三盞燈</div>
 <div class="flex">${resume?btn('繼續遊戲','resume','primary'):''}${btn('開始新旅程',resume?'confirm':'new',resume?'':'primary')}</div>
 ${btn('選段試玩','samples','demoButton')}</div>
 <header>${sound()}</header>`;
}
// These checks feature a shortcut. Actual actions still use the original game rules.
// Journeys saved before introductions existed keep their original shortcuts.
const reveal=(s,day)=>s.uiGuide==null||s.excerpt||s.turn+1>=day;
const routineShown=s=>reveal(s,17)&&(s.uiGuide==null||s.excerpt||recipes.filter((_,i)=>i!==8&&discovered(s,i)).length>=2);
// Pick a missing ingredient for a recipe that is closest to ready.
// Prefer shared ingredients if more than one recipe needs the same trip.
function supplyTip(s){
 const gaps=recipes.flatMap((_,i)=>i!==8&&recipeReady(s,i)?[missing(s,i)]:[]);
 if(!gaps.length||gaps.some(list=>!list.length))return null;
 const fewest=Math.min(...gaps.map(list=>list.length));
 const near=gaps.filter(list=>list.length===fewest).flat();
 const count=k=>near.filter(x=>x===k).length;
 const k=near.reduce((a,b)=>count(b)>count(a)?b:a);
 const [name,price,place]=ingredients[k];
 const shop=place!==0&&s.hour+travel[0]<17&&s.cash>=price&&stockAtMarket(s,k)>0;
 const source=places[place],stop=shop?0:place;
 const canGather=fits(s,2*travel[place]+1);
 const label=shop?'買'+name:canGather?['去港口','去燈塔','去螢草林'][place]:'逛城鎮';
 const line=name+'用完了，'+(shop?'港口材料攤或':'')+source+'有。';
 return {stop:shop||canGather?stop:null,label,line};
}
function suggestStop(s,i){
 if(s.excerpt)return false;
 const tip=supplyTip(s);
 if(tip)return i===tip.stop;
 return s.uiGuide!=null&&(s.turn<7?i===0:s.turn===7&&(i===1||i===2));
}
const morningShortage=(s,tip)=>s.hour===9&&tip&&!s.stock.some((n,i)=>i!==8&&n>0);
function morningNotice(s,tip){
 if(s.hour!==9)return '';
 const short=morningShortage(s,tip)?tip.line:'';
 if(day(s)!==7)return short?guideText('小壯',short):'';
 const due=s.filled?'':'月單別忘了交。';
 const end=month(s)===12?'今晚九點要還款。':s.filled?'今天是月底，想送禮就趁今天。':month(s)===1?'鎮上一個月只有七天。':'今天是月底。';
 return guideText('小壯',due+(month(s)===12||!short?end:'')+short);
}
const hasChatted=s=>s.topics.some(Boolean)||s.chatCount.some(Boolean)||s.bonds.some(Boolean)||s.taught.some(Boolean);
function earlyDesk(s){
 return '<details class="earlyDesk"><summary>更多</summary><div>'+
  btn('讀書　2h','study','',!fits(s,2))+(reveal(s,3)?'':btn('裝潢','decor'))+'</div></details>';
}
function earlyBrews(s){
 const hand=reveal(s,10)||!fits(s,2)?'':recipes.map(([name],i)=>
  handNotes[i]&&!hasAroma(s,i)&&recipeReady(s,i)&&!missing(s,i).length?btn('手作・'+name,'craft '+i,'full'):'').join('');
 const batch=routineShown(s)?'':routineEntry(s);
 return hand||batch?'<details class="journal otherBrews"><summary>其他調製方式</summary>'+hand+batch+'</details>':'';
}
function guideText(name,line){
 return '<span class="guideText" role="status"><b>'+name+'</b><span>「'+line+'」</span></span>';
}
let guideLine='';
function uiGuide(s){
 if(!s?.uiGuide||s.excerpt||s.trip||s.closing||s.queue.length||decorEditing(s))return '';
 const g=s.uiGuide,home=!panel&&!message,journeyDay=s.turn+1;
 if(g.day===s.turn)return '';
 const bookAt=i=>panel==='book'&&bookTab===i;
 const planned=(d,place)=>journeyDay>=d&&(home||place);
 const candidates=s.turn>=yearDays?
  [['ending',s.ending!=null&&!panel,'澄露','把這一年的最後一頁摺起來吧。']]:[
  ['start',journeyDay===1&&home&&!g.port,'小壯','晴橙露留一瓶，剩下的上架吧。'],
  ['decor',planned(3,false),'菲菲','右邊的裝潢鈕，能換上妳喜歡的擺設。'],
  ['study',planned(5,panel==='study'),'澄露','今天去窗邊的書桌讀書吧。'],
  ['map',planned(8,panel==='map'||panel==='directory'),'澄露','今天去白帆燈塔，還是走進螢草林？'],
  ['craft',planned(10,panel==='lab'),'米菈','試試手作調藥，妳想先放哪一味？'],
  ['growth',planned(15,bookAt(3)),'小壯','翻翻成長手記，看看妳最拿手的是什麼。'],
  ['routine',routineShown(s)&&(home||panel==='lab'),'小壯','用備貨開店，先排好幾鍋再營業。'],
  ['door',home&&knockAt(s),'小壯','有人敲門，妳去看看吧。'],
  ['letter',panel==='letters'&&notesAvailable(s),'澄露','窗邊有張紙，還留著昨晚的字跡。'],
  ['duet',(home||bookAt(1))&&pairsWaiting(s)&&fits(s,1),'小壯','今天多擺張椅子，有朋友要來。'],
  ['reply',(home||bookAt(0))&&secretReady(s)&&s.secret==null,'澄露','書籤裡有封信，想好怎麼回了嗎？'],
  ['lesson',(home||bookAt(1))&&actors.some(k=>lessonReady(s,k)),'澄露','有三顆心了，去問問新配方吧。'],
  ['friends',(home||bookAt(1))&&hasChatted(s),'澄露','把大家常去的地方記下來吧。'],
  ['festival',(home||bookAt(2))&&(s.keepsakes.length||Object.keys(s.fairReviews||{}).length),'菲菲','今天的節慶，記在這一頁吧。'],
  ['anlin',(home||bookAt(2))&&s.anlin?.seen?.length,'小壯','那一晚的事，手帳裡還留著。'],
  ['fields',(home||bookAt(2)||panel==='fields')&&foundCount(s),'蒔婆婆','這一味，記得把季節也寫下來。'],
  ['album',(home||bookAt(2)||panel==='album'||panel==='lab')&&discoveredCount(s),'澄露','煉成的藥水，都收在圖鑑裡了。'],
  ['story',panel==='story'&&s.history.length,'澄露','有些日子，想再翻回去看一眼。'],
  ['postcards',panel==='postcards','澄露','這些風景，原來都藏在明信片裡。']
 ];
 // An active key without its seen flag is yesterday's postponed introduction.
 // Use the existing guide fields so a reload cannot consume it or lose it.
 const eligible=([key,ok])=>ok&&!g[key];
 const next=candidates.find(item=>item[0]===g.active&&eligible(item))||candidates.find(eligible);
 if(!next)return '';
 if(s.turn<yearDays&&day(s)===7){
  if(home&&g.active!==next[0]){g.active=next[0];save()}
  return '';
 }
 if(home&&s.turn<yearDays&&morningShortage(s,supplyTip(s)))return '';
 const [key,,who,line]=next;
 g[key]=true;g.day=s.turn;g.active=key;save();
 return guideText(who,line);
}
// Price advice follows the rows the player can actually see, independent of
// the once-per-day feature introduction. Keep the existing per-save flags.
const labRowVisible=(s,i)=>recipeKnown(s,i)&&recipes[i][1]<=level(s)+1;
const fallingPrice=(s,i)=>i!==8&&glutFactor(s,i)<.95;
let marketAdvice=null;
function updateMarketAdvice(s){
 if(!s||s.excerpt||s.closing||s.queue.length||s.trip||s.turn>=yearDays||!['shop','lab'].includes(panel)){
  marketAdvice=null;return;
 }
 if(marketAdvice?.owner===s&&marketAdvice.panel===panel)return;
 marketAdvice=null;
 const shown=s.marketAdvice||{},lines=[];
 if(panel==='shop'&&!shown.shelf&&s.reputation<80){
  lines.push(guideText('菲菲','剛開店先便宜一點，讓大家記得妳。'));
  shown.shelf=true;
 }
 if(s.turn>=5&&!shown.glut){
  const i=recipes.findIndex((_,i)=>i!==8&&glutFactor(s,i)<=.8&&(panel==='lab'?labRowVisible(s,i):s.stock[i]>0));
  if(i>=0){
   lines.push(guideText('小壯',recipes[i][0]+'大家都買夠了，價錢在掉。換一瓶擺前面吧。'));
   shown.glut=true;
  }
 }
 if(lines.length){
  marketAdvice={owner:s,panel,text:lines.join('')};
  s.marketAdvice=shown;
  save();
 }
}
function todayItems(s){
 const items=actors.flatMap((k,i)=>{
  const ap=appointment(s,i);
  return ap?.ok?[{label:'赴約・'+people[k].name,cmd:'pin '+i,face:k,start:ap.start}]:[];
 }).sort((a,b)=>a.start-b.start);
 if(pairOpen(s)&&fits(s,1))duets.forEach((d,i)=>{
  if(pairReady(s,i))items.push({label:'來訪・'+pairNames(d),cmd:'pairs'});
 });
 const unread=actors.map((_,i)=>i).filter(i=>s.turn>0&&s.mailSeen!==s.turn&&s.letterDay?.[i]===s.turn-1&&noteText(s,i));
 unread.forEach(i=>items.push({label:'便條・'+people[actors[i]].name,cmd:'letters',face:actors[i]}));
 if(secretReady(s)&&s.secret==null)items.push({label:'回信',cmd:'secret'});
 if(canSign(s)&&!unread.includes(5))items.push({label:'待簽名',cmd:'letters 5'});
 return items;
}
function todayCard(s){
 const lines=todayItems(s).map(item=>{
  const [kind,name]=item.label.split('・');
  return '<span class="agendaLine">'+(item.face!=null?portrait(item.face,'record'):'')+
   '<span>'+(name?'<small>'+kind+'</small>'+name:kind)+'</span>'+
   (item.start!=null?'<time>'+clock(item.start)+'</time>':'')+'</span>';
 }).join('');
 return btn('<span class="agendaDate">'+dateLine(s)+'<span>剩 '+freeHours(s)+' 小時</span></span>'+
  '<b class="agendaTitle">今日行程</b>'+lines+'<span class="agendaFoot">查看行程與試排開店</span>','plan','agendaCard');
}
function home(s){
 if(decorEditing(s))return decorLayer(s);
 const index=order(s);
 const note=s.filled?'本月已交單':recipes[index][0]+' × 1';
 const tip=supplyTip(s);
 const hint=morningNotice(s,tip)||guideLine||(s.turn===83?'今天 21:00 結算借款。':s.hour>20?'今天可以提早休息了。':'');
 const hot=festival(s)?.k??s.trend,r=s.rush;
 return `${decorLayer(s)}${catHome(s)}${knockButton(s)}${reveal(s,3)?'<button class="houseEdit uiButton standard" data-cmd="decor">'+decorIcon(4)+'裝潢</button>':''}<header><div class="badge"><button class="planClock uiButton standard" data-cmd="plan"><div class="date serif">${month(s)} 月 ${day(s)} 日　${localClock(s.hour)}</div>
 <small>Lv.${level(s)} ・ 剩 ${21-s.hour}h　${planTag(s)}</small></button><button class="weatherLink uiButton standard" data-cmd="fields">${skyLabel(s)}</button></div>
 <div class="nav">${btn('🪙'+money(s.cash)+'<br><small>待還 '+money(loan(s)-s.paid)+'<br>評價 ★ '+s.reputation+'</small>','ledger','badge')}${sound()}</div></header>
 <div class="notices">${btn('<div class="flex">'+tile(r?r.k:index,32,true)+'<div><small>'+(r?(r.accepted?'已接大單':'大型委託'):'本月訂單')+'</small><br>'+(r?(Math.floor(r.due/24)===s.turn?clock(r.due%24)+' 截止':recipes[r.k][0]+' × '+r.qty):note)+'</div></div>','order',r?'note urgent':'note')}
 ${btn('<div class="flex">'+tile(hot,32,true)+'<div><small>'+(festival(s)?.title||'市集公告')+'</small><br>'+recipes[hot][0]+(festival(s)?' +3':' ×1.2')+'</div></div>','notice','note trend')}</div>
 ${message||hint||!saved?'<div class="toast" role="status">'+(message?chipify(message):hint)+(saved?'':'　⚠ 無法儲存，請勿關閉本頁')+'</div>':''}
 <footer>${[['煉藥','lab',7,'2 小時'],['開店','shop',0,'1–4 小時'],['外出','map',6,tip?tip.label:suggestStop(s,0)?'去港口':'逛城鎮'],['讀書','study',5,'2 小時'],['手帳','book',8,todayItems(s).length],['休息','rest',null,'提早打烊']].map(([title,id,i,time])=>id==='study'&&!reveal(s,5)?earlyDesk(s):btn((i===null?'':tile(i,42))+'<span>'+title+(id==='book'?(time?'<small class="journalCount" aria-label="今天有 '+time+' 件事">'+time+'</small>':''):'<small>'+time+'</small>')+'</span>',id,'',id==='study'&&!fits(s,2)||id==='map'&&!fits(s,1))).join('')}</footer>`;
}
const priceDirection=(s,i)=>fallingPrice(s,i)?' 跌價':'';
const trendTag=(s,i)=>i===s.trend&&!fallingPrice(s,i)?'流行 ':'';
const potionRow=(icon,title,info,button)=>row(icon,title,info,button,'potionCard');
const materialRow=(icon,title,info,button)=>row(icon,title,info,button,'materialCard');
const characterRow=(icon,title,info,button)=>row(icon,title,info,button,'characterCard');
function row(icon,title,info,button='',kind=''){
 return `<div class="row${kind?' infoCard '+kind:''}">${icon}<div class="grow"><b>${title}</b><small>${info}</small></div>${button}</div>`;
}
function dialog(s){
 const [face,title,line]=s.queue[0],f=fairs.find(item=>item.title===title);
 if(f&&title===f.title)return gathering(s,f);
 const [mood,text]=readMood(line),pic=pictureFor(s.queue[0]),reward=s.queue[0][3];
 if(pic||face===narrator)return taleCard(s,text,pic);
 return btn(expressiveFace(face,mood,125)+'<div class="grow"><b>'+names[face]+'</b>　<small>'+title+'</small><p>'+text+'</p>'+(reward?chipify(reward):'')+'</div><span aria-label="繼續對話">▸</span>','next','dialog');
}
function kelpRow(s){
 return materialRow(kelpIcon,'潮眠藻 × '+s.kelp,'失敗時自動救回 1 鍋',btn('找阿湛','fisher'));
}
function fisherPage(s){
 return `<div class="fisherCard">
  <div class="catchArt"><img src="assets/zhan.webp" alt="阿湛坐在魚箱上，手裡拿著一瓶潮眠藻"></div>
  <h3>阿湛　<small>港口漁夫　♥ ${hearts(s,fisher)}/5</small></h3>
  <p>「我在等魚下班。牠下班了，我也就能回家。」</p>
  <div>阿湛嫌搬魚要來回跑六趟，乾脆一次扛三箱。省下來的時間，他全拿去坐在碼頭看浮標。小壯知道，挨著他坐就有魚吃。</div>
  ${materialRow(kelpIcon,'潮眠藻 × '+s.kelp,'失敗時自動救回 1 鍋')}
  <p class="box">港口 9–17 點・問「今天撈到什麼？」<br>首次必得　每日 1 次<br>一般 30%　♥♥ 起 50%${s.catchDay===s.turn?'<br>今天已收網，明天再來吧。':''}</p>
  ${s.trip?btn('繼續聊天','close','full'):btn('前往地圖','map','full')}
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
 const n=discoveredCount(s);
 if(!n)return '';
 return btn('藥水圖鑑　'+(n>=5?n+' / '+recipes.length:'已收 '+n+' 種'),'album','full albumLink');
}
function bottleArt(i,paint){
 if(i>=9)return '<span class="vial friendshipIcon" role="img" aria-label="'+recipes[i][0]+(paint?'手繪圖':'像素圖')+'" style="background-image:url(assets/lesson-'+(paint?'paint':'pixel')+'-'+i+'.webp);background-size:100% 100%"></span>';
 return '<span class="vial '+(paint?'paint':'dots')+'" role="img" aria-label="'+recipes[i][0]+(paint?'手繪圖':'像素圖')+'" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*50+'%"></span>';
}
function album(s){
 const total=discoveredCount(s);
 return '<div class="albumInfo"><b>'+(total===recipes.length?'全數收集':'已收錄')+'　'+total+' / '+recipes.length+'</b><small>'+(total===recipes.length?'每一頁都填滿了。小壯在末頁蓋了個爪印。':'首次煉成後可翻閱')+'</small></div>'+
 '<div class="albumGrid">'+recipes.map(([name,min],i)=>{
  const open=discovered(s,i);
  return btn('<small>第 '+plate(i)+' 頁</small>'+(open?bottleArt(i,true):'<span class="mystery">未煉成</span>')+
   '<b>'+(open?name:'未收錄')+'</b><small>'+(hasAroma(s,i)?''+handNotes[i][0]:open?'煉成 '+s.made[i]+' 次':i>=9?'友情配方':'Lv.'+min+' 起')+'</small>',open?'bottle '+i:'locked','leaf',!open);
 }).join('')+'</div>'+
 '<div class="albumNav">'+btn(albumFrom==='lab'?'回煉藥鍋':albumFrom==='book'?'回手帳':'回結局',albumFrom)+
 (s.turn<yearDays&&albumFrom!=='lab'?btn('前往煉藥鍋','lab',''):'')+'</div>';
}
function bottleEntry(s,i){
 if(!discovered(s,i))return album(s);
 const [name,min,,,needs,,use]=recipes[i];
 const ids=recipes.flatMap((_,k)=>discovered(s,k)?[k]:[]),idx=ids.indexOf(i);
 const first=s.firstBrew?.[i],date=Number.isFinite(first)?dateOf(first)+' 初煉':'';
 const fans=people.filter((_,k)=>favorite[k].includes(i)).map(p=>p.name);
 return '<div class="folio"><div class="bottleHeading"><small>第 '+plate(i)+' 頁　·　Lv.'+min+'</small><h3>'+name+'</h3><span>'+use+'</span></div>'+
 '<div class="duo">'+[true,false].map(paint=>'<figure>'+bottleArt(i,paint)+'<figcaption>'+(paint?'手繪':'像素')+'</figcaption></figure>').join('')+'</div>'+
 '<p class="bottleStory">'+bottleStories[i]+'</p>'+(i===15&&signatureOf(s)?'<div class="autograph">'+signatureOf(s)+'</div>':'')+
 '<div class="details"><b>配方</b>　'+needs.map(k=>ingredients[k][0]).join('、')+'<br><b>原價</b>　'+(i===8?'劇情物品，無法販售':retail(i)+' 幣／瓶')+
 (fans.length?'<br><b>喜愛</b>　'+fans.join('、'):'')+
 '<small>'+date+(date?'　':'')+'成功煉製 '+s.made[i]+' 次</small>'+handRecord(s,i)+'</div></div>'+
 '<div class="albumNav">'+btn('上一頁','bottle '+ids[idx-1],'',idx===0)+btn('圖鑑目錄','album','')+btn('下一頁','bottle '+ids[idx+1],'',idx===ids.length-1)+'</div>';
}
let wanted=0;
const materialName=k=>ingredients[k][0];
const shortageText=(s,i)=>missing(s,i).map(materialName).join('、');
const marketPreview=s=>wares(s).map(k=>materialName(k)+(stockAtMarket(s,k)?'':'（售完）')).join('、');
function marketNote(s){
 const open=s.hour+travel[0]<17;
 return '<div class="box dockNote"><b>港口材料攤　'+(s.hour>=17?'已收攤':'9:00～17:00')+'</b><br>'+
  marketPreview(s)+'<br><small>'+(open?'每日換貨・每款限購 2 份':'今日已趕不上，可外出採集')+'</small></div>';
}
function market(s){
 const closed=s.hour>=17;
 return '<div class="stallTop"><b>'+day(s)+' 日　'+clock(s.hour)+'</b><span>🪙 '+money(s.cash)+' 幣</span></div>'+
 '<p>'+(closed?'已收攤，明早換貨<br>港口仍可採集':'17:00 收攤・購買不耗時')+'</p>'+
 wares(s).map(k=>{
  const [name,price]=ingredients[k],n=stockAtMarket(s,k);
  const needed=s.trip.recipe!=null&&missing(s,s.trip.recipe).includes(k);
  return materialRow('',name+(needed?'・缺料':''),'手上 '+s.bag[k]+' 份　攤上 '+n+' 份',
   btn(closed?'已收攤':!n?'售完':price>s.cash?'錢不夠':'買 1 份<br>'+price+' 幣','buy '+k,'',!canBuy(s,k)));
 }).join('')+btn('回港口','close','full');
}
function sources(s,i){
 const lack=missing(s,i);
 const sites=[...new Set(lack.map(k=>ingredients[k][2]))];
 const sale=lack.filter(k=>stockAtMarket(s,k)>0);
 return potionRow(tile(i,54,true),recipes[i][0],lack.length?'還缺 '+shortageText(s,i):'材料齊全')+
 '<h3>去哪裡採？</h3>'+sites.map(p=>{
  const time=2*travel[p]+1;
  const here=lack.filter(k=>ingredients[k][2]===p);
  return materialRow('',places[p],here.map(k=>materialName(k)+' × '+harvest(s,k)).join('、')+'<br>往返含採集 1 次共 '+time+' 小時',
    btn(fits(s,time)?'前往':'時間不足','visit '+p,'',!fits(s,time)));
 }).join('')+
 (sale.length&&s.hour+travel[0]<17?btn('到港口買'+sale.map(materialName).join('、')+'<br>往返 1 小時','toMarket','full'):'')+
 btn('回煉藥鍋','lab','full');
}
function lab(s){
 return planReminder(s,2)+(routineShown(s)?routineEntry(s):'')+albumButton(s)+(s.infusion?'<p class="box">'+s.infusion+'花草露已備妥</p>':'')+
 '<div class="brewIntro"><div><b>每鍋 2 小時 ・ '+amount(s,0)+' 瓶</b><small>香調 '+aromaCount(s)+'/'+handNotes.filter(Boolean).length+'　💧'+s.dew+
 (s.ember?'　餘燼炭 × '+s.ember:'')+'</small></div>'+btn('材料袋','bag')+'</div>'+
 (s.kelp?kelpRow(s):'')+
 recipes.map(([name,min,,,needs],i)=>{
  if(!labRowVisible(s,i))return '';
  const lock=level(s)<min,lack=missing(s,i),done=i===8&&s.made[8];
  const detail='<span class="formula">'+needs.map(k=>'<span class="'+(s.bag[k]?'':'needItem')+'" title="'+materialName(k)+'">'+materialName(k)+' '+(s.bag[k]?'×'+s.bag[k]:' 缺')+'</span>').join('')+'</span>';
  return potionRow(tile(i,53,true),name+' <span class="brewPrice">'+(i===8?'劇情物品':trendTag(s,i)+'🪙'+priceOf(s,i)+priceDirection(s,i))+'</span>',(i===8?'限煉一盞，無法販售<br>':'')+(done?'已收進手帳':detail+(i===8||lock?'':'庫存 '+s.stock[i]+'　')+(lock?'':'成功 '+rate(s,i)+'%'+(s.kelp&&rate(s,i)<100?'・潮眠藻保護':''))),
   done||lock?btn(done?'已點亮':'Lv.'+min,'brew '+i,'',true):
   lack.length?btn('找材料','source '+i,'findMats'):
   handActions(s,i));
 }).join('')+(far=>far?'<p class="box farRecipes">升級後還有 '+far+' 種配方</p>':'')(recipes.filter(([,min],i)=>recipeKnown(s,i)&&min>level(s)+1).length)+earlyBrews(s);
}
function shop(s){
 const hold=!s.filled&&s.stock[order(s)]>heldForRush(s,order(s)),f=festival(s);

 const delta=reputationChange[s.price];
 return fairEntry(s)+planReminder(s,0)+(f?'<div class="box">'+f.title+'・'+recipes[f.k][0]+'<br>預計加購 '+festivalSales(s)+' / 3 瓶</div>':'')+
 (s.rush?btn('大型委託・'+recipes[s.rush.k][0]+' × '+s.rush.qty+(s.rush.accepted?'　預留 '+heldForRush(s,s.rush.k)+' 瓶':'　查看'),'order','full'):'')+
 '<b>店舖評價　★ '+s.reputation+'</b>'+priceChoices(s)+
 '<div class="priceStats" aria-live="polite">'+
  [['★','每小時評價',(delta>0?'+':'')+delta+'/h'],['👥','每小時來客',visitors(s).toFixed(2)+'/h'],['🤝','成交率',odds(s)+'%'],['🧪','可售',stockCount(s)+' 瓶']].map(([icon,label,n])=>'<span title="'+label+'"><i aria-hidden="true">'+icon+'</i><span class="forSpeech">'+label+'</span>'+n+'</span>').join('')+'</div>'+
 '<div class="peakInfo"><span>👥 高峰 13–17 時</span><span>'+recipes[s.trend][0]+' ×1.2'+(loyalCount(s)?'　熟客 +'+loyalCount(s):'')+'</span></div>'+
 '<div class="hoursGrid">'+[1,2,3,4].map(h=>btn('營業 '+h+' 小時<br><small>'+(fits(s,h)?'到 '+clock(s.hour+h)+'<br>'+guestHint(s,h):'時間不足')+(fits(s,h)&&planRisk(s,h)?'<br>'+planRisk(s,h):'')+'</small>','sell '+h,(planRisk(s,h)?' planWarning':'')+(currentPin(s)!=null&&s.plan.suggest===s.hour+h?' planSelected':''),!stockCount(s)||!fits(s,h))).join('')+'</div>'+
 (hold?btn('已保留 '+recipes[order(s)][0]+' × 1　交付訂單','order','full'):'')+
 (s.stock.some(Boolean)?s.stock.map((n,i)=>n&&i!==8?potionRow(tile(i,48,true),trendTag(s,i)+recipes[i][0]+' × '+n,'🪙'+priceOf(s,i)+'／瓶'+priceDirection(s,i)+(reserved(s,i)?'<br>預留 '+reserved(s,i)+' 瓶':''),btn(s.shelf[i]?'已上架':'上架','shelf '+i,s.shelf[i]?'active':'')):'').join(''):'<p class="box">貨架空了，先去煉一鍋吧。</p>')+
 btn('前往煉藥鍋','lab','full');
}
function guestHint(s,n){
 let e=loyalCount(s);for(let h=0;h<n;h++)e+=visitors(s,s.hour+h);
 return e<.95?'👥 客人少':'👥 約 '+Math.round(e)+' 位';
}
function study(s){
 return row(tile(0,75),'澄露　Lv.'+level(s),'累積經驗 '+s.xp+'　'+(level(s)===8?'已達最高等級':'再 '+xpToNext(s)+' 點升級'))+
 '<p class="box">每章　🕐 2h　✨ +16　能力 +1</p>'+
 ['火候與月相','港邊的待客學'].map((title,i)=>{
  const n=i?s.charm:s.skill;
  return row(tile(i?4:7),title+'　'+n+'/5',(i?'成交率':'煉藥成功率')+' ＋2%',btn(n===5?'已讀完':canStudy(s,i)?'讀一章・2 小時':'需 Lv.'+(n+1),'studyNow '+i,'',!canStudy(s,i)||!fits(s,2)));
 }).join('');
}
function orderPage(s){
 const i=order(s),r=recipes[i];
 return rushCard(s)+'<h3>本月訂單</h3>'+potionRow(tile(i,74,true),people[client(s)].name+'・'+r[0]+' ×1<br>委託金 🪙'+reward(s),'需求 Lv.'+r[1]+'　庫存 '+s.stock[i]+' 瓶')+
 '<p class="box">7 日 21:00 前　♥＋6<br>預留 1 瓶　已交 '+s.orders+' / 12</p>'+
 btn(s.filled?'本月已交單':s.stock[i]>heldForRush(s,i)?'交付訂單':'先去煉製',s.stock[i]>heldForRush(s,i)?'deliver':'lab','full',s.filled);
}
function ledger(s){
 const available=loan(s)-s.paid;
 return catLedger(s)+(s.lastDay?'<div class="box">'+recap(s)+'</div>':'')+
 (s.legacy?'<small>星燈按原價折算<br>已計入收入 ＋'+money(s.legacy)+' 幣</small>':'')+
 (s.credit?'<p class="box">借款 44,000 幣<br>舊檔已付款保留<br>依月份折抵 '+money(s.credit)+' 幣</p>':'')+
 '<h3>白帆燈塔修繕借據</h3>已還 '+money(s.paid)+' ／ '+money(loan(s))+' 幣<meter min="0" max="'+loan(s)+'" value="'+s.paid+'"></meter>'+
 '<div class="box">開店資金　260 幣<br>銷售與委託　＋'+money(s.earned)+' 幣<br>材料與其他支出　－'+money(s.spent)+' 幣<br>已還款　－'+money(s.paid)+' 幣<hr>現金　'+money(s.cash)+' 幣</div>'+
 '<p class="box">尚缺 '+money(Math.max(0,available-s.cash))+' 幣<br>目標淨賺 🪙'+Math.ceil(Math.max(0,available-s.cash)/((yearDays-1-s.turn)*12+21-s.hour))+'/h</p>'+
 btn('先還 '+money(Math.min(1000,available,s.cash))+' 幣','pay 1000','full',!available||!s.cash)+btn('盡量還款','pay '+debt,'full',!available||!s.cash);
}
let readingRoute=0;
const bookTabs=['今天','夥伴','收藏','店務'];
let bookTab=0,fromBook=false,planFromBook=false,letterRoute=null;
function book(s){
 const nav=links=>'<div class="journalNav">'+links.map(([name,cmd])=>btn(name,cmd)).join('')+'</div>';
 const tabs=bookTabs.map((name,i)=>`<button class="uiButton standard" data-cmd="bookTab ${i}" aria-pressed="${bookTab===i}">${name}</button>`).join('');
 let body='';
 switch(bookTab){
  case 0:
   body=todayCard(s);break;
  case 1:
   body=(s.uiGuide==null||s.excerpt||hasChatted(s)?'<h3>同行的人</h3>'+panels.pathsPage(s,true):btn('支線赴約','paths','full'))+((pairsWaiting(s)||Object.keys(s.pairs||{}).length)?pairEntry(s):'');break;
  case 2:{
   const festivalRecords=fairMementos(s);
   body=albumButton(s)+panels.fieldBtn(s)+
    nav([['風景明信片','postcards'],...(s.history.length?[['故事回顧','story']]:[])])+
    anlinJournal(s)+(s.keepsakes.length||festivalRecords?'<details class="journal"><summary>節慶紀念品</summary>'+(s.keepsakes.length?calendar(s):'')+festivalRecords+'</details>':'')+
    panels.oldPage(s)+(s.secret!=null?secretEntry(s):'')+(s.excerpt?'':panels.memoryLink());break;
  }
  case 3:
   body='<p>澄露　Lv.'+level(s)+'　經驗 '+s.xp+'<br>調藥 '+s.skill+'/5　待客 '+s.charm+'/5<br>月單 '+s.orders+'/12　大型委託 '+s.completed+' 張</p>'+
    nav([['材料袋','bag'],['帳本','ledger'],['市集公告','notice'],['玩法','help']])+(reveal(s,15)?growthButton(s):'<details class="journal"><summary>其他店務</summary>'+growthButton(s)+'</details>')+tryAgain(s)+
    '<div class="journalNav options">'+styleButton()+btn('回標題','title')+'</div>'+
    '<small>'+(s.excerpt?'選段試玩中':saved?'進度已存到這個瀏覽器。':'⚠ 無法儲存，請勿關閉本頁')+'</small>';break;
 }
 return '<div class="bookTabs" role="group" aria-label="手帳分頁">'+tabs+'</div>'+body;
}
function contents(s){
 switch(panel){
  case 'pairs':return ['兩個人的來訪',panels.pairList(s)+tryAgain(s)];
  case 'pair':return [duets[duetPage].title,pairStory(s,duetPage)];
  case 'secret':return [secretStory[0],secretPage(s)];
  case 'careers':return ['六種人生',ambitions(s)];
  case 'memories':return ['歷年收藏',panels.memoryShelf(s)];
  case 'growth':return ['澄露的成長手記',panels.growthPage(s)];
  case 'plan':return ['今日行程',panels.openPlan(s)+todayItems(s).filter(item=>!item.cmd.startsWith('pin ')).map(item=>btn(item.label,item.cmd,'full')).join('')+fairEntry(s)+tryAgain(s)];
  case 'letters':return ['窗邊的便條',mailPage(s,letterRoute)+tryAgain(s)];
  case 'samples':return ['選段試玩',panels.sampleShelf()];
  case 'review':return ['節慶評選',panels.fairPage(s)+tryAgain(s)];
  case 'fields':return ['四季採集簿',panels.fieldBook(s)];
  case 'venue':return [venueTitles[s.trip.place],panels.venue(s)];
  case 'result':return [places[s.trip.place],fieldResult(s,message)+btn('知道了','close','full')];
  case 'album':return ['藥水圖鑑',album(s)];
  case 'bottle':return ['藥水圖鑑',bottleEntry(s,bottlePage)];
  case 'confirm':return ['開始新旅程','<p>⚠ 重設本輪進度，保留歷年收藏<br>保留結局、職業、藥水<br>節慶紀念品、共同故事與已存回信</p>'+(bookmark?btn('帶上「'+escapeText(bookmark.title)+'」的書籤重來','inherit','full')+'<small>上次職業、首個香調<br>星幣、好感、能力重新累積</small>':'')+btn('從頭開始','new','full')];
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
  case 'bag':return ['材料袋',panels.fieldBtn(s)+kelpRow(s)+materialRow(tile(6,42),'星露 × '+s.dew,'採集取得')+ingredients.map(([n,p,l],i)=>materialRow('',n+' × '+s.bag[i],places[l]+' ×'+harvest(s,i)+(s.hour<17&&stockAtMarket(s,i)?'<br>今日 🪙'+p+'／份':''))).join('')+btn('回煉藥鍋','lab','full')];
  case 'shop':return ['今日貨架',shop(s)];
  case 'study':return ['窗邊書桌',study(s)];
  case 'order':return ['訂單夾',orderPage(s)];
  case 'ledger':return ['收支與還款',ledger(s)];
  case 'book':return ['魔女手帳',book(s)];
  case 'paths':return ['同行的人',panels.pathsPage(s)];
  case 'reread':return [routeTitles[readingRoute],readPath(s,readingRoute)];
  case 'postcards':return ['風景明信片',postcards()];
  case 'story':return ['故事回顧',s.history.slice().reverse().map(memoryCard).join('')];
  case 'rest':return ['提早休息','<p>🕐 '+clock(s.hour)+'　剩 '+freeHours(s)+'h'+(s.turn===83?'<br>⚠ 最後一天，休息後結算借款':s.turn===afterFebruary-1?'<br>打烊後・2 月 12 日番外':'<br>休息後　'+dateOf((s.turn+1)*24+9))+'</p>'+
  (!s.filled&&day(s)===7?'<p class="box">本月訂單尚未交付。</p>'+btn('查看月單','order','full'):'')+
  btn('確定打烊','sleep','full')+btn('繼續今天','close','full')];
  case 'help':return ['小壯的開店筆記',playNotes()];

 }
}
function finale(s){
 const body=s.ending===null?'<small>'+chipify(message)+'<br>'+recap(s)+'</small><h2>'+(s.paid===loan(s)?'借據已清償':'還差 '+money(loan(s)-s.paid)+' 幣')+'</h2><p>小滿號的信，靜靜躺在櫃檯上。</p>'+careerLink(s)+choices(s).map(i=>btn(['打開信封','自己拆信','和小壯一起','和嶼禾一起','和蒔婆婆一起','邀大家一起登船','和菲菲一起','和洛恩一起','和米菈一起','和諾亞一起','和阿湛一起'][i],'finish '+i,'full primary')).join(''):
 '<small>'+(s.excerpt?'選段試玩・結局預覽':'旅程結束・結局收藏 '+archive.length+' / '+endings.length)+'</small><h2>'+endings[s.ending][0]+'</h2>'+journalFinale(s)+'<details class="endingLog"><summary>重讀最後一封信</summary>'+s.history.filter(r=>r[1]===endings[s.ending][0]).map(memoryCard).join('')+'</details><small>已還 '+money(s.paid)+' 幣　交單 '+s.orders+' 張　Lv.'+level(s)+'</small>'+(s.excerpt?'':btn('回到標題','title','primary full'));
 return '<div class="shade"><section class="final badge">'+tile(8,95)+(guideLine?'<p>'+guideLine+'</p>':'')+body+tryAgain(s)+(!s.excerpt&&s.ending!=null?panels.memoryLink():'')+albumButton(s)+'</section></div>';
}
let brewing=false;

let sellingTimer=0;
function saleDone(){
 clearTimeout(sellingTimer);
 sellingTimer=0;
 brewing=false;
 render('sell');
}
function sellEffect({sold,total,guests}){
 brewing=true;
 const n=Math.max(1,Math.min(sold,6));
 const walkers=Array.from({length:n},(_,j)=>{
  const k=[5,2,0,4,1,6,7][(game.turn+j)%7];
  return '<span class="walker'+(!sold?' leave':'')+'" style="--delay:'+j*290+'ms">'+portrait(k)+'<b>'+(sold?'🪙':'未售')+'</b></span>';
 }).join('');
 const amount=sold?'+'+money(total)+' 幣':guests?'未售出':'暫時沒有客人';
 app.innerHTML='<div class="shade selling"><button class="saleStage badge" data-cmd="skipSale" aria-label="略過開店動畫">'+
  '<span class="counter" aria-hidden="true">'+walkers+'</span><strong class="coins" role="status">'+amount+'</strong><span class="skipSale">略過</span></button></div>';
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
function render(reason=''){
 stopWalking?.();
 groupIllustration(game);
 const s=game,mode=stageFor(s,panel,chat);
 updateMarketAdvice(s);
 guideLine=uiGuide(s);
 scene.hidden=!!s?.trip||['map','directory'].includes(panel)||lateFair(s)||!!(s&&s.queue.length&&festival(s)?.title===s.queue[0][1]);
 document.querySelector('#lights').hidden=scene.hidden;
 document.querySelector('#signature').textContent=s&&s.turn<yearDays?'店舖評價 '+s.reputation+'・訂單 '+s.orders+'/12':'霧汐鎮・月光藥房';
 scene.className=s?.closing?'night':s?['morning','','night'][phase(s.hour)]:'';
 let html=!s?cover():s.closing&&!lateFair(s)?closeOfDay(s):panel==='map'?walkPage(s):s.trip?panels.outing(s):panel==='directory'?panels.townPage(s):s.queue.length?dialog(s):s.turn===yearDays?finale(s):home(s);
 if(panel&&!['map','directory'].includes(panel)){
  const [title,body]=contents(s);
  const back=fromBook&&panel!=='book'&&panel!=='plan'&&!body.includes('data-cmd="book"')?btn('回手帳','book','full'):'';
  html='<div inert>'+html+'</div><div class="shade" id="backdrop"><section role="dialog" aria-label="'+title+'" class="panel"><div class="line"><h2>'+title+'</h2>'+btn('關閉','close','close')+'</div>'+guideLine+(marketAdvice?.text||'')+panels.clue(s,panel)+body+back+'</section></div>';
 }
 if(guideLine&&['map','directory'].includes(panel))html+='<aside class="guideMap toast" role="status">'+guideLine+'</aside>';
 drawStage(html,s,mode,reason);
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
 if(!diaryCommand(s,key,arg,prev)&&!catCommand(s,key,arg)&&!decorCommand(s,key,arg)&&!knockCommand(s,key,arg)&&!routineCommand(s,key,arg,prev))switch(key){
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
   if(game.inTown&&!game.trip&&!game.queue.length&&!game.closing)panel='map';
   break;
  case 'map':if(s&&!s.trip&&!s.queue.length&&s.turn<yearDays)panel='map';break;
  case 'directory':if(prev==='map')panel='directory';break;
  case 'streetTalk':{
   const p=Math.floor(i/10),k=i%10;
   if(prev!=='map'||!places[p]||!present(projected(s,p),p).includes(k)||!setOut(s,p)){panel=prev;break}
   s.trip.fromStreet=true;chat={id:k,topic:-1};break;
  }
  case 'letters':letterRoute=arg==null?null:i;panel='letters';break;
  case 'book':if(!prev)bookTab=0;fromBook=true;panel='book';break;
  case 'bookTab':if(prev==='book'&&bookTabs[i]){bookTab=i;panel='book'}break;
  case 'sound':toggleSound();panel=prev;break;
  case 'style':pixel=!pixel;panel=prev;break;
  case 'close':if(prev==='directory')panel='map';if(prev==='plan'&&planFromBook)panel='book';break;
  case 'plan':planFromBook=prev==='book';panel='plan';break;
  case 'dismiss':
   s.closing=false;message='';
   februaryInterlude(s);
   break;
  case 'sleep':message=action(s,'rest');break;
  case 'infuse':if(infuse(s,i))message='已備好'+s.infusion+'花草露';panel='fields';break;
  case 'waitTide':
   if(s.trip?.place===7&&s.hour<tide(s)&&!chat&&!s.queue.length&&fits(s,tide(s)-s.hour))advance(s,tide(s)-s.hour);
   break;
  case 'practice':case 'observe':case 'errand':case 'sail':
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
  case 'attend':
   chat=null;
   // The planner already records the date and chapter. Use it for direct
   // appointments too, without displacing a reminder for somebody else.
   if(currentPin(s)==null)pinMeeting(s,i);
   attend(s,i);break;
  case 'guest':chat=null;meetLocal(s,i);break;
  case 'reread':readingRoute=i;panel='reread';break;
  case 'shelf':s.shelf[i]=!s.shelf[i];panel='shop';break;
  case 'price':if(i===0||i===1)s.price=i;panel='shop';break;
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
   if(!s.excerpt&&s.ending===i){if(!archive.includes(i))archive.push(i);rememberYear(s);leaveBookmark(s)}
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
 
 if(!panel||panel==='map'||panel==='directory'||!game){fromBook=false;planFromBook=false}
 if(game){
  // Keep an invitation or a fresh note within reach, even after closing.
  if(!panel&&!game.trip&&!game.queue.length&&!game.closing&&game.turn<yearDays){
   if(['next','dismiss'].includes(key)&&game.letterDay&&Object.values(game.letterDay).includes(game.turn-1)&&game.mailSeen!==game.turn){
    letterRoute=null;panel='letters';
   }else if(key==='sell'&&currentPin(game)!=null){panel='plan'}
  }
  game.inTown=panel==='map'||panel==='directory';
  if(prev==='map'&&key==='close')delete game.streetPos;
 }
 ping(72,.25,.025);
 // Browsing the title screen or returning from an excerpt must not
 // rewrite a full journey, even if it came from an earlier version.
 if(panel==='letters'&&letterRoute==null&&game)game.mailSeen=game.turn;
 if(game||key==='style')save();
 if(!panel&&message&&(key==='brew'||key==='sell')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  if(key==='brew'){brewEffect(i);return}
  if(sale.sold!=null){sellEffect(sale);return}
 }
 render(key);
 if(key==='bookTab')app.querySelector('.bookTabs [aria-pressed="true"]')?.focus({preventScroll:true});
 if(panel&&prev===panel&&panel!=='bottle'&&key!=='bookTab'&&app.querySelector('.panel'))app.querySelector('.panel').scrollTop=scroll;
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
