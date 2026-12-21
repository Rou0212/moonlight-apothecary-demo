// Presentation templates for the journal, outing and shop.
// Read the game's existing records, rules and commands. The original story,
// transactions, rewards and save migration stay in their owning modules.
const panels=(()=>{

function pairList(s){
 return '<p class="minor">🕐 見面 1h　重讀 0h<br>可約到年底</p>'+duets.map((d,i)=>{
  const done=s.pairs?.[i],ok=pairReady(s,i);
  if(!ok&&!done)return '';
  return btn('<span class="duoFaces">'+d.who.map(k=>portrait(k,'record')).join('')+'</span><span><small>'+pairNames(d)+'</small><b>'+d.title+'</b><small>'+(done?'重讀　・　'+d.answers[done.choice][0]:'可見面')+'</small></span>','pair '+i,'pairCard'+(ok?' ready':''));
 }).join('')+(secretReady(s)?secretEntry(s):'')+btn('回手帳','book','full');
}
function oldPage(s){
 if(!s.oldPage)return '';
 const {title,scent}=s.oldPage,n=handNotes[scent];
 return '<details class="journal"><summary>上一段旅程　'+escapeText(title)+'</summary>'+
 (n?n[0]+'<br>'+recipes[scent][0]+'・'+ingredients[n[1]][0]+'先下':'書籤後有個歪歪的貓掌印。「今年也要陪妳吃飯。」')+'</details>';
}
function openPlan(s,i){
 const open=actors.map((_,id)=>id).filter(id=>planAt(s,id)?.ok)
  .sort((a,b)=>planAt(s,a).start-planAt(s,b).start);
 const pick=i??currentPin(s);
 const chosen=open.includes(pick)?pick:open[0];
 const names=open.map(id=>btn(people[actors[id]].name,'pin '+id,id===chosen&&(pick==null||open.includes(pick))?'active':'')).join('');
 let page='<div class="timelineBar"><b>'+month(s)+' 月 '+day(s)+' 日　'+clock(s.hour)+'</b><small>第 '+day(s)+'/7 天・剩 '+freeHours(s)+' 小時</small></div>';
 if(message?.startsWith('營業 '))page+='<p class="planReceipt">'+escapeText(message)+'</p>';
 if(pick!=null&&!open.includes(pick)&&actors[pick]!=null){
  return page+'<p class="box">'+people[actors[pick]].name+'・今日已過，可改天再約</p>'+
   (names?'<h3>今天還能去見誰？</h3><div class="planPicks">'+names+'</div>':'')+
   btn('取消今天的提醒','unpin','full')+btn('查看所有支線','paths','full')+btn('回藥房','close','full');
 }
 if(chosen==null)return page+'<p class="box">今天沒有可赴的約</p>'+btn('查看支線','paths','full')+btn('回藥房','close','full');
 const ap=planAt(s,chosen),k=actors[chosen],step=nextVisit(s,chosen);
 page+='<div class="planPicks">'+names+'</div>'+
 '<div class="planScene">'+portrait(k,'record')+'<div><b>'+step[1]+'</b><small>'+people[k].name+'　・　'+storyPlace(ap.place)+'　單程 '+travel[ap.place]+'h</small></div></div>'+
 '<div class="timeLine"><span><b>'+clock(s.hour)+'</b>現在出發</span><i></i><span><b>'+clock(ap.start)+'</b>'+(ap.wait?'等 '+ap.wait+'h 後見面':'見面')+'</span><i></i><span><b>'+clock(ap.end)+'</b>回藥房</span></div>'+
 (ap.extra?'<div class="planExtra">'+(ap.full?'＋2h　最晚 '+clock(ap.latest)+' 出發<br>'+clock(ap.end+ap.extra)+' 回店':'今天能見面，不能多陪<br>另日 ＋2h　最晚 '+clock(ap.latest)+' 出發。')+'</div>':'')+
 btn(ap.wait?'等候並赴約':'現在赴約','attend '+chosen,'full')+
 '<details class="planFold"><summary>先開店再赴約？</summary><div class="planOptions">';
 for(let h=1;h<=4;h++){
  const end=s.hour+h,later=planAt(s,chosen,h);
  if(end>21)continue;
  const warn=!later?.ok||!later.full;
  const desc=!later?.ok?'今天趕不上':later.full?clock(later.end)+' 回店'+(later.extra?'<br>可多陪到 '+clock(later.end+later.extra):''):clock(later.end)+' 回店，無法多陪';
  page+=btn('<b>'+h+'h ・ '+clock(end)+' 收店</b><span>'+desc+'</span>','planShop '+(chosen*10+h),warn?'latePlan':'');
 }
 page+='</div><small>🕐 試排，去貨架才確認營業</small></details>'+
 (currentPin(s)===chosen?btn('取消今天的提醒','unpin','full'):btn('提醒我去找'+people[k].name,'rememberPlan '+chosen,'full'))+
 btn('查看所有支線','paths','full');
 return page;
}
function sampleShelf(){
 return '<p class="sampleIntro">可重玩，不覆蓋旅程存檔</p>'+
 excerpts.map(([r,date,name,prompt],i)=>btn(portrait(actors[r],'record')+'<span><small>'+date+'</small><b>'+name+'</b><small>'+prompt+'</small></span><i></i>','sample '+i,'sampleCard')).join('');
}
function memoryLink(){
 return shelfMemory.years||archive.length?btn('結局收藏　'+archive.length+' / '+endings.length+'　・　歷年收藏','memories','full'):'';
}
function memoryShelf(s){
 const v=shelfMemory;
 const block=(title,list)=>list.length?'<details class="journal"><summary>'+title+'　'+list.length+'</summary><p>'+list.join('、')+'</p></details>':'';
 return '<p class="minor">歷年紀錄可重讀<br>本輪配方、材料需重新取得</p>'+
 block('結局收藏',archive.map(i=>endings[i][0]))+block('走過的職業',v.careers.map(i=>careers[i][0]))+
 (!v.vials.length?'':'<details class="journal"><summary>歷年藥水　'+v.vials.length+' / '+recipes.length+'</summary>'+v.vials.map(i=>potionRow(tile(i,44,true),recipes[i][0],v.aromas.includes(i)?''+handNotes[i][0]:recipes[i][6])).join('')+'</details>')+
 block('節慶紀念品',v.fairs.map(m=>fairs.find(f=>f.m===m).token))+
 block('來訪故事',v.stories.map(code=>{const d=duets[Math.floor(code/10)];return d.title+'・'+d.answers[code%10][0]}))+
 (v.letters.length?block('書籤裡的信',v.letters.map(i=>secretEnd[i][0])):'')+
 (v.yearsLog||[]).map(y=>'<article class="decision"><small>第 '+y.n+' 年　・　'+endings[y.ending][0]+'</small><b>'+escapeText(y.title)+'　'+escapeText(y.nature)+'</b><p>'+escapeText(y.line)+'</p></article>').join('')+
 btn(s.turn>=yearDays?'回結局':'回手帳',s.turn>=yearDays?'close':'book','full');
}
const talentPerks=['手作成功率 +4%','開店成交率 +4%','每天首次採集多一份星露','每日每人首聊 ♥＋1'];
function growthPage(s){
 const profile=growthProfile(s);
 return '<section class="growthBook"><div class="growthHead">'+portrait(3,'record')+
  '<div><b>'+profile.title+'</b><div>'+profile.cat+'</div></div></div>'+
  '<small>2 點開提示、專長話題<br>4 點獲得常駐效果</small>'+
  growthTracks.map((t,i)=>{
   const n=profile.scores[i],open=n>=2;
   return '<div class="growthTrack">'+tile(t.icon,38)+'<div><div class="growthLabel"><b>'+t.name+'</b><span>'+n+' / '+t.cap+'</span></div>'+
    '<progress max="'+t.cap+'" value="'+n+'" aria-label="'+t.name+'"></progress>'+
    '<small>'+t.task+' ＋1</small><small class="'+(n>=4?'unlocked':'')+'">'+(n>=4?'':'4 點　')+talentPerks[i]+'</small></div>'+
    btn(t.gift+'<small>'+(open?'查看提示':'還差 '+(2-n)+' 點')+'</small>',t.panel,'')+'</div>';
  }).join('')+careerLink(s)+talentJournal(s)+((pairsWaiting(s)||Object.keys(s.pairs||{}).length)?pairEntry(s):'')+
  btn('回手帳','book','full')+'</section>';
}
function fairPage(s){
 const f=fairToday(s),back=btn('回手帳','book','full');
 if(!f)return '<p>節慶當天，記得到藥房門口看看今年的題目。</p>'+back;
 const receipt=fairReceipt(s,f);
 if(receipt)return receipt+'<small>結果已寫進手帳。</small>'+back;
 const [title,factor,,rival]=tournaments[f.m],q=fairQuestions[f.m],name=recipes[f.k][0],bring=freeBottle(s,f.k);
 return '<div class="growthHead">'+tile(f.k,48,true)+'<div><b>'+title+'</b><div>'+q.prompt+'</div></div></div>'+
  '<p class="minor">'+rival+'　79 分<br>首獎 ≥80　優選 ≥65<br>限 1 次　立即評分　🕐0h</p>'+
  q.entries.map(([track,label],i)=>{
   const r=judging(s,f,i),t=growthTracks[track];
   return '<article class="entryCard"><b>'+label+'</b><small>基礎 45＋'+t.name+' '+r.talent+'<br>＋'+factor+' '+r.season+'</small>'+
    btn('直接參賽　'+r.total+' 分','fairSubmit '+i,'full')+
    btn('附上'+name+' ×1　'+(r.total+10)+' 分','fairBottle '+i,'full',!bring)+'</article>';
  }).join('')+(bring?'':btn(s.stock[f.k]?name+' 已為訂單預留，去備貨':'先調製'+name+'','lab','full'))+
  '<small>🧪−1　加 10 分<br>不使用預留品</small>'+back;
}
const heartBar=(s,k)=>'<span class="heartBar" aria-label="好感 '+hearts(s,k)+' 顆心"><b>'+'♥ '+hearts(s,k)+'</b> / 5'+'</span>';
const fieldBtn=s=>!foundCount(s)?'':btn('四季採集簿　'+foundCount(s)+' / '+wilds.length,'fields','full');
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
  const time=ap?.ok?(ap.wait?'等 '+ap.wait+'h<br>':'')+clock(ap.start)+' 見・'+clock(ap.end)+' 回'+(ap.extra?'<br>多陪 2h，最晚 '+clock(ap.latest)+' 出發':''):ap?'今天已錯過':'';
  return {i,rank:ap?.ok?(ap.wait?1:0):stage===3?4:ap?2:3,html:
   '<article class="thread">'+characterRow(portrait(k,'record'),title,heartBar(s,k)+'　'+stage+' / 3 章<br>'+info)+
   '<div>'+routeHint(s,i)+'</div>'+detail+(insightLine?'<details><summary>專長對話</summary><p>'+insightLine+'</p></details>':'')+(time?'<small>'+time+'</small>':'')+
   '<div class="threadTools">'+(ap?.ok?btn(ap.wait?'等候並赴約':'現在赴約','attend '+i,''):stage<3?btn('查看地圖','map'):'')+
   (stage?btn('重讀故事','reread '+i):'')+(k===fisher?btn('人物誌','fisher'):'')+(letter?btn('窗邊的便條','letters '+i):'')+'</div></article>'};
 });
 return '<div class="outingNote"><b>'+dateLine(s)+'</b><span>每章 🕐 1h　🪙 200</span><small>🕐 等候及往返另計</small></div>'+
 list.sort((a,b)=>a.rank-b.rank).map(x=>x.html).join('')+(inBook?'':btn('回手帳','book','full'));
}
function fieldBook(s){
 const n=foundCount(s);
 return '<h3>'+skyLabel(s)+'<br>'+tideLine(s)+'</h3>'+forecast(s)+
 '<h3>限定材料　已採 '+n+' / '+wilds.length+'</h3>'+
 (!s.infusion&&!s.trip&&Object.values(s.specimens||{}).some(x=>x?.qty)?'<div class="outingNote"><b>花草露</b><small>消耗 1 份，保留採集紀錄<br>下一鍋有失敗風險時必成</small></div>':'')+
 (n===wilds.length?'<div class="box">四季採集家<br>小壯在最後一頁蓋了一枚墨色爪印。</div>':'')+
 (s.infusion?'<div class="box">已備好'+s.infusion+'花草露</div>':'')+
 wilds.map(([name,,p,rule,,desc],j)=>{
  const item=s.specimens?.[j],first=item&&{turn:item.first};
  return materialRow('',name+(item?' × '+item.qty:''),places[p]+'<br>'+rule+
   (item?'<br>'+month(first)+' 月 '+day(first)+' 日初採<br>'+desc:'')+(item?.last===s.turn?'<br>今日已採':''),
   item?.qty&&!s.infusion&&!s.trip?btn('製露','infuse '+j):'');
 }).join('')+voyageCard(s)+btn('回地圖','map','full');
}
function venue(s){
 const p=s.trip.place,late=!fits(s,1),stamp='<p>今日已完成</p>';
 let body='';
 if(p===4)body=s.today.errand?stamp:'<div class="outingNote"><b>每日 2 選 1　🕐 1h</b><small>保留月單與大型委託用藥。</small></div>'+posted(s).map(j=>{
  const [text,k,g]=errands[j];
  return '<article class="box">'+text+'<p>'+recipes[k][0]+' ×1 換 '+ingredients[g][0]+' × 2</p>'+btn(freeBottle(s,k)?'交付'+recipes[k][0]:s.stock[k]?'已留給訂單':'庫存不足','errand '+j,'full',late||!freeBottle(s,k))+'</article>';
 }).join('');
 if(p===5)body=forecast(s)+(s.today.observed?stamp:btn('轉動星盤　星砂 ×1　🕐 1h','observe','full',late));
 if(p===6){
  const [name,tip]=lessons[s.turn%lessons.length];
  body=s.today.quiz?stamp:'<div class="outingNote"><b>'+name+'　・　米菈的示範</b><span>'+tip+'</span></div>'+btn('一起試藥　1h・星露 +1','practice','full',late);
 }
 if(p===7)body='<div class="outingNote"><b>🌊 '+tideLine(s)+'</b><span>退潮可採潮汐晶</span></div>';
 if(p===8)body='<div class="outingNote"><b>晚香花　夜露菇　星砂</b><span>起霧時另有白霧果。</span></div>';
 return (late?'<p>已預留回程，剩餘不足 1h。</p>':'')+body+([5,7,8].includes(p)?voyageCard(s):'')+btn('回到'+places[p],'close','full');
}
function townPage(s){
 const points=[[34,73],[82,26],[16,28],[49,53],[17,53],[51,23],[81,53],[20,94],[81,95]];
 const pins=points.map(([x,y],i)=>{
  const home=i===3,ok=home||fits(s,travel[i]*2);
  return '<button class="pin uiButton '+(home?'homePin textBack':'standard')+'" data-cmd="'+(home?'close':'visit '+i)+'" '+(ok?'':'disabled')+' style="left:'+x+'%;top:'+y+'%">'+(home?'月光藥房':places[i])+'</button>';
 }).join('');
 const rows=[0,1,2,4,5,6,7,8].map(i=>{
  const at=projected(s,i),ok=fits(s,travel[i]*2),names=present(at,i).map(k=>people[k].name).join('、');
  const story=fits(s,travel[i]*2+1)&&storiesAt(at,i).length;
  const rare=fits(s,travel[i]*2+1)&&fieldSpecials(at,i);
  const feature=rare?''+rare:i===7?'🌊 '+tideLine(s):i===8?'晚香花、夜露菇、星砂':venueTitles[i]||goods(i);
  return '<button class="uiButton standard destination'+(suggestStop(s,i)?' suggestedStop':'')+'" data-cmd="visit '+i+'" '+(ok?'':'disabled')+'><span class="view '+(i===7&&ebb(at)?'shore lowtide':landscapes[i])+' light'+phase(s.hour)+'"></span><span class="grow"><strong>'+places[i]+'</strong>　'+(ok?'往返 '+travel[i]*2+'h':'時間不足')+
  '<span>'+(story?'<em>新故事</em> ':'')+(names?names+'・':'')+(rare?'<em>'+feature+'</em>':feature)+'</span></span><b></b></button>';
 }).join('');
 return '<div class="town phase'+phase(s.hour)+'"><div class="atlasPage"><div class="line townHead"><h2>霧汐鎮</h2><span>'+dateLine(s)+'</span>'+btn('回街上','map','mapHome')+'</div><div class="atlasBody"><div><div class="district">'+pins+'</div><div class="skyTab">'+btn((foundCount(s)?'四季採集簿':'天氣預報')+'<br>'+skyLabel(s)+'<br>'+tideLine(s),'fields','full')+'</div></div><div class="destList"><p>'+btn('支線赴約','paths','meetLink')+'</p><div class="ways">'+rows+'</div></div></div></div></div>';
}
function atmosphere(s,i){
 if(i>=3&&i<=6)return '';
 const type=weather(s);
 return '<div class="weather w'+type+'" aria-hidden="true">'+Array.from({length:type==='雨'?50:type==='霧'?0:14},(_,k)=>'<i style="left:'+((k*37)%103)+'%;--rest:'+((k*71)%96)+'%;animation-delay:-'+(k*.91%6)+'s"></i>').join('')+'</div>';
}
function fieldBar(s,i,status,guest,star){
 const room=fits(s,1),rare=room&&fieldSpecials(s,i);
 const info=fieldNames(s,i).replace(/ × /g,'×');
 const task=venueTitles[i]?btn(venueTitles[i],'venue','venueBtn'):'';
 const tideBtn=i!==7?'':s.hour<tide(s)?btn('等退潮<br>'+(tide(s)-s.hour)+'h','waitTide','venueBtn'):'';
 if(i===3)return '<div class="tripbar badge"><div class="grow"><b>洛恩在藥房門口</b></div>'+btn('回藥房','return','primary')+'</div>';
 const lead=rare?''+rare:star.length?''+star.map(k=>people[k].name).join('、')+' 有新故事':info||venueHints[i]||storyPlace(i);
 const detail=i===7?'🌊 '+tideLine(s):info?(s.trip.gathers?'已採 '+s.trip.gathers+' 次':'首採 💧 星露 +'+(extraDew(s)?2:1)+''):'🕐 1h';
 const gathered=s.trip.receipt;
 const feedback=gathered&&!gathered.startsWith('✦')?'<div class="tripLoot badge" role="status">'+chipify(gathered)+'</div>':'';
 return feedback+'<div class="tripbar badge"><div class="grow"><b>'+(status||(i===7?(ebb(s)?'退潮・':'漲潮・'):'')+lead)+'</b><small>'+((rare||status)&&info?info+'<br>':'')+detail+(i===7?'<br>':'　')+'剩 '+freeHours(s)+'h</small>'+guest+'</div><div class="fieldActions">'+task+tideBtn+
  (info?btn('採集<br>1h','gather','',!room):'')+(s.trip.fromStreet?btn('回街上<br>'+travel[i]+'h','streetBack'):'')+btn('回藥房<br>'+travel[i]+'h','return','primary')+'</div></div>';
}
function lessonOffer(s,k){
 if(k===4&&!s.taught[k]&&hearts(s,k)>=3&&s.bonds[5]<2){
  const invitation=s.bonds[5]?'七月起，傍晚來螢草林陪我試一鍋。':'三月起，上午來螢草林找我比一場吧。';
  return '<small class="choiceNote">焦黑的殘頁　「'+invitation+'」</small>';
 }
 return lessonReady(s,k)?btn('學習'+recipes[lessonId(k)][0],'learn','primary'):'';
}
function conversationActions(s,k,topic){
 const decision=pendingReply(s);
 if(decision)return '<div class="choiceNote">'+(s.trip.scripted&&s.trip.decision===1?'回答會影響第 3 章':'想怎麼回答？')+'</div>'+
  decision.map(({label,bill,gain,extra},j)=>{
   const late=!fits(s,1+extra),same=decision.every(d=>d.gain===gain);
   const tags=[same?'':'<span class="heart">♥</span> +'+gain,bill?'🪙 −'+bill:'',extra?'🕐 +'+extra+'h':''].filter(Boolean).join('　');
   return btn(label+'<small>'+tags+(late?'・時間不足':'')+'</small>','reply '+j,'choiceBtn',s.cash<bill||late);
  }).join('');
 if(s.queue.length>1)return '<button type="button" data-cmd="next" class="turnPage uiButton standard" aria-label="繼續對話">繼續</button>';
 if(s.trip.invite)return btn('回藥房　'+clock(s.hour+travel[s.trip.place]),'next','primary');
 if(s.queue.length&&!shifts[phase(s.hour)][s.trip.place].includes(k))return btn('道別','next','primary');
 if(s.queue.length)return btn('繼續聊','follow','primary')+btn('結束對話','next');
 const quit=btn('再見','bye','bye');
 if(!present(s,s.trip.place).includes(k))return quit;
 if(chat.gift||topic||chat.lesson)return btn('繼續聊','ask -1')+quit;
 const topics=skillButton(s,k)+[...(k===fisher&&s.catchDay!==s.turn?[0]:[]),...dailyTopics(s,k)].map(j=>{
  return btn(people[k].topics[j][0]+' · 15 分','ask '+j,'',!talkReady(s,k,j));
 }).join('')+(chatsToday(s,k)>=2?'<small>今天聊過兩個話題了，明天再來吧。</small>':'')+lessonOffer(s,k);
 if(s.affinity[k]>=100||s.gifted[k]===month(s))return topics+btn(s.affinity[k]>=100?'好感已滿':'本月已送禮','give','give',true)+quit;
 const known=favorite[k].filter(i=>recipeReady(s,i)||s.stock[i]>0);
 const gifts=(known.length?'':'<small>學會喜歡的藥水後再送禮</small>')+known.map(i=>{
  const ready=giftReady(s,k,i);
  const label='送'+recipes[i][0]+(ready?' × 1':reserved(s,i)?'（已留單）':'（缺貨）');
  return btn(label,'give '+i,'give',!ready);
 }).join('');
 return topics+gifts+quit;
}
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
  <div class="answers">${progress?btn(''+progress[1]+'<br>🕐 1h'+(progress[5].some(a=>a.extra)?(fits(s,3)?'（可多陪 2h）':'<br>＋2h 須 17:00 抵達'):''),'beginStory '+k,'primary',!fits(s,1)):''}${conversationActions(s,k,topic)}</div></div></section>`;
}
function outing(s){
 const i=s.trip.place;
 const location='<div class="badge"><h2>'+storyPlace(i)+'</h2><small><span>'+dateLine(s)+'</span>・'+skyLabel(s)+'</small></div>';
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
// The game owns the forecasts. Give each number a label in the UI.
function clue(s,panel){
 const html=growthHint(s,panel);
 if(panel==='shop')return html
  .replace(/明早 🪙([\d,]+) → ([\d,]+) 幣。/g,'現價 🪙$1　明早 🪙$2')
  .replace(/第 1 → \d+ 瓶　🪙([\d,]+) → ([\d,]+)/g,'首瓶 🪙$1　末瓶 🪙$2');
 if(panel==='fields')return html.replace(/ (\d+:\d+) → (\d+:\d+)/g,'<br>$1 出發　$2 到');
 return html;
}
return {clue,pairList,oldPage,openPlan,sampleShelf,memoryLink,memoryShelf,growthPage,fairPage,pathsPage,fieldBtn,fieldBook,venue,townPage,outing};
})();
