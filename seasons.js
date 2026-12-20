// The first three routes and the first six ending IDs stay in their original order.
const actors=[3,0,1,5,2,4,6,7];
const faces=[4,5,7,3,10,8,6,11];
const endingIds=[2,3,4,6,7,8,9,10];
const shifts=[
 [[5,7],[0,6],[1,4],[],[],[],[],[],[]],
 [[3,7],[0,2],[1,5],[],[],[6],[4],[],[]],
 [[3,2],[0,6],[1,4],[],[5],[],[],[],[]]
];
replies.push(
 [
 [['替它寫一張取貨單','那就蓋上妳的月亮章。迷路的人比較好認。'],['讓它待在窗邊','我替它留了最曬得到太陽的位置。']],
 [['一起把紙船放進水裡','哎呀，它真的在逆著潮水走！'],['把那行字抄進手帳','那請妳也抄一份給我，我想貼在烤箱旁邊。']],
 [['把杏仁帆分給菲菲','一人一片。從今天起，早餐不用再一個人吃了。'],['留一小口給小壯','好呀。牠等這片杏仁等了一整年呢。']]
 ],
 [
 [['那今天也吃飽再走','好。這次我洗碗，妳別搶。'],['我去拿鞋','慢慢來，我還想坐一下。']],
 [['陪你去問桌租','他說，用每週一封旅行故事抵租就好。'],['幫你挑張信紙','海藍色的那張吧，家裡人認得。']],
 [['在信封上寫下霧汐鎮','記得再寫一句，屋裡永遠有湯。'],['讓指針自己選路','好。妳看，它又轉回來了。']]
 ],
 [
 [['分她半鍋，再加點橘子皮','先說好，這鍋算平手。再給我一個杯子。'],['請小壯試喝','牠把魚乾丟進去了！這場比賽要重來！']],
 [['一起補完那一頁','這裡畫一個小小的火苗，再把它劃掉。'],['把焦糖包起來','好吧，失敗的那幾鍋，倒是可以拿去賣糖。']],
 [['在兩個名字中間畫朵花','再添一彎月亮。這樣誰都看得出來是我們。'],['明年再比一次','行啊，明年我們比誰先洗完鍋子。']]
 ],
 [
 [['在洞旁寫下今天的日期','好。等星星回來，我們再寫一次。'],['幫他扶著星圖','謝謝，手舉酸了就換我。']],
 [['今晚再一起試一次','妳拿燈，我負責計時。這回不吵醒貓了。'],['借他小壯的鈴鐺','牠說可以嗎？……牠在瞪我耶。']],
 [['畫下燈塔旁的你','原來從妳的窗戶，可以看見我啊。'],['替那顆星取名字','那就叫「在這裡」。每次點名，聽起來都像它在回答。']]
 ],
 [
 [['我幫你看著浮標','好，妳盯左邊，我閉著眼睛聽右邊。'],['遞給他剪刀','這麼利，難怪妳的藥草剪得整整齊齊。']],
 [['一起把斷繩收乾淨','嗯。今天提早收工。喏，這一小簇藻送妳。'],['坐下來看魚游走','牠甩尾巴的樣子，還真有力氣。']],
 [['那我就坐到你釣到為止','成交。魚要是不上鉤，我就請妳吃麵。'],['今天也讓魚放假吧','好。隔壁有家麵店，我請客。']]
 ]
);
endings.push(
 ['兩人份的早晨','還清並完成菲菲支線',8,'[驚]信裡夾著一張長長的早餐單。最底下有一行歪歪扭扭的小字，「明早開始，請算我一份。」','[笑]菲菲把烤箱挪到兩家店中間。每天清晨，麵包從那扇小窗遞過來，藥草茶從這頭遞過去。'],
 ['有地址的旅人','還清並完成洛恩支線',7,'[笑]小滿號送來一塊門牌。洛恩把它釘在藥房隔壁，門口擺著一雙剛曬乾的鞋。','每次出航，他都寄回一封信。寄件欄寫著旅途上的小島，收件欄永遠是我們那張靠窗的桌子。'],
 ['月與紫羅蘭','還清並完成米菈支線',10,'[驚]那張燒焦的配方上多了一行小字。「兩位藥師，請替我留一瓶。」落款是米菈的師父。','[笑]每個月第一天，我們把兩口鍋搬到街上。小壯第一次當裁判，兩邊都蓋了滿分的爪印。'],
 ['會走路的星圖','還清並完成諾亞支線',6,'[驚]信紙迎著燈光展開，密密的針孔在天花板上拼出一整座霧汐鎮。窗邊亮著一顆很小的星。','諾亞每晚都來替它添一筆。畫到春天，屋頂上已經有一條沿著回家腳步長出來的銀河。'],
 ['等魚下班','還清並完成阿湛支線',11,'信裡有一小片藍色的鱗。阿湛把它繫在浮標上，從此魚線一沉，岸邊就亮起一點藍光。','[笑]木箱換成了雙人長椅。我們偶爾釣魚，偶爾替海龜剪斷繩子。更多時候，只是一起坐到太陽落下。']
);

