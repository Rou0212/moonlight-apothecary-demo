// Each site keeps its own small puzzle. Progress lives outside the trip so
// going home or getting swept back to the beach doesn't discard a clue.
const canRoam=s=>!!s?.trip&&!s.trip.invite&&!s.closing&&!s.queue.length&&s.trip.place!==3&&s.turn<yearDays;
const areaFor=s=>s.trip.cave?districts[9]:s.trip.place===7&&ebb(s)?lowBeach:districts[s.trip.place];
const noteBook=(s,a)=>(s.excursions??={})[a.id]??={seen:[]};
const stampCount=s=>Object.values(districts).filter(a=>s.excursions?.[a.id]?.seal).length;
const spotButton=(label,i)=>'<button class="gold" data-walk="pickSpot-'+i+'">'+label+'</button>';
const localStories={
 0:{
  title:'沒有地址的包裹',mark:'⚓',reward:'小船升起一面橘色的帆。船長塞給妳一枚沾著海鹽的船錨章。',
  lead:b=>!b.parcel?'碼頭上有個濕答答的包裹':!b.address?'到噴泉把封蠟上的泥洗掉':'藍白條紋下，聞得到橘子香',
  play(b,i,c,act){
   if(i===0)return b.parcel?'木板上只剩一截斷掉的麻繩。':act('水手把沒有地址的包裹留在了棧橋。封蠟上糊著泥。','撿起包裹',()=>{b.parcel=true;return '信封上寫著「請別拆開」。噴泉有清水。'});
   if(i===1)return !b.parcel?'噴泉裡的水很乾淨，連池底的銀幣都看得一清二楚。':b.address?'封蠟上的圖案是橘子，下面還有藍白條紋。':act('一點水應該就洗得掉泥。','洗淨封蠟',()=>{b.address=true;return '浮現一顆小橘子，旁邊是藍白條紋的棚子！'});
   if(!b.address)return i===2?'攤主說，船上捎來的種子還沒到。':'魚販正忙著收拾漁網。';
   return act(i===2?'籃子裡的蜜橙還帶著葉子。':'這裡只有一排排的魚。','交出包裹',()=>i===2?true:'魚販搖頭，指了指對面那攤水果。');
  }
 },
 1:{
  title:'海霧裡的求救燈',mark:'☼',reward:'霧裡傳來一聲長笛。小船跟著妳的燈號繞過了暗礁。',
  lead:b=>!b.sight?'用望遠鏡找尋海上的小船':!b.code?'去信號旗旁找回覆方式':'回燈塔回覆「短、長、短」',
  play(b,i,c,act){
   if(i===0)return act('鏡筒裡只有一片白霧。','轉向暗礁',()=>{b.sight=true;return '一艘漁船正閃著兩長一短。旗桿下好像有張對照表。'});
   if(i===1){b.code=true;return '兩長一短代表「找不到航道」。回覆「短、長、短」可以引導船往左繞。'}
   if(!b.sight||!b.code)return '信號燈還有油。先確認對方的位置和燈號。';
   if(c===0||c===1)b.light=(b.light||'')+c;
   if(b.light==='010')return true;
   const miss=b.light?.length===3;
   if(miss||c===2)b.light='';
   return (miss?'船停在原地，再試一次。':'拉動燈閘，送出三下信號。')+'<div class="puzzleDial">'+[...(b.light||'').padEnd(3,'2')].map(v=>['●','▬','○'][v]).join('　')+'</div>'+['短','長','重來'].map(spotButton).join('');
  }
 },
 2:{
  title:'迷路的螢火',mark:'❧',reward:'三團光在樹梢聚成一片葉子。那道通往迴音林的樹洞，現在看起來沒那麼黑了。',
  lead:b=>b.flies?.length===3?'把三隻螢火蟲送回老樹':'找水邊、菇圈與蕨葉間的螢火蟲 '+(b.flies?.length||0)+'/3',
  play(b,i,c,act){
   b.flies??=[];
   if(i===3)return b.flies.length===3?act('樹洞裡傳來微弱的回光。','打開雙手',()=>true):'老樹等著三隻離群的小螢火蟲。';
   if(b.flies.includes(i))return '這一隻已經跟在妳身後了。';
   return act(['一點綠光黏在水珠旁。','菇帽底下有一盞比米粒還小的燈。','一片捲起的蕨葉正在發亮。'][i],'讓牠跟著我',()=>{b.flies.push(i);return '小小的光在肩膀後輕輕晃動。'});
  }
 },
 4:{
  title:'最後一爐蛋塔',mark:'♨',reward:'塔皮一層層綻開，奶餡上浮出一彎焦糖色的月亮。',
  lead:b=>!b.recipe?'找一張寫在紙巾上的食譜':!b.dough?'在揉麵桌折出八層塔皮':'送進磚窯，用旺火烤出焦斑',
  play(b,i,c,act){
   if(i===0){b.recipe=true;return '「一層麵皮，每次對折層數加倍。疊到八層就住手，最後旺火快烤。」'}
   if(!b.recipe)return '菲菲說，配方就留在客人的小圓桌上。';
   if(i===1){
    if(b.dough)return '塔皮和奶餡已經裝好，該進爐了。';
    b.layers??=1;
    if(c===0)b.layers*=2;
    if(c===1&&b.layers===8){b.dough=true;return '八層塔皮裝好了！還差最後一道火候。'}
    const miss=b.layers>8||c===1;
    if(miss)b.layers=1;
    return (miss?'塔皮裂開了，再擀一遍。':'每次對折，層數都會加倍。')+'<div class="puzzleDial">塔皮　'+b.layers+' 層</div>'+spotButton('對折',0)+spotButton('切片入模',1);
   }
   if(!b.dough)return '磚窯燒熱了，還沒有塔皮。';
   return c===1?true:(c===0?'小火只把奶餡烘乾了，換個火候吧。':'火焰正順著磚牆往上爬。')+'<div>'+spotButton('小火慢烘',0)+spotButton('旺火快烤',1)+'</div>';
  }
 },
 5:{
  title:'一顆遲到的星',mark:'✧',reward:'鏡片裡一顆新星正緩慢發亮。妳把第一次觀測的日期寫上了星圖。',
  lead:b=>!b.az?'到書桌查星圖':!b.alt?'找月球儀確認仰角':'把望遠鏡對準東方、仰角 45°',
  play(b,i,c){
   if(i===0){b.az=true;return '星圖的邊角畫著日出。旁邊有一行小字「新星出現在正東方」。'}
   if(i===1){b.alt=true;return '把月球儀轉到今天，指針停在地平線和天頂正中間，仰角 45°。'}
   b.dir??=0;b.angle??=0;
   if(c===0)b.dir=(b.dir+1)%4;
   if(c===1)b.angle=(b.angle+1)%3;
   if(c===2&&b.dir===1&&b.angle===1&&b.az&&b.alt)return true;
   return (c===2?'鏡裡還是黑的。別忘了核對星圖和月球儀。':'轉動鏡筒和俯仰輪。')+'<div class="puzzleDial">'+['↑ 北','→ 東','↓ 南','← 西'][b.dir]+'　'+[15,45,75][b.angle]+'°</div>'+['轉向','調仰角','觀測'].map(spotButton).join('');
  }
 },
 6:{
  title:'消失的紫羅蘭香',mark:'⚗',reward:'原本空白的標籤慢慢浮出一串字。「雨後第一朵紫羅蘭，送給找到它的人。」',
  lead:b=>!b.formula?'看看攤開的植物圖鑑':!b.petals?'從乾燥架挑出花材':'在蒸餾器裡調出紫色',
  play(b,i,c,act){
   if(i===0){b.formula=true;return '老配方畫了一朵紫花。註記「只用兩滴不同顏色的花露，別加黃色」。'}
   if(i===1)return act('架子上掛著三束乾花。','取下三瓶花露',()=>{b.petals=true;return '小瓶子裡裝著玫瑰紅、蝶豆藍和金盞黃。'});
   if(!b.formula||!b.petals)return '空瓶子在等花露和配方。';
   const tones=['玫瑰紅','金盞黃','蝶豆藍'];
   if(tones[c])b.mix=(b.mix||'')+c;
   if(['02','20'].includes(b.mix))return true;
   const miss=b.mix?.length===2;
   if(miss)b.mix='';
   return (miss?'顏色不對，洗淨瓶子再來。':b.mix?'第一滴是'+tones[+b.mix]+'，還差一滴。':'滴入兩種花露。')+'<div>'+tones.map(spotButton).join('')+'</div>';
  }
 },
 7:{
  title:'寄給下一次退潮',mark:'≋',reward:'玻璃瓶順著浪花漂遠。一枚小小的貝殼印留在妳的手心。',
  lead:b=>!b.bottle?'找被浪推上岸的漂流瓶':!b.letter?'在石燈旁寫一封回信':'到海邊的小船放流',
  play(b,i,c,act){
   if(i===0)return act('「撿到瓶子的人，妳害怕離開家嗎？」','收好漂流瓶',()=>{b.bottle=true;return '瓶裡還有半張空白的信紙。'});
   if(!b.bottle)return '岸邊有玻璃一閃一閃的。';
   if(i===1){
    if(c===0||c===1)b.letter=['會，所以我帶了家裡的燈。','有一點，可是我想看看海的另一邊。'][c];
    return b.letter?'妳折好回信。「'+b.letter+'」':'要寫些什麼？<div>'+spotButton('帶著家裡的燈',0)+spotButton('想看看遠方',1)+'</div>';
   }
   return b.letter?act('妳讀了一次回信。「'+b.letter+'」','把瓶子放回海裡',()=>true):'空瓶子還在等妳的回信。';
  }
 },
 8:{
  title:'牧羊人的小幫手',mark:'♧',reward:'羊咩咩叫了一聲，鑽進圍欄。主人把一枚羊毛做的小章放進妳的手裡。',
  lead:b=>!b.grass?'到草頂屋拿一把乾草':!b.sheep?'在石頭旁找走失的小羊':'帶著小羊走回羊圈',
  play(b,i,c,act){
   if(i===0)return act('窗下曬著剛割好的牧草。','拿一把乾草',()=>{b.grass=true;return '遠處的石頭後傳來咩咩聲。'});
   if(i===1)return b.sheep?'羊已經跟著妳了。':b.grass?act('羊羔在聞妳的口袋。','伸手餵牠',()=>{b.sheep=true;return '牠跑到妳身邊了！快帶牠回家。'}):'小羊往後退了兩步。牠好像肚子餓了。';
   return b.sheep?act('羊圈的門虛掩著。','讓小羊進去',()=>true):'欄杆上掛著失物啟事。小羊最喜歡吃屋邊曬的草。';
  }
 },
 9:{
  title:'船長的寶箱',mark:'♢',reward:'箱底躺著一塊玻璃。透過它望向海面，每一個浪尖都是星星。',
  lead:b=>!b.log?'翻找擱淺的船骸':b.chord==='201'?'回到寶箱，轉動鎖芯':'依序喚醒琥珀、冰藍、紫晶 '+(b.chord?.length||0)+'/3',
  play(b,i,c,act){
   if(i===0){b.log=true;return '航海日誌寫著「依序敲醒夕陽的琥珀、海水的冰藍、夜幕的紫晶。三束光會替你開鎖。」'}
   if(!b.log)return '船長的日誌好像留在了船骸裡。';
   if(i===4)return b.chord==='201'?act('三道光同時照在鎖孔上。','轉動鎖芯',()=>true):'鎖孔暗著。三塊水晶必須照著順序發亮。';
   if(b.chord==='201')return '光正指向船長的寶箱。';
   return act('晶體裡傳來微弱的震動。','敲響水晶',()=>{
    const next=(b.chord||'')+(i-1);
    if(!'201'.startsWith(next)){b.chord='';return '回音消失了。從琥珀重新開始。'}
    b.chord=next;return '水晶亮了起來。'+next.length+' / 3';
   });
  }
 }
};
function discover(s,a,j,c){
 if(!canRoam(s)||areaFor(s)!==a||s.mist?.inside)return;
 const pos=s.trip.steps?.[a.id],site=a.spots[j];
 if(!pos||!site||Math.hypot(pos[0]-site[0],pos[1]-site[1])>66)return;
 const b=noteBook(s,a),q=localStories[a.id];
 if(b.seal)return '<p>'+q.reward+'</p><small>已收藏「'+q.title+'」</small>';
 function act(text,label,run){return c===0?run():text+'<div>'+spotButton(label,0)+'</div>'}
 const result=q.play(b,j,c,act);
 if(result===true){
  b.seal=true;s.xp+=20;s.dew+=2;
  const complete=stampCount(s)===9;
  if(complete)s.kelp+=3;
  return '<div class="sealArt">'+q.mark+'</div><b>'+q.title+'</b><p>'+q.reward+'</p><small>收集到新印章！ 星露 +2　經驗 +20'+(complete?'<br>九枚集齊！ 潮眠藻 +3':'')+'</small>';
 }
 return '<div class="spotStory">'+result+'</div><small>'+q.lead(b)+'</small>';
}
