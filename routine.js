// Only a discovered aroma is remembered. Recalculate heat for today's weather.
function beginRemembered(s,i){
 if(!beginCraft(s,i))return false;
 if(hasAroma(s,i))brewDraft.mix=handTargets(s,i);
 return true;
}
const routineRecipes=s=>handNotes.flatMap((note,i)=>note&&discovered(s,i)&&recipeReady(s,i)?[i]:[]);
const routineFits=(s,hours)=>fits(s,hours)&&!(day(s)===7&&!s.filled&&s.hour+hours>=21);
function routineEntry(s){
 if(!routineRecipes(s).length)return '';
 return btn('備貨開店　›','routine','green routineLink');
}
let shopDraft=null,shopReport=null;
function routineStart(s){
 const list=routineRecipes(s);
 if(!list.length)return;
 const last=s.lastRoutine;
 const prefer=[last?.i,festival(s)?.k,s.trend,...list];
 const i=prefer.find(k=>list.includes(k)&&!missing(s,k).length)??list[0];
 const pots=last?.i===i&&last.pots>0&&last.pots<=5&&routineFits(s,last.pots*2+1)&&
  recipes[i][4].every(k=>s.bag[k]>=last.pots)?last.pots:1;
 const hours=[last?.hours,3,2,1].find(h=>Number.isInteger(h)&&h>=1&&h<=4&&routineFits(s,pots*2+h))||1;
 return {owner:s,time:stamp(s),i,pots,hours,price:s.price};
}
// A plan never purchases ingredients or consumes stock until confirmed.
function routineCheck(s,d){
 if(d?.owner!==s||d.time!==stamp(s)||s.trip||s.closing||s.queue.length||!routineRecipes(s).includes(d.i))return '請重新安排';
 const {i,pots,hours,price}=d;
 if(![pots,hours,price].every(Number.isInteger)||pots<1||pots>5||hours<1||hours>4||price<0||price>2)return '請重新安排';
 const duration=pots*2+hours;
 if(!fits(s,duration))return '超過打烊時間';
 if(!routineFits(s,duration))return '今天是月底，請留時間交月單';
 if(recipes[i][4].some(k=>s.bag[k]<pots))return '材料不足';
 if(s.rush&&s.rush.due<=stamp(s)+duration&&!s.rush.accepted)return '委託即將到期，請先回覆';
 return '';
}
function routinePage(s){
 const {i,pots,hours,price}=shopDraft;
 const [name,,,,needs]=recipes[i],from=s.hour+pots*2,end=from+hours;
 const known=hasAroma(s,i),grade=known?handGrade(s,i,handTargets(s,i)):null;
 const choices=(items,key,selected)=>items.map(([k,label])=>
  '<button class="routineOption" aria-pressed="'+(k===selected)+'" data-cmd="'+key+' '+k+'">'+label+'</button>').join('');
 const failed=routineCheck(s,shopDraft);
 const bottles=3*pots+Math.min(s.dew,pots);
 const chosen=priceOf({...s,price},i);
 const forecast={...s,stock:s.stock.slice()};
 forecast.stock[i]+=bottles;
 const hold=reserved(forecast,i);
 const tags=[known?'✦ '+handNotes[i][0]+'・'+flameNames[handTargets(s,i)[2]]:'快煉',
  '首鍋 '+(grade?.chance??rate(s,i))+'%'];
 const due=s.rush&&s.rush.due<=stamp(s)+pots*2+hours;
 const recipeOptions=routineRecipes(s).map(k=>[k,tile(k,37,true)+'<small>'+recipes[k][0]+'</small>']);
 return '<section class="routineBoard">'+
  (recipeOptions.length>1?'<div class="routineShelf" role="group" aria-label="已煉成的配方">'+choices(recipeOptions,'rtPick',i)+'</div>':'')+
  '<div class="routineSummary">'+tile(i,60,true)+'<div><b>'+name+'</b><small>'+tags.join('　')+'</small></div>'+
  '<div class="routineCount">'+btn('−','rtPots '+(pots-1),'',pots===1)+'<strong>'+pots+' 鍋</strong>'+btn('＋','rtPots '+(pots+1),'',pots===5)+'</div></div>'+
  '<div class="routineNeeds">'+needs.map(k=>'<span'+(s.bag[k]<pots?' class="short"':'')+'>'+ingredients[k][3]+' '+ingredients[k][0]+' '+s.bag[k]+'/'+pots+'</span>').join('')+'</div>'+
  '<div class="routineStrip" role="group" aria-label="營業時數"><b>營業</b>'+choices([1,2,3,4].map(k=>[k,k+'h']),'rtHours',hours)+'</div>'+
  '<div class="routineStrip" role="group" aria-label="營業價格"><b>售價</b>'+choices([[0,'85 折'],[1,'原價'],[2,'125%']],'rtPrice',price)+'</div>'+
  '<div class="routineBill" role="status">'+
  '<div><span>'+clock(s.hour)+'　備貨</span><span>最多 '+bottles+' 瓶'+(hold?'・預留 '+hold+' 瓶':'')+'</span></div>'+
  '<div><span>'+clock(from)+'　開店</span><span>'+name+' '+chosen+' 幣／瓶</span></div>'+
  '<small>'+(s.shelf[i]?'沿用貨架':'加上架 '+name)+'・'+(price===1?'全店原價':price===2?'全店加價':'全店優惠')+'・'+clock(end)+' 結束</small></div>'+
  (due&&s.rush.accepted?'<small class="routineAlert">大型委託 '+clock(s.rush.due%24)+' 到期，將依庫存結算</small>':'')+
  planReminder(s,hours+pots*2)+'<div class="routineFoot">'+btn('取消','lab')+
  (failed==='材料不足'?btn('找材料','source '+i,'green'):failed.startsWith('委託')?btn('查看委託','order','green'):
   btn(failed||'開始 ・ 共 '+(hours+pots*2)+' 小時','rtGo','green',!!failed))+'</div>'+
  '<small class="routineHint">遇到劇情會暫停，訂單保留不出售。</small></section>';
}
// The game engine is the sole owner of costs, success rolls, elapsed time,
// order reservations, incoming story events, and the nightly closing report.
function runRoutine(s,d,random=Math.random){
 if(routineCheck(s,d))return;
 const {i,pots,hours,price}=d;
 const report={i,done:0,made:0,failed:0,rescued:0,opened:false,entered:s.hour};
 for(let n=0;n<pots;n++){
  const batch=hasAroma(s,i)?{mix:handTargets(s,i)}:{};
  const before=s.made[i],count=amount(s,i),kelp=s.kelp;
  if(!action(s,'brew',i,random,batch))break;
  report.done++;
  if(s.made[i]>before)report.made+=count;
  else report.failed++;
  if(s.kelp<kelp)report.rescued++;
  if(s.queue.length||s.closing)break;
 }
 if(!report.done)return;
 if(report.done===pots&&!s.queue.length&&!s.closing&&fits(s,hours)){
  const shelf=s.shelf.slice();shelf[i]=true;
  if(stockCount({...s,shelf})){
   s.shelf[i]=true;s.price=price;
   report.opened=!!action(s,'sell',hours,random,report);
  }
 }
 if(report.opened)s.lastRoutine={i,pots,hours};
 report.until=s.closing?21:s.hour;
 return report;
}
function routineSummary(r){
 const made=recipes[r.i][0]+'入庫 '+r.made+' 瓶'+(r.failed?'・失敗 '+r.failed+' 鍋':'');
 const result=r.opened?'售出 '+r.sold+' 瓶・收入 '+r.total+' 幣':'尚未開店';
 return made+'・'+result;
}
function routineReport(s){
 const r=shopReport;
 return '<div class="routineDone">'+tile(r.i,80,true)+'<h3>'+(r.opened?'收入 ＋'+money(r.total)+' 幣':'沒有可售藥水，保留營業時間')+'</h3>'+
  '<p>'+clock(r.entered)+' — '+clock(r.until)+'</p>'+
  '<div class="routineBill"><div><span>'+recipes[r.i][0]+'・'+r.done+' 鍋</span><b>入庫 '+r.made+' 瓶</b></div>'+
  (r.failed?'<small>'+r.failed+' 鍋失敗，留下餘燼炭 × '+r.failed+'</small>':'')+
  (r.rescued?'<small>潮眠藻救回 '+r.rescued+' 鍋</small>':'')+
  (r.opened?'<div><span>本次來客 '+r.guests+' 位</span><b>售出 '+r.sold+' 瓶</b></div>':'')+
  '</div>'+(!s.filled&&s.stock[order(s)]>heldForRush(s,order(s))?btn('已留月單・前往交付','order','full'):'')+
  btn('回藥房','close','green full')+'</div>';
}
function routineCommand(s,key,arg,prev){
 if(key==='routine'){
  shopDraft=routineStart(s);
  panel=shopDraft?'routine':'lab';
  return true;
 }
 if(!['rtPick','rtPots','rtHours','rtPrice','rtGo'].includes(key))return false;
 if(prev!=='routine'||shopDraft?.owner!==s)return true;
 panel='routine';
 if(key==='rtGo'){
  const result=runRoutine(s,shopDraft);
  if(!result)return true;
  shopReport=result;shopDraft=null;
  panel=s.queue.length||s.closing?'':'runReport';
  message=panel?'':routineSummary(result);
  ping(79,.36,.042,.05);ping(84,.52,.036,.24);
  return true;
 }
 const k=Number(arg);
 if(!Number.isInteger(k))return true;
 if(key==='rtPick'&&routineRecipes(s).includes(k))shopDraft.i=k;
 if(key==='rtPots'&&k>=1&&k<=5)shopDraft.pots=k;
 if(key==='rtHours'&&k>=1&&k<=4)shopDraft.hours=k;
 if(key==='rtPrice'&&k>=0&&k<3)shopDraft.price=k;
 return true;
}