// Each festival takes place on day two. Reading the scene uses no action.
const fairs=[
 {m:4,title:'花祭',k:0,view:'woods',token:'壓花書籤',lines:[
 [1,'[笑]小心腳下，第一朵花開在石縫裡。今年花祭的第一束，就留給它自己吧。'],
 [4,'[想]可是花環少了一朵，會有個小缺口呀。'],
 [5,'[驚]我有一朵烤歪的麵包花！咦，花瓣怎麼少了一片？'],
 [3,'[羞]我只是確認它熟了。還有兩片需要確認。'],
 [7,'拿我的草帽來墊著吧。貓要是再偷吃，就把帽子扣上。'],
 [2,'[笑]我帶了外島的花籽，剛好可以從缺口撒出去。'],
 [6,'[想]風往東吹。照這條線走，明年就會開到燈塔。'],
 [0,'那我在塔下留一塊地，等它們來。'],
 [9,'[笑]先替大家倒一杯晴橙露吧。今天就讓太陽多留一刻。']]},
 {m:7,night:true,title:'夏夜燈會',k:5,view:'harbor light2',token:'紙燈流蘇',lines:[
 [0,'[想]今晚先試放一盞。繫好線了嗎？'],
 [7,'[笑]繫好了。要是飛太高，我坐在這一頭，包準拉得住。'],
 [3,'[氣]那我也坐上去。純粹是為了安全。'],
 [5,'[驚]我把大家的願望都藏在燈裡了。等等，這張怎麼寫了三十條魚？'],
 [2,'[羞]別唸出來，說出來就不靈了。'],
 [1,'[笑]好啦，把燈裡的螢火蟲放出來。牠們也想過節。'],
 [4,'燈芯交給我。只要一滴螢火酒，整張紙就會透出光來。'],
 [6,'[驚]看水面！我們只放了一盞，可水裡有兩盞。'],
 [9,'[想]另一盞往海上去了。希望那邊的人也能看見我們的願望。']]},
 {m:10,title:'豐收市集',k:3,view:'harbor',token:'金麥編繩',lines:[
 [5,'[笑]今天不收錢，拿一樣今年收成的東西，換一碗湯！'],
 [1,'南瓜半顆。另一半留著，明年還得播種呢。'],
 [7,'[笑]魚一箱。妳先把鍋換大一點。'],
 [2,'海鹽一袋，這袋走了六個港口才到這裡。'],
 [0,'[氣]十二顆橘子。等一下，那一顆是留給我自己的。'],
 [6,'[羞]我帶了一張潮汐表。呃，這也算收成嗎？'],
 [4,'當然。知道什麼時候退潮，明早才挖得到蛤蜊。'],
 [3,'我今年收成了七根鬍鬚。為了大家好，我決定不下鍋。'],
 [9,'那你負責顧鍋。我去拿潮音蜜，讓沒趕回來的人也能聽到這頓飯。']]},
 {m:12,night:true,title:'霧夜',k:4,view:'beacon light2',token:'銀霧鈴',lines:[
 [6,'[想]今晚霧太濃了。從塔頂，連自己的鞋尖都看不清。'],
 [0,'那就照老規矩，從最遠的那個人開始，往回傳一聲鈴。'],
 [2,'[驚]外堤這裡，聽見了。下一個是魚攤！'],
 [7,'嗯。我站起來了。這樣你們應該看得見吧？'],
 [5,'[笑]看見了！我把烤箱門打開，這段路跟著奶油香走。'],
 [4,'我在橋邊灑了霧行水。慢慢走，石階會亮。'],
 [1,'[想]小壯，該你搖鈴了。你在誰腳邊呀？'],
 [3,'[羞]……在她腳邊。喂，最後一個，妳還不回答嗎？'],
 [9,'[笑]我在。月光藥房到了。大家進來喝杯熱的吧。']]}
];
const festival=s=>s.turn<yearDays&&day(s)===2?fairs.find(f=>f.m===month(s)):undefined;
function openFair(s){
 const f=festival(s);
 if(!f||s.keepsakes.includes(f.m))return;
 s.keepsakes.push(f.m);
 for(const [k,line] of f.lines)event(s,k===9?9:faces[k],f.title,line);
}
const festivalSales=s=>festival(s)?Math.min(3,sellable(s,festival(s).k)):0;

