const debt = 44000,yearDays=84;
const slots = ['上午','下午','傍晚'];
const names = ['澄露','澄露','澄露','小壯','嶼禾','蒔婆婆','諾亞','洛恩','菲菲','澄露','米菈','阿湛'];
const places = ['港口市集','白帆燈塔','螢草林',null,'麥香麵包店','星月研究所','紫羅蘭藥舖','月影海岸','霧海外島'];
const findsAt = i=>ingredients.flatMap((row,k)=>row[2]===i?[k]:[]);
const ingredients = [
 ['蜜橙',12,0,'🍊'],['薄荷',10,2,'🌿'],['鹽晶',16,1,'🧂'],['晚香花',20,2,'🪻'],
 ['琥珀蜜',26,0,'🍯'],['月光貝',32,1,'🐚'],['夜露菇',38,2,'🍄'],['星砂',46,1,'✨']
];
// 名稱、等級、基礎成功率、單瓶定價、每鍋材料、色彩、用途
const recipes = [
 ['晴橙露',1,100,54,[0,1],'#fa963b','讓曬衣繩上多一刻陽光'],
 ['涼風飲',1,94,64,[1,2],'#2acbb7','把海風留在口袋裡'],
 ['安夢香',2,90,79,[3,4],'#976ad9','趕走枕頭裡的雷聲'],
 ['潮音蜜',2,88,87,[2,4,1],'#e77353','把遠方的歌聲封進貝殼'],
 ['霧行水',3,86,104,[5,2,3],'#51afff','照出霧中的石階'],
 ['螢火酒',4,84,121,[6,4,0],'#8cc643','點亮一整罐夏天'],
 ['拾光墨',5,82,139,[7,5,1],'#5353c8','顯出被海水洗掉的字'],
 ['飛星露',6,80,155,[7,6,3],'#dd648b','讓信紙長出翅膀'],
 ['引航星燈',7,100,0,[7,6,5,4],'#10bebe','指引忘記歸途的船'],
 ['貓薄荷糖',1,96,60,[1,0],'#87a86b','讓小貓願意回家'],
 ['守夜茶',1,95,70,[3,1],'#6e81af','陪守燈人熬過漫長的夜'],
 ['杏仁蜜糖',1,94,90,[4,0,1],'#d6a95c','將出爐的香甜藏進瓶中'],
 ['春根露',1,94,95,[1,3,2],'#81af90','喚醒沉睡的根芽'],
 ['旅人鹽糖',1,92,115,[2,4,5],'#c29b63','旅途再遠也能嚐到家的味道'],
 ['藍繩護符',1,92,125,[5,6,2],'#7195bb','把回港的約定繫在繩上'],
 ['留燈湯',1,90,130,[3,4,6],'#aa8cae','留一盞溫暖的燈'],
 ['星圖墨',1,90,140,[7,5,2],'#6568a1','使星圖在夜色中浮現']
];
const intro = [
 [9,'[圖:lighthouse]昨晚風暴把白帆燈塔的透鏡打碎了。我把月光藥房押給船行，才趕在漲潮前換上新鏡。'],
 [3,'[氣]妳看清楚借據了嗎？年底得還清 '+debt.toLocaleString('en-US')+' 枚星幣，否則就得交出店鑰匙。還有，我的魚乾算進伙食費了嗎？'],
 [0,'[笑]算了兩份！今天先煮一鍋晴橙露，留一瓶交訂單，剩下的擺上架吧。']
];
// 每月首日觸發
const chapters = [
 ['裂開的月亮',4,'[驚]我是守白帆燈塔的嶼禾，剛從塔上跑下來。所有船都進港了，可我數了三遍，水裡還有第十三盞桅燈。那艘船沒有影子。',0,0],
 ['瓶裡的敲門聲',3,'[驚]叩、叩叩。半夜有人從空瓶裡敲門。我回敲兩下，牠居然跟我說早安。',1,1],
 ['回信',5,'[想]把空瓶泡進晚香花茶裡。你瞧，瓶底浮出一行字，「請告訴我們，岸在哪裡？」',2,3],
 ['缺頁的航海誌',4,'[想]舊簿子裡記著一艘「小滿號」。每次起霧，它都載著一船沒寄出去的信出航。',3,2],
 ['收件人',2,'[驚]這封信寫給七歲的我！「請把這顆橘子分一半給躲雨的小貓。」那時小壯還沒來呢。',4,5],
 ['橘子皮小船',3,'[羞]我記得那天。妳把半顆橘子挖空，放了塊魚肉，順著水溝漂給我。',2,4],
 ['夏夜的渡口',5,'[哭]村裡每戶都收到了一封舊信。可惜墨水淡了。借我幾滴拾光墨，我想知道老伴當年寫了什麼。',6,7],
 ['未寄出的話',5,'[羞]他寫「門廊的花記得澆」。我等了三十年，還以為是什麼情話呢。明天陪我去看看那些花吧。',5,6],
 ['逆流',4,'[哭]第十三盞燈越漂越遠。船頭一直向著我們，可燈塔的光總穿過它。',4,5],
 ['貓的辦法',3,'[想]把店裡的香味送到海上吧。反正每次我迷路，聞到鍋底那股焦味就知道往哪走。',7,7],
 ['一百扇窗',0,'[笑]大家都開了窗。蜜橙、薄荷、晚香花……整條街聞起來好像一座大藥櫃。小滿號轉向了！',5,6],
 ['最後一封信',4,'[笑]船靠岸了。最後一封信的收件人是月光藥房。今晚妳想跟誰一起拆？記得到手帳看一眼借據。',7,7]
];
const fisher=7;
const fleetLetter='那兩位守船人也寄來了一封信。拆開來，裡面是一整排橘子皮小船，每一艘都朝著家的方向。';
const endings = [
 ['熄燈後的推車','未能清償借款',1,'[哭]船行收走了店鑰匙。我抱著空藥鍋坐在台階上，聽見熟悉的叩、叩叩。','小壯推來一輛舊推車，車上掛著小滿號的信。「明早，碼頭第一攤缺個會煮晴橙露的人。」'],
 ['月光常開','清償借款',0,'[笑]我把蓋著「清償」的借據折成一艘船，放進櫥窗。小滿號寄來的信只有一句話。','「下次起霧，也請替我們留一盞燈。」我把門牌翻到營業中，往鍋裡多放了一顆橘子。'],
 ['店長有尾巴','還清並完成小壯支線',3,'[笑]信封裡是一枚小小的銅牌，上面刻著店長的名字。小壯昂著頭，讓我把它繫在紅圍巾上。','隔天，第一位客人拿著一條魚來換藥。我翻開新店規。第二條，鮮魚視同現金。'],
 ['兩盞燈的距離','還清並完成嶼禾支線',4,'信紙是一張小滿號的航線圖。嶼禾在兩端各蓋了一座燈塔，一座在岬角，另一座在我的櫃檯。','[羞]春天起，我們輪班搭船送藥。每當我從外島回來，岸上總有個人拎著兩顆橘子。'],
 ['整座鎮的花園','還清並完成蒔婆婆支線',5,'拆信時，細小的種子從摺痕裡滾出來。第一個來領花苗的孩子說，要叫它「別走」。','[笑]隔年，從藥房到港口一路開滿淡藍色的花。婆婆坐在花裡，笑著替每一盆掛上新名字。'],
 ['第十三盞星燈','還清、完成小壯、嶼禾和蒔婆婆支線、交付至少 8 張訂單並煉成引航星燈',0,'我們把引航星燈放進小滿號的船艙。藍色的小花、燈塔章、紅圍巾，依序映在玻璃上。','[圖:letters]信裡是四張空白船票。天亮前，我們在藥房掛上「出海一日」，去替海的另一頭送第一封回信。']
];
function fresh(){
 return {turn:0,hour:9,cash:260,paid:0,earned:0,spent:0,xp:0,skill:0,charm:0,orders:0,filled:false,
  affinity:Array(8).fill(0),talked:[],liked:[],gifted:[],trend:1,glut:recipes.map(()=>0),taught:[],recentTalk:[],chatDays:[],chatCount:[],chatUsed:[],topicDay:[],topicOffers:[],
  reputation:50,regulars:0,dew:0,kelp:0,catchDay:-1,topics:Array(8).fill(0),memory:[],seen:[],today:daily(),lastDay:null,
  bag:[3,4,2,2,1,0,0,0],stock:recipes.map(()=>0),made:recipes.map(()=>0),
  shelf:recipes.map(()=>true),price:1,bonds:actors.map(()=>0),keepsakes:[],rush:null,completed:0,offered:0,history:[],queue:[],ending:null};
}
const daily=(from=50)=>({earned:0,spent:0,sold:0,orders:0,from,sales:recipes.map(()=>0)});
function restore(s){
 if(!s)return null;
 // Retired side maps always resume in the corresponding main location.
 s.price=s.price===0?0:1;
 if(s.trip){
  for(const key of ['nearView','cave','puzzle'])delete s.trip[key];
  if(s.trip.place===9)s.trip.place=7;
 }
 if(s.mist?.open){s.forestGift=true;s.dewDay??=s.mist.blessed}
 delete s.mist;
 if(!s.today){
  Object.assign(s,{reputation:50,regulars:0,dew:0,topics:Array(7).fill(0),memory:[],seen:[],today:{...daily(),partial:s.turn%3!==0},lastDay:null});
  // Settle legacy sale inventory once, preserving the story flag.
  if(s.stock[8]&&s.ending===null){
   const credit=s.stock[8]*184;
   s.cash+=credit;s.earned+=credit;s.legacy=credit;
   if(s.turn===108&&s.ending===null)pay(s,Math.max(0,18000-s.paid));
  }
  s.made[8]=Number(!!(s.made[8]||s.stock[8]));
  s.stock[8]=0;
  if(s.trip?.met)s.trip.actor=actors[s.trip.place];
  for(const list of [s.queue,s.history])for(const row of list)if(row[1]==='霧汐鎮的早晨'&&row[0]===2)row[0]=9;
 }
 s.glut??=[];s.taught??=[];s.recentTalk??=[];s.chatDays??=[];s.chatCount??=[];s.chatUsed??=[];s.topicDay??=[];s.topicOffers??=[];
 for(const [key,value] of [['stock',0],['made',0],['shelf',true],['glut',0]])for(let i=0;i<recipes.length;i++)s[key][i]??=value;
 for(const d of [s.today,s.lastDay])if(d?.sales)for(let i=0;i<recipes.length;i++)d.sales[i]??=0;
 s.kelp??=0;
 s.catchDay??=-1;
 s.topics[fisher]??=0;
 if(!s.affinity){
  s.affinity=s.topics.map(bits=>((bits&1)+(bits>>1))*10);
  s.bonds.forEach((steps,i)=>{
   const k=actors[i];
   s.affinity[k]=Math.max(s.affinity[k],[0,20,45,60][steps]);
  });
  s.talked=[];s.liked=[];s.gifted=[];
  s.trend=pickTrend({...s,turn:Math.floor(s.turn/9)*7,xp:Math.floor(s.xp*200/55)});
 }
 if(!s.keepsakes){
  s.keepsakes=[];s.rush=null;s.completed=0;s.offered=0;
  while(s.bonds.length<actors.length)s.bonds.push(0);
  // Keep old short stories in the journal. An old conversation can finish
  // at its original location, even after its speaker's shift has changed.
  if(s.trip?.met&&s.trip.actor!==undefined)s.trip.visited=[s.trip.actor];
 }
 if(!s.today.sales)s.today={...daily(s.reputation),...s.today,partial:s.turn%3!==0};
 if(s.hour==null)migrateClock(s);
 // Reflow only the unread part of a pre-pagination save, keeping its choice
 // on the final page. Do not replay any events or their rewards.
 const unread=s.queue.flatMap(row=>{
  // Older monthly messages appended their gift inside the dialogue itself.
  const gift=row[3]==null&&row[2].match(/　(〔收到[^〕]+〕)$/);
  if(gift){row[2]=row[2].slice(0,gift.index);row[3]=gift[1]}
  return dialogPages(row);
 });
 if(unread.length!==s.queue.length){
  if(s.trip?.length!=null)s.trip.length+=unread.length-s.queue.length;
  s.queue=unread;
 }
 return s;
}
const month=s=>Math.min(12,1+Math.floor(s.turn/7));
const day=s=>s.turn>=yearDays?7:s.turn%7+1;
const phase=h=>h<13?0:h<17?1:2;
const clock=h=>Math.floor(h)+':'+String(Math.round((h%1)*60)).padStart(2,'0');
const localClock=h=>(h<12?'上午 ':h<18?'下午 ':'晚上 ')+clock(h>12?h-12:h);
const stamp=s=>s.turn*24+s.hour;
const dateOf=n=>month({turn:Math.floor(n/24)})+' 月 '+day({turn:Math.floor(n/24)})+' 日 '+clock(n%24);
const travel=[.5,1,1,0,.5,1,.5,1,1.5];
const freeHours=s=>21-s.hour-(s.trip?travel[s.trip.place]:0);
const fits=(s,h)=>s.turn<yearDays&&h>0&&freeHours(s)>=h;
const loan=s=>debt-(s.credit||0);
const firstLevelXP=100,levelStep=200;
const level=s=>s.xp<firstLevelXP?1:Math.min(8,2+Math.floor((s.xp-firstLevelXP)/levelStep));
const xpToNext=s=>level(s)===8?0:firstLevelXP+(level(s)-1)*levelStep-s.xp;
function migrateClock(s){
 const t=s.turn,oldDay=Math.floor(t/3),mapped=d=>7*Math.floor(d/3)+d%3;
 s.turn=mapped(oldDay);s.hour=t>=108?21:9+t%3*4;
 // Prior months had less earning time. Keep already earned money and payments intact.
 s.credit=Math.round((debt-18000)*Math.floor(t/9)/12);
 s.xp=Math.floor(s.xp*200/55);
 for(const key of ['talked','liked'])s[key]=s[key].map(d=>d==null?null:mapped(d));
 if(s.catchDay>=0)s.catchDay=mapped(s.catchDay);
 if(s.firstBrew)s.firstBrew=s.firstBrew.map(n=>n==null?null:mapped(Math.floor(n/3))*24+9+n%3*4);
 if(s.rush)s.rush.due=Math.min(83*24+21,stamp(s)+(s.rush.accepted?48:24));
 if(s.trip){s.trip.gathers=0;s.trip.visited??=[]}
 if(s.ending===null&&s.turn<yearDays){
  for(const items of [s.queue,s.history])for(const row of items)
   if(row[1]==='霧汐鎮的早晨'&&row[0]===3)row[2]=intro[1][1];
 }
}
// A completed outing belongs to this day's report only. Never add a flag to the save.
const metToday=new WeakSet();
function advance(s,h,random=Math.random){
 s.hour+=h;
 if(s.rush&&stamp(s)>=s.rush.due)resolveRush(s,false,true);
 // Interrupt neither a conversation nor the walk home.
 if(s.trip){
  if(s.trip.met&&s.trip.decision==null)metToday.add(s.today);
  return;
 }
 const fair=festival(s);
 if(fair?.night&&s.hour>=19)openFair(s);
 if(s.hour>=17&&s.hour<21&&s.offerDay!==s.turn){
  s.offerDay=s.turn;offerRush(s,random);
 }
 if(s.hour<21)return;
 const d={...s.today,friendship:friendshipNote(s),month:month(s),day:day(s),to:s.reputation,filled:s.filled};
 // Keep the existing friendship line in the daily summary, including for ledger replays.
 const pin=s.plan;
 const met=metToday.has(s.today)||(pin?.day===s.turn&&s.bonds[pin.route]>pin.chapter)||
  Object.values(s.letterDay||{}).includes(s.turn)||Object.values(s.pairs||{}).some(pair=>pair.turn===s.turn);
 if(!d.friendship&&(met||s.chatDays?.includes(s.turn)))d.friendship=catLine(d,met?'meeting':'chat');
 s.lastDay=d;
 s.glut=s.glut.map(n=>n*.7);
 s.today=daily(s.reputation);
 s.closing=true;s.turn++;
 if(s.turn===yearDays){morningMail(s);pay(s,loan(s));return}
 s.hour=9;
 if(s.turn%7===0)arrive(s,random);
 if(festival(s)&&!festival(s).night)openFair(s);
 morningMail(s);
}
const baseRate=(s,i)=>Math.min(100,recipes[i][2]+(level(s)-recipes[i][1])*4+s.skill*2);
const rate=(s,i)=>s.infusion?100:baseRate(s,i);
// The first ingredient changes the aroma. Texture, flame and direction
// determine the grade. A wet or snowy day calls for one extra flame.
// [signature, first ingredient ID, grind, heat, clockwise=1]
const handNotes=[
 ['日出薄荷',1,0,1,1],['初潮霜鹽',2,2,0,0],
 ['枕邊晚香',3,0,0,0],['遠洋鹽糖',4,1,2,1],
 ['貝殼微光',5,2,1,0],['橙皮夏夜',0,1,1,1],
 ['褪色星圖',7,2,0,1],['夜航花信',3,1,2,0],null,
 ['貓耳薄荷',1,0,1,1],['夜燈微暖',3,0,0,0],['甜杏橘香',4,1,1,1],['雨後新芽',1,2,0,1],['行囊甜鹽',2,1,2,0],['潮聲結繩',5,2,1,0],['微火留香',3,0,1,1],['星海流墨',7,2,0,0]
];
function handTargets(s,i){
 const [,first,grind,heat,stir]=handNotes[i];
 return [first,grind,Math.min(2,heat+Number(['雨','雪'].includes(weather(s)))),stir];
}
function handGrade(s,i,mix){
 if(!handNotes[i]||!Array.isArray(mix)||mix.length!==4)return;
 const target=handTargets(s,i);
 const grade=target.slice(1).filter((t,n)=>t===mix[n+1]).length;
 const natural=Math.min(100,rate(s,i)+grade*2+(aromaCount(s)>=4?4:0));
 const coal=natural<100&&s.ember>0;
 const chance=Math.min(100,natural+(coal?5:0));
 return {grade,chance,coal,bonus:Math.max(0,grade-1),special:grade===3&&mix[0]===target[0]};
}
function handReady(i,mix){
 return handNotes[i]&&Array.isArray(mix)&&mix.length===4&&recipes[i][4].includes(mix[0])&&
  [0,1,2].includes(mix[1])&&[0,1,2].includes(mix[2])&&[0,1].includes(mix[3]);
}
const missing=(s,i)=>recipes[i][4].filter(k=>!(s.bag[k]>0));
// A fixed supply calendar keeps the day's goods intact across saves and repeat visits.
const cargo=[1,5,0, 7,4,3, 2,6,1, 4,7,5, 0,3,6, 2,1,4, 5,0,7, 6,2,3];
const wares=s=>{
 const offset=(s.turn%8)*3;
 return cargo.slice(offset,offset+3);
};
const stockAtMarket=(s,k)=>wares(s).includes(k)?Math.max(0,2-(s.today.bought?.[k]||0)):0;
function canBuy(s,k){
 return s.trip?.place===0&&!s.trip.invite&&!s.queue.length&&!s.closing&&
  s.turn<yearDays&&s.hour>=9&&s.hour<17&&stockAtMarket(s,k)>0&&s.cash>=ingredients[k][1];
}
function buyMaterial(s,k){
 if(!canBuy(s,k))return false;
 const price=ingredients[k][1];
 s.cash-=price;s.spent+=price;s.today.spent+=price;
 s.bag[k]++;
 const bought=s.today.bought??={};
 bought[k]=(bought[k]||0)+1;
 return true;
}
const order=s=>chapters[month(s)-1][3];
const reward=s=>recipes[order(s)][3]*2;
const prices=[0.85,1];
const retail=(i,scale=1)=>Math.round(recipes[i][3]*1.1*scale);
const glutFactor=(s,i)=>Math.max(.5,1-.04*(s.glut[i]||0));
const priceOf=(s,i)=>retail(i,prices[s.price]*(i===s.trend?1.2:1)*glutFactor(s,i));
const demandLabel=(s,i)=>glutFactor(s,i)<.95?' ↘':' →';
const recordSale=(s,k)=>{const price=priceOf(s,k);s.glut[k]=(s.glut[k]||0)+1;return price};
const discovered=(s,i)=>Number.isInteger(i)&&i>=0&&i<recipes.length&&s.made[i]>0;
const discoveredCount=s=>recipes.filter((_,i)=>discovered(s,i)).length;
const heldForRush=(s,k)=>s.rush?.accepted&&s.rush.k===k?Math.min(s.stock[k],s.rush.qty):0;
const reserved=(s,k)=>Math.min(s.stock[k],heldForRush(s,k)+Number(!s.filled&&order(s)===k));
const sellable=(s,k)=>k===8||!s.shelf[k]?0:s.stock[k]-reserved(s,k);
const stockCount=s=>s.stock.reduce((sum,_,k)=>sum+sellable(s,k),0);
const reputationChange=[2,.2];
const odds=(s,h=s.hour)=>Math.min(100,[94,80][s.price]+(s.orders+s.completed>=4?4:0)+s.charm*2+Math.round((s.reputation-50)*.5)+(phase(h)===1?6:0));
const loyalCount=s=>s.regulars;
const weight=h=>h<11||h>=19 ? .5:h<13||h>=17?1:1.6;
const visitors=(s,h=s.hour)=>(.14+s.reputation*.0066)*weight(h);
const walkIns=(s,random=Math.random)=>Math.floor(visitors(s)+random());
const canStudy=(s,i)=>(i?s.charm:s.skill)<Math.min(5,level(s));
const haul=[2,1,2];
const harvest=(s,k)=>haul[ingredients[k][2]]+Number(k===1&&s.bonds[2]>0);
const amount=(s,i)=>i===8?1:s.dew?4:3;
// Inline cues describe the speaker's first beat. The journal keeps one complete
// line, even when the dialogue box needs two or more pages to show it.
const moods={笑:'smile',驚:'shock',哭:'sad',羞:'shy',氣:'angry',想:'think'};
const emotes={smile:'♪',shock:'！',sad:'💧',shy:'✿',angry:'💢',think:'…'};
function readMood(line=''){
 let mood='',pic='';
 const text=line.replace(/\[(?:([笑驚哭羞氣想])|圖:([\w-]+))\]/g,(_,emotion,image)=>{
  if(emotion)mood=moods[emotion];else pic=image;
  return '';
 });
 return [mood,text,pic];
}
function dialogPages(item){
 const [face,title,line,...receipt]=item;
 if(line.length<=34)return [item];
 const [,text]=readMood(line),chars=Array.from(text);
 if(chars.length<=34)return [item];
 // Prefer a sentence boundary, then a clause. Never strand closing punctuation
 // or split a number, and avoid a tiny last page if two natural breaks fit.
 const pages=[];
 let cue=line.slice(0,line.length-text.length);
 for(let start=0;start<chars.length;){
  let end=chars.length;
  if(end-start>34){
   let best=-Infinity;
   for(let i=start+1;i<=start+34;i++){
    const prev=chars[i-1],next=chars[i];
    if(/[，。！？：；、）》】」』…—\s]/.test(next)||/[「『（《【]/.test(prev))continue;
    const mark=/[」』）》】]/.test(prev)?chars[i-2]:prev;
    const boundary=/[。！？]/.test(mark)?90:/[，；：…]/.test(mark)?50:0;
    const score=boundary+Math.min(i-start,chars.length-i)-((i-start<5||chars.length-i<5)?40:0)-(/\d/.test(prev)&&/[\d,]/.test(next)?100:0);
    if(score>best){best=score;end=i}
   }
   if(best===-Infinity)end=start+34;
  }
  pages.push([face,title,cue+chars.slice(start,end).join('')]);
  start=end;cue='';
 }
 pages.at(-1).push(...receipt);
 return pages;
}
function event(s,face,title,line,...receipt){
 const item=[face,title,line,...receipt];
 s.history.push(item);
 s.queue.push(...dialogPages(item));
}
function arrive(s,random){
 s.trend=pickTrend(s,random);
 const [title,face,line,,gift]=chapters[month(s)-1];
 s.filled=false;
 s.bag[gift]+=2;
 event(s,face,month(s)+' 月　'+title,line,'〔收到'+ingredients[gift][0]+' × 2〕');
}
function start(random){
 const s=fresh();
 intro.forEach(([face,line])=>event(s,face,'霧汐鎮的早晨',line));
 arrive(s,random);
 return s;
}
function nextVisit(s,i){
 const step=routes[i][s.bonds[i]];
 return step&&step[0]<=month(s)&&hearts(s,actors[i])>=required[s.bonds[i]]?step:null;
}
// The outing stays on its departure date until the player heads home.
function setOut(s,i){
 if(s.trip||s.queue.length||s.closing||!places[i]||!fits(s,2*travel[i]))return;
 s.trip={place:i,met:false,visited:[],gathers:0};
 advance(s,travel[i]);return true;
}
const milestones=[10,20,30,45,60];
const favorite=[[2],[1],[3],[0],[4,1],[5,0],[6,2],[1]];
const preferred=[1,1,0,1,0,0,1,0];
// teacher indexed by recipe ID, and personal gifts from each resident.
const teachers=[3,0,5,1,2,7,4,6],personalGifts=[2,1,4,0,3,4,7,5];
const recipeKnown=(s,i)=>i<9||Boolean(s.taught[teachers[i-9]]);
const recipeReady=(s,i)=>recipeKnown(s,i)&&level(s)>=recipes[i][1];
const lessonId=k=>9+teachers.indexOf(k);
const lessonReady=(s,k)=>hearts(s,k)>=3&&!s.taught[k]&&(k!==4||s.bonds[5]>=2);
function learnRecipe(s,k){
 if(!s.trip||s.queue.length||!present(s,s.trip.place).includes(k)||!lessonReady(s,k))return;
 s.taught[k]=true;s.bag[personalGifts[k]]++;return lessonId(k);
}
const chatsToday=(s,k)=>s.chatDays[k]===s.turn?s.chatCount[k]||0:0;
const talkReady=(s,k,t)=>fits(s,.25)&&chatsToday(s,k)<2&&!(s.chatDays[k]===s.turn&&s.chatUsed[k]?.includes(t));
const likedTopic=(k,t)=>t<2?t===preferred[k]:t%2===0;
const clients=[3,1,0,2,4,0,6,5,7,6,1,3];
const client=s=>clients[month(s)-1];
const required=[0,2,4];
const hearts=(s,k)=>milestones.filter(n=>s.affinity[k]>=n).length;
function present(s,i){
 if(s.trip?.invite)return [s.trip.actor];
 const roster=shifts[phase(s.hour)][i];
 if(s.queue.length&&s.trip?.place===i&&s.trip.actor!=null&&!roster.includes(s.trip.actor))return [roster[0],s.trip.actor];
 return roster;
}
function befriend(s,k,n){
 const before=s.affinity[k];
 s.affinity[k]=Math.min(100,before+n);
 return s.affinity[k]-before;
}
function remember(s,k,t){
 if(!Number.isInteger(t)||t<0||t>13||!talkReady(s,k,t)||!s.trip||!present(s,s.trip.place).includes(k)||s.queue.length)return 0;
 if(s.chatDays[k]!==s.turn){s.chatDays[k]=s.turn;s.chatCount[k]=0;s.chatUsed[k]=[]}
 s.chatCount[k]++;s.chatUsed[k].push(t);const recent=s.recentTalk[k]??=[];recent.push(t);if(recent.length>8)recent.shift();
 s.topics[k]|=1<<t;
 s.memory[k]=t;
 const today=s.turn;
 let points=0;
 if(s.talked[k]!==today){s.talked[k]=today;points+=growthTracks[3].score(s)>=4?4:3}
 if(likedTopic(k,t)&&s.liked[k]!==today){s.liked[k]=today;points+=3}
 const gain=befriend(s,k,points);
 advance(s,.25);return gain;
}
const giftItem=(s,k)=>favorite[k].find(i=>s.stock[i]>reserved(s,i));
const giftReady=(s,k,i=giftItem(s,k))=>s.affinity[k]<100&&s.gifted[k]!==month(s)&&favorite[k].includes(i)&&s.stock[i]>reserved(s,i);
function give(s,k,i=giftItem(s,k)){
 if(!s.trip||s.queue.length||!present(s,s.trip.place).includes(k)||!giftReady(s,k,i))return;
 s.stock[i]--;
 s.gifted[k]=month(s);
 if(hearts(s,k)>=3)s.bag[personalGifts[k]]++;
 return befriend(s,k,12);
}
function heartsShort(s,route){
 const stage=s.bonds[route],step=routes[route][stage];
 return !step||step[0]>month(s)?0:Math.max(0,required[stage]-hearts(s,actors[route]));
}
function friendshipNote(s){
 if(s.reminded===month(s)||s.turn>=yearDays-1)return;
 const route=actors.findIndex((_,i)=>heartsShort(s,i)>0);
 if(route<0)return;
 const k=actors[route];
 for(let t=0;t<3;t++){
  const where=shifts[t].findIndex(group=>group.includes(k));
  if(where<0)continue;
  s.reminded=month(s);
  return names[faces[k]]+'好像有話想說。'+slots[t]+'去'+places[where]+'聊聊吧，還差 '+heartsShort(s,route)+' 顆心。';
 }
}
function pickTrend(s,random=Math.random){
 const pool=recipes.flatMap((r,k)=>k!==8&&k!==order(s)&&recipeReady(s,k)?[k]:[]);
 return pool[Math.floor(random()*pool.length)];
}
// Compatibility for a pre-update save in the middle of a scene.
const replies=[
 [
  [['買一條魚給你（10 幣）','只是因為今天風大，需要補充體力。',10],['那我們回家吧。','嗯。回去的路上，順便經過魚攤。']],
  [['我不會放手的。','說到做到。不然我就把妳的帳本藏起來。'],['你在說小滿號嗎？','……下次再說。今天風太大，我耳朵冷。']],
  [['蓋下藥房的印章','很好。印泥還沒乾，先別讓我踩到帳本。'],['抱住小壯','放、放手！店長是有威嚴的！……再三秒就好。']]
 ],
 [
  [['下次我帶安夢香來。','……那我今晚先試著只數兩遍。'],['數燈不是你一個人的工作。','說得簡單。……不過，謝謝。']],
  [['下次換你教我調燈。','好。先從擦透鏡開始，別留指紋。'],['你該多休息。','我會試試。只是試試。']],
  [['在帳本第一頁蓋上燈塔章','這樣，妳的帳本也算有燈了。'],['那你一定要回來。','我會。這次我會記得數自己。']]
 ],
 [
  [['可以教我怎麼採嗎？','先蹲下來，跟草說聲早安。它會比較願意把葉子給妳。'],['我會小心的。','嗯。說到要做到，林子都記得。']],
  [['讓下一艘船帶一包種子出海吧。','好孩子。種子比信走得遠。'],['默默把種子分完','手很穩。妳會是個好藥師。']],
  [['把標籤收進藥房的抽屜','好。等那孩子來，記得泡一杯涼風飲給他。'],['婆婆，我們一起等吧。','傻孩子，我當然會等。我最會等了。']]
 ]
];
// Use the completed day's date, never tomorrow's weather or a random draw.
const catLines={
 big:['今天賺得多。妳的晚飯也加菜。','錢袋太沉了。分一半我幫妳顧。','魚乾明天買。妳先睡。','數夠了吧？剩下的我來。'],
 ordinary:['還行。今天的魚乾不用扣了。','店長准妳偷懶了。快去睡。','枕頭暖好了。只是剛好坐過。','帳明天再算。妳都打三個呵欠了。','妳先吃。我又沒說要搶。'],
 bottle:['新藥挺香。瓶子貼歪了，我來。','圖鑑又多一頁。這頁我壓著。','新配方記好了？那就別熬夜。','新藥那欄，記得寫上助手小壯。','新藥聞過了。嗯，尾巴沒炸。'],
 meeting:['赴約回來啦？飯還熱著。','見面挺開心嘛。尾巴借妳靠。','才沒等妳。門口剛好好睡。','見到想見的人了？那就好。'],
 chat:['今天聊得真久。水在桌上。','嗓子啞了吧。茶，趁熱喝。','想說就說。我耳朵又沒睡。','妳聊得那麼開心，我就沒插嘴。'],
 rain:['雨傘又忘了？毛巾在椅背上。','外頭還在下。今晚我守門。','鞋子濕了。去換，我顧著火。','別淋雨了。傘下還擠得下我。'],
 snow:['外頭下雪。手伸來，借妳暖。','雪都沾到帽子了。低頭，我拍。','那條圍巾借妳。別弄丟喔。','下雪了。被窩給妳留了一半。'],
 failed:['鍋焦了。手沒燙到吧？','鍋底我看過了。明天再刷。','一鍋而已。妳先去吃飯。'],
 quiet:['今天沒開店。我睡得很好。','今天店裡好靜。陪我坐一下。','店休也好。妳該歇歇了。']
};
const reportTurn=d=>7*((d.month||1)-1)+(d.day||1)-1;
function catLine(d,kind){
 const lines=catLines[kind],turn=reportTurn(d);
 // Count occurrences on the fixed calendar, so even sparse snow days
 // use all the lines without keeping a counter in the save.
 if(kind==='rain'||kind==='snow'){
  const sky=kind==='rain'?'雨':'雪';
  let count=0;
  for(let t=0;t<turn;t++)if(weather({turn:t})===sky)count++;
  return lines[count%lines.length];
 }
 return lines[turn%lines.length];
}
function catReport(d){
 if(d.day===7&&!d.filled)return '這個月的訂單沒交。下次把便條貼在魚乾罐上。';
 if(d.friendship)return d.friendship;
 if(d.discoveries?.some(i=>i!==8))return catLine(d,'bottle');
 const sky=weather({turn:reportTurn(d)});
 if(sky==='雨'||sky==='雪')return catLine(d,sky==='雨'?'rain':'snow');
 if(d.failed)return catLine(d,'failed');
 if(d.earned-d.spent>=Math.ceil(debt/yearDays))return catLine(d,'big');
 return catLine(d,d.opened?'ordinary':'quiet');
}
// First catch is a gift. The result is saved for the whole day, including empty nets.
function checkNet(s,random=Math.random){
 if(s.trip?.place!==0||!present(s,0).includes(fisher)||s.queue.length||s.turn>=yearDays)return;
 const today=s.turn;
 if(s.catchDay===today)return 'again';
 const first=s.catchDay<0;
 s.catchDay=today;
 if(!first&&random()>=(hearts(s,fisher)>=2 ? 0.5 : 0.3))return 'empty';
 s.kelp++;
 return first?'first':'gift';
}
function choices(s){
 if(s.paid<loan(s))return [0];
 const list=[1];
 s.bonds.forEach((n,i)=>{if(n===3)list.push(endingIds[i])});
 if(s.bonds.slice(0,3).every(n=>n===3)&&s.orders>=8&&s.made[8])list.push(5);
 return list;
}
function pay(s,n){
 const sum=Math.min(loan(s)-s.paid,s.cash,n);
 s.cash-=sum;
 s.paid+=sum;
}
const extraDew=s=>(s.forestGift||growthTracks[2].score(s)>=4)&&s.dewDay!==s.turn;
function action(s,kind,i,random=Math.random,values){
 if(s.turn>=yearDays||s.queue.length||s.closing)return;
 if(Boolean(s.trip)!==(kind==='visit'||kind==='gather'))return;
 const hours=kind==='sell'?i:kind==='visit'?travel[s.trip.place]:kind==='gather'?1:kind==='rest'?21-s.hour:2;
 if(kind!=='visit'&&!fits(s,hours))return;
 let message='',xp=0;
 const old=level(s);
 if(kind==='brew'){
  if(!recipes[i])return;
  const [name,min,,,needs]=recipes[i];
  if(!recipeReady(s,i)||missing(s,i).length||(i===8&&s.made[8]))return;
  if(values?.mix&&!handReady(i,values.mix))return;
  const hand=values?.mix&&handGrade(s,i,values.mix);
  if(s.rush&&s.rush.due<stamp(s)+hours)resolveRush(s,false,true);
  const first=!discovered(s,i);
  for(const k of needs)s.bag[k]--;
  const failed=i!==8&&random()*100>=(hand?hand.chance:rate(s,i));
  if(hand?.coal)s.ember--;
  const boosted=s.infusion&&i!==8&&baseRate(s,i)<100;
  if(boosted)delete s.infusion;
  const rescue=failed&&s.kelp>0;
  if(rescue)s.kelp--;
  const ok=!failed||rescue,count=amount(s,i);
  if(ok){
   if(!discovered(s,i)){
    (s.firstBrew??=[])[i]=stamp(s)+hours;
    (s.today.discoveries??=[]).push(i);
   }
   s.made[i]++;
   if(i!==8){s.stock[i]+=count;if(s.dew)s.dew--}
  }
  if(!ok){s.today.failed=true;s.ember=(s.ember||0)+1}
  xp=ok?9+(hand?.bonus||0):6;
  message=(rescue?'潮眠藻救回一鍋！':'')+(i===8?'引航星燈已點亮，收進手帳':ok?name+' × '+count+' 入庫':'火候過頭了，這鍋煉製失敗');
  if(!ok)message+='・餘燼炭 +1';
  if(hand){
   const found=ok&&hand.special&&!s.aromas?.[i];
   if(ok){
    const best=s.bestBrew??=[];
    best[i]=Math.max(best[i]||0,hand.grade);
    if(found){
     (s.aromas??=[])[i]=stamp(s)+hours;
     s.dew++;
     message+='・✦ '+handNotes[i][0]+'・星露 +1';
    }
   }
   values.result={...hand,ok,rescue,found,count:ok?count:0,xp};
  }
  if((hand||!ok)&&s.hour+hours>=21)s.today.finalBrew=message;
  if(boosted)message='花草露護鍋・'+message;
  if(first&&ok)message='✦ 圖鑑解鎖・'+message;
 }else if(kind==='sell'){
  if(!Number.isInteger(i)||i<1||i>4||!stockCount(s))return;
  const available=()=>sellable(s,s.trend)>0&&glutFactor(s,s.trend)>.66?s.trend:s.stock.reduce((best,_,k)=>sellable(s,k)>0&&(best<0||glutFactor(s,k)>glutFactor(s,best))?k:best,-1);
  let sold=0,total=0,guests=0;
  const bonus=festivalSales(s);
  if(bonus){
   const k=festival(s).k;
   s.stock[k]-=bonus;s.today.sales[k]+=bonus;sold+=bonus;guests+=bonus;for(let j=0;j<bonus;j++)total+=recordSale(s,k);
  }
  for(let h=0;h<i;h++){
   const loyal=h===0?loyalCount(s):0,count=walkIns(s,random)+loyal;
   guests+=count;
   for(let j=0;j<count;j++){
    const k=available();
    if(k<0)break;
    if(j<loyal||random()*100<odds(s)){
     sold++;s.today.sales[k]++;total+=recordSale(s,k);s.stock[k]--;
    }
   }
   s.reputation=Math.min(100,Math.max(0,Math.round((s.reputation+reputationChange[s.price])*10)/10));
   if(h+1<i){s.hour++;if(s.rush&&s.rush.due<=stamp(s))resolveRush(s,false,true)}
  }
  if(!guests&&i>=2){
   // A shop open for two hours or more always sees at least one visitor.
   const k=available();guests=1;
   if(k>=0){sold++;s.today.sales[k]++;total+=recordSale(s,k);s.stock[k]--}
  }
  if(values)Object.assign(values,{sold,guests,total,bonus});
  s.today.sold+=sold;s.today.opened=true;
  s.today.guests=(s.today.guests||0)+guests;
  s.regulars=Number(s.price===0&&sold>0);
  s.cash+=total;s.earned+=total;s.today.earned+=total;
  message='營業 '+i+' 小時・來客 '+guests+' 位・售出 '+sold+' 瓶・收入 '+total+' 幣';
  if(bonus)message+='（含節慶加購 '+bonus+' 瓶）';
  xp=i;
 }else if(kind==='gather'){
  const p=s.trip.place;
  if(s.trip.invite||!fieldYields(s,p).length)return;
  const rare=collectWilds(s,p);
  for(const k of fieldYields(s,p))s.bag[k]+=fieldQty(s,p,k);
  const blessed=extraDew(s);
  if(!s.trip.gathers)s.dew++;
  if(blessed){s.dew++;s.dewDay=s.turn}
  s.trip.gathers++;xp=3;
  message='採集 '+s.trip.gathers+' 次・'+fieldNames(s,p)+(s.trip.gathers===1?'・星露 +'+(blessed?2:1):blessed?'・星露 +1':'');
  if(rare.length){
   const names=rare.map(j=>wilds[j][0]);
   (s.today.wild??=[]).push(...names);
   message='✦ '+names.join('、')+'　'+message;
  }
 }else if(kind==='visit'){
  if(s.trip.place!==i)return;
  message=places[i]+'回程 '+hours+' 小時'+(s.trip.gathers?'・採集 '+s.trip.gathers+' 次':'');
  delete s.trip;
 }else if(kind==='study'){
  if(!canStudy(s,i))return;
  const stat=i?'charm':'skill';
  s[stat]++;xp=16;
  message=(i?'待客':'調藥')+'能力提升至 '+s[stat]+' 級';
 }else if(kind==='rest'){
  s.today.rested=s.hour;message='提早休息';
 }else return;
 s.xp+=xp;
 if(xp)message+='　經驗 +'+xp;
 if(old!==level(s))message+='　升到 Lv.'+level(s)+'！';
 if(kind==='gather')s.trip.receipt=message;
 advance(s,kind==='sell'?1:hours,random);
 return message;
}
function deliver(s){
 const i=order(s);
 if(s.closing||s.filled||s.stock[i]<=heldForRush(s,i)||s.turn>=yearDays)return;
 befriend(s,client(s),6);
 s.stock[i]--;s.orders++;s.filled=true;
 s.today.orders++;s.today.earned+=reward(s);
 s.cash+=reward(s);s.earned+=reward(s);
 return '已交付'+recipes[i][0]+'，收到 '+reward(s)+' 幣';
}
function finish(s,i){
 if(s.turn!==yearDays||s.ending!==null||!choices(s).includes(i))return;
 s.ending=i;
 const [title,,face,line,after]=endings[i];
 const details=shipDetails(s);
 const ship='[圖:ship]';
 event(s,face,title,(i===5&&!details.some(t=>t.startsWith(ship))?ship:'')+line);
 for(const detail of details)event(s,9,title,detail);
 if(s.sailing===3)event(s,9,title,fleetLetter);
 const route=endingIds.indexOf(i);
 if(i===8&&signatureOf(s))event(s,10,title,'[笑]還記得這個記號嗎？「'+signatureOf(s)+'」。從那年秋天起，我再也沒換過標籤。');
 if(route>=0&&echo(s,route))event(s,faces[actors[route]],title,echo(s,route));
 event(s,face,title,after);
}