// One offer per month. Accept by the next evening, then allow 48 hours.
function offerRush(s,random=Math.random){
 if(s.turn>=yearDays-2||s.rush||s.offered===month(s))return;
 if(month(s)===1?day(s)<2:random()>.26)return;
 const pool=recipes.flatMap((r,k)=>k!==8&&k!==order(s)&&recipeReady(s,k)?[k]:[]);
 const pick=a=>a[Math.floor(random()*a.length)];
 const k=pick(pool),who=pick(actors.filter(k=>k!==client(s)));
 const qty=month(s)===1?3:3+Math.floor(random()*3);
 const pay=Math.round(recipes[k][3]*qty*1.45);
 s.offered=month(s);
 s.rush={k,who,qty,pay,due:Math.min((yearDays-3)*24+21,(s.turn+1)*24+21),accepted:false};
 event(s,faces[who],'打烊前的大型委託','接單後兩天內，能替我備好'+recipes[k][0]+' × '+qty+' 嗎？我帶了 '+pay+' 幣。想接的話，到左邊的訂單夾看看。');
}
function takeRush(s){
 const r=s.rush;
 if(!r||r.accepted||stamp(s)>r.due||s.turn>=yearDays-2)return;
 r.accepted=true;r.due=stamp(s)+48;
}
function resolveRush(s,cancel=false,expired=false){
 const r=s.rush;
 if(!r)return;
 const {k,who,qty,pay,due}=r;
 let msg;
 if(cancel)msg='已婉拒大型委託，解除預留';
 else if(r.accepted&&(expired||stamp(s)<=due)&&s.stock[k]>=qty){
  s.stock[k]-=qty;s.cash+=pay;s.earned+=pay;s.completed++;
  s.today.orders++;s.today.earned+=pay;
  const gain=befriend(s,who,8);
  msg='大型委託完成！交付'+recipes[k][0]+' × '+qty+'，收到 '+pay+' 幣'+(gain?'・好感 +'+gain:'');
 }else if(expired||stamp(s)>=due)msg=r.accepted?'大型委託到期，已解除預留':'大型委託已截止';
 else return;
 s.history.push([faces[who],'大型委託',msg]);
 s.today.rush=msg;
 s.rush=null;
 return msg;
}

// Weather is a function of the day so reloads, forecasts and old saves agree.
const quarters=['冬','春','夏','秋'];
const seasonOf=s=>quarters[Math.floor(month(s)/3)%4];
const skies={冬:'晴雪霧晴雨雪晴',春:'晴雨晴霧晴雨晴',夏:'晴晴雨晴霧雨晴',秋:'霧晴雨晴晴霧晴'};
const weather=s=>skies[seasonOf(s)][(s.turn+2*(month(s)-1))%7];
const weatherIcon={晴:'☀',雨:'☂',雪:'❄',霧:'≋'};
const skyLabel=s=>seasonOf(s)+'季 '+weatherIcon[weather(s)]+' '+weather(s)+(day(s)===4?'・滿月':'');
const tide=s=>s.turn%2?16:11;
const ebb=s=>s.hour>=tide(s)&&s.hour<tide(s)+3;
const tideLine=s=>'退潮 '+clock(tide(s))+'–'+clock(tide(s)+3);
const wilds=[
 // name, symbol, location, conditions, availability, field note
 ['透明蘑菇','🍄',2,'雨天',s=>weather(s)==='雨','雨聲透過菇傘，聽起來像小壯打呼。'],
 ['月光花','🌕',1,'每月 4 日 17:00 起',s=>day(s)===4&&s.hour>=17,'滿月升起時，花瓣會向著塔燈慢慢轉。'],
 ['白霧果','🫐',8,'霧天',s=>weather(s)==='霧','咬開時，有一小團霧從齒縫逃走。'],
 ['潮汐晶','💎',7,'退潮時穿過鳥居進洞窟',s=>s.trip?.cave&&ebb(s),'石縫裡還留著上一波海水的形狀。'],
 ['風鈴芽','🌱',2,'春季・上午',s=>seasonOf(s)==='春'&&s.hour<13,'一對嫩葉互相碰著，叮的一聲，春天就到了。'],
 ['杏花鹽','🌸',0,'春季・晴天',s=>seasonOf(s)==='春'&&weather(s)==='晴','海風吹來的花瓣，在鹽田裡凝成了粉色。'],
 ['霞光珊瑚','🪸',7,'夏季・退潮的沙灘',s=>seasonOf(s)==='夏'&&ebb(s)&&!s.trip?.cave,'一截被浪沖上岸的珊瑚，藏著半片落日。'],
 ['日輪草','🌻',8,'夏季・晴天',s=>seasonOf(s)==='夏'&&weather(s)==='晴','船員用它來認方向。花心總朝著太陽。'],
 ['楓糖露','🍁',2,'秋季・下午 13:00–17:00',s=>seasonOf(s)==='秋'&&phase(s.hour)===1,'落在舌頭上，會想起烤麵包的香氣。'],
 ['琥珀螺','🐚',7,'秋季・17:00 起的沙灘',s=>seasonOf(s)==='秋'&&s.hour>=17&&!s.trip?.cave,'貼近耳邊，有人小聲念著一封長信。'],
 ['霜晶枝','❄',1,'冬季・雪天',s=>weather(s)==='雪','燈室的第一縷光照過它，雪地就有了彩虹。'],
 ['雪絨梨','🍐',0,'冬季・上午',s=>seasonOf(s)==='冬'&&s.hour<13,'梨皮上細細的白絨毛，是冬天借給它的圍巾。']
];
const foundCount=s=>wilds.filter((_,j)=>s.specimens?.[j]).length;
const availableWilds=(s,p)=>wilds.flatMap(([, ,place,,test],j)=>place===p&&test(s)&&s.specimens?.[j]?.last!==s.turn?[j]:[]);
function collectWilds(s,p){
 const ids=availableWilds(s,p);
 for(const id of ids){
  const entry=(s.specimens??={})[id]??={qty:0,first:s.turn};
  entry.last=s.turn;entry.qty++;
 }
 return ids;
}
function infuse(s,j){
 if(s.trip||s.closing||s.queue.length||s.turn>=yearDays||s.infusion||!wilds[j]||!s.specimens?.[j]?.qty)return false;
 s.specimens[j].qty--;s.infusion=wilds[j][0];return true;
}
const fieldYields=(s,p)=>p===7?(s.trip?.cave?[7]:ebb(s)?[2,5]:[2]):p===8?[3,6,7]:findsAt(p);
const fieldQty=(s,p,k)=>p>=7?1:harvest(s,k);
const fieldNames=(s,p)=>fieldYields(s,p).map(k=>ingredients[k][0]+' × '+fieldQty(s,p,k)).join('、');
const venueTitles={4:'街坊委託',5:'月光實驗',6:'調藥挑戰',7:'石碑航線',8:'小滿號'};
const venueHints={4:'送一瓶藥換材料',5:'觀測月相、辨讀舊信',6:'辨認客人的配方',7:'沙灘與潮汐洞窟',8:'搭船尋訪遺跡'};
const errands=[
 ['碼頭的床單曬了兩天還沒乾，能幫幫洗衣婆婆嗎？',0,4],
 ['替在烤爐邊忙了一早的學徒，送一口涼風。',1,5],
 ['小朋友怕雷聲，想睡一場沒有雷的午覺。',2,7],
 ['奶奶離海很遠，想再聽一回潮聲。',3,6]
];
const posted=s=>[s.turn%4,(s.turn+1)%4];
const quiz=[
 ['孩子怕雷，想好好睡一覺。用哪一組？',['蜜橙、薄荷','晚香花、琥珀蜜','薄荷、鹽晶'],1,'安夢香','睡意藏在晚香花裡，琥珀蜜把香味留到天亮。'],
 ['燈塔的石階被霧吞掉了。該取哪一瓶？',['霧行水','潮音蜜','涼風飲'],0,'霧行水','月光貝照路，鹽晶讓每一級石階都亮了起來。'],
 ['信上的字被浪打濕了。拾光墨還差薄荷、月光貝以外的哪一味？',['琥珀蜜','蜜橙','星砂'],2,'拾光墨','把星砂磨細，紙纖維裡的字就會一點點浮上來。'],
 ['藥瓶裡要有夏夜的螢火。除了蜜橙、琥珀蜜，還要加什麼？',['夜露菇','晚香花','月光貝'],0,'螢火酒','夜露菇在暗處發光。瓶蓋要栓緊，免得夏天跑了。']
];
const freeBottle=(s,k)=>s.stock[k]>reserved(s,k);
const voyage=[
 [5,7,6,'辨讀船長的舊信','諾亞把信紙貼上鏡面。「妳看，墨跡倒過來才是地名。月影海岸！信角還有一個細小的爪印。」'],
 [7,9,4,'照亮海岸石碑','小壯踩上發光的石階。「左邊的字念『往霧海外島』。右邊寫什麼？……貓不得上船？我沒看見。」'],
 [8,12,8,'提燈接回船員','嶼禾把星燈提過頭頂。一艘小艇穿過霧，接回最後兩位守船人。船長把一枚用橘子皮折的小船放進妳掌心。「這次，換我送妳回家。」']
];
function voyageNeed(s){
 const step=voyage[s.sailing||0];if(!step)return '';
 const [p,m,k]=step;
 if(month(s)<m)return m+' 月起開放';
 if(k===8?!s.made[k]:!freeBottle(s,k))return '需要'+recipes[k][0]+(k===8?'（Lv.7）':' × 1，預留訂單不計');
 if(s.trip?.place!==p||s.trip.cave)return '前往'+places[p];
 return fits(s,1)?'':'回程前需留 1 小時';
}
function localTask(s,kind,j){
 const p=s.trip?.place;
 if(p<4||!venueTitles[p]||s.queue.length||s.closing||s.trip.invite||!fits(s,1))return;
 let note;
 if(kind==='errand'&&p===4&&!s.today.errand&&posted(s).includes(j)){
  const [,k,g]=errands[j];if(!freeBottle(s,k))return;
  s.stock[k]--;s.bag[g]+=2;s.today.errand=true;
  note='菲菲在單子上蓋了個麵包章。「下次來，讓我請妳吃剛出爐的！」 收到'+ingredients[g][0]+' × 2，菲菲好感 +'+befriend(s,5,2);
 }else if(kind==='observe'&&p===5&&!s.today.observed){
  s.today.observed=true;s.bag[7]++;
  note='轉動黃銅星盤，星砂從鏡筒裡簌簌落下。星砂 +1，諾亞好感 +'+befriend(s,6,1);
 }else if(kind==='quiz'&&p===6&&!s.today.quiz&&Number.isInteger(j)&&j>=0&&j<3){
  const [,,ans,n,explain]=quiz[s.turn%quiz.length];s.today.quiz=true;
  const ok=ans===j;
  if(ok)s.dew++;
  note=(ok?'「答對了，這份星露送妳！」星露 +1，米菈好感 +'+befriend(s,4,2):'「明天再試一回吧。」')+'　'+n+'・'+explain;
 }else if(kind==='sail'&&!voyageNeed(s)&&voyage[s.sailing||0]){
  const step=s.sailing||0,[,,k,title,line]=voyage[step];
  if(k!==8)s.stock[k]--;
  s.sailing=step+1;s.history.push([9,title,line]);note=line;
 }else return;
 advance(s,1);
 return note;
}
