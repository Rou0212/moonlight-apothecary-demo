// Coordinates are in the painted maps' own space. Capsules form the walkable
// ground. The keyboard, tap routes and spawn positions share one collision map.
// Approach point, sign position, then the center of the illustrated landmark.
const townStops=[
 [310,700,246,547,333,641],[823,222,811,125,847,133],[244,222,172,114,163,167],
 [465,510,425,326,460,411],[202,492,172,336,180,407],[540,189,505,119,505,85],
 [717,491,773,319,752,407],[97,848,164,751,205,837],[429,755,800,688,800,789]
];
const townGround=[
 [36,466,510,400,536,320,514,280,488,210,488,118,510,41,460,55,392,30,323,110,286,182,285,242,320],
 [31,275,485,295,434,312,395,324,357,265,325,260,298,295,258,278,225,240,216,198,207],
 [28,258,225,285,186,328,189,377,218,457,233,468,287],
 [33,326,354,335,288,318,230,345,180,358,112],
 [28,382,218,438,244,512,226,544,196,530,163],
 [49,588,182,635,206,688,158,728,190,759,214,830,218,892,234],
 [34,541,210,606,231,646,286,723,280,751,224],
 [28,470,513,550,518,620,491,615,443,646,416,613,353,578,329,622,298,657,285],
 [38,617,446,662,484,742,495,835,470,822,404,846,329,830,266,764,258,735,304,685,327,607,321],
 [38,618,493,680,550,748,516,706,461],
 [26,592,378,626,331,686,309],
 [38,168,532,90,580,40,651,81,679,158,630,180,576,258,543,347,546,404,545,488,551,555,574,637,571],
 [20,396,536,388,585,392,636,408,696,378,733,411,754,447,749],
 [23,335,541,294,592,293,657,325,684,277,707,208,685,173,658],
 [27,271,685,289,676,395,670,464,681,434,709,365,725,275,706,217,687,159,720,94,774,48,825,82,865,176,914],
 [20,507,542,528,606,500,659,466,681],
 [25,132,755,196,743],[38,97,776,47,771],[29,448,740,475,704]
];
const forestGround=[
 [24,55,277,118,300,162,330,231,319,305,359,360,336,409,269,419,224,366,193],
 [28,204,322,268,265,239,235],[21,413,225,468,183],
 [29,418,264,481,287,541,327,621,306,693,329,753,311,788,301],
 [24,651,314,661,272,649,246],
 [23,822,299,870,261,872,225,907,170,876,136,829,130],
 [29,873,259,929,246,981,270,1022,314,1096,302,1171,325],
 [35,1017,313,1069,264,1098,222],
 [26,699,326,714,375,760,408,810,423,850,481,907,437,959,417,982,374,1021,346,1024,311],
 [25,951,414,1030,458,1108,420,1158,415],
 [25,853,480,843,537,896,604,876,657,928,667,998,708,1049,691,1112,723,1174,717],
 [24,993,709,1078,654,1107,617],
 [25,998,708,985,747,1021,783,1001,816,924,841,830,819,735,848,688,896,747,963,822,967,900,983,1034,1020],
 [29,796,924,852,930,926,994,1002,1022,1065,1009],
 [28,733,969,647,1012,510,991,437,1036,331,1094,207,1073,134,1123,114,1090,223,1035,305,1002,420,972,520,999],
 [27,222,1080,262,1043],[26,425,1028,405,1084],
 [26,737,851,679,805,640,748,712,720,780,718,878,653],
 [24,647,749,611,715,653,679,618,651],
 [29,646,744,548,718,471,741,399,697,366,642,396,602,421,549,354,509,357,467,286,425,300,355],
 [25,466,738,427,780,381,764,333,791,283,848,235,852,194,845,151,849,112,804,52,800],
 [24,366,646,307,648,263,682,195,687,142,662,79,696],
 [24,284,425,221,453,166,480,127,461,85,482],
 [29,387,583,477,559,531,563],[25,843,536,757,556,692,546],
 [25,277,428,247,384,191,413],[27,553,719,541,666,487,675],
 [25,826,671,787,628],[25,356,513,313,526],
 [24,643,292,581,279],[26,935,415,864,432]
];
const walkGrid=6,groundCache=[];
function groundFor(forest){
 const id=Number(forest);
 if(groundCache[id])return groundCache[id];
 const size=forest?1254:960,n=size/walkGrid,open=new Uint8Array(n*n);
 const at=(x,y)=>Math.round(y/walkGrid)*n+Math.round(x/walkGrid);
 const point=i=>[i%n*walkGrid,Math.floor(i/n)*walkGrid];
 for(const [r,...line] of forest?forestGround:townGround){
  for(let j=2;j<line.length;j+=2){
   const x=line[j-2],y=line[j-1],dx=line[j]-x,dy=line[j+1]-y;
   const steps=Math.ceil(Math.hypot(dx,dy)/3);
   for(let h=0;h<=steps;h++){
    const cx=x+dx*h/steps,cy=y+dy*h/steps;
    for(let a=Math.ceil((cx-r)/6)*6;a<=cx+r;a+=6)for(let b=Math.ceil((cy-r)/6)*6;b<=cy+r;b+=6){
     if(a>=6&&a<size-6&&b>=6&&b<size-6&&(a-cx)**2+(b-cy)**2<=r*r)open[at(a,b)]=1;
    }
   }
  }
 }
 const ids=[];open.forEach((ok,i)=>{if(ok)ids.push(i)});
 function nearest(x,y){
  let best=Infinity,match;
  for(const i of ids){
   const d=(x-i%n*6)**2+(y-Math.floor(i/n)*6)**2;
   if(d<best){best=d;match=i}
  }
  return match;
 }
 // Four cardinal and four diagonal neighbours. Prefer straight paths
 // through open areas, and stop at the closest safe spot on the shore.
 function route(from,to){
  const first=nearest(...from),end=nearest(...to);
  const seen=new Int32Array(open.length).fill(-1),queue=[first];
  seen[first]=first;
  for(let head=0;head<queue.length&&seen[end]<0;head++){
   const i=queue[head];
   for(const step of [1,-1,n,-n,n+1,n-1,1-n,-1-n]){
    const next=i+step;
    if(open[next]&&seen[next]<0){seen[next]=i;queue.push(next)}
   }
  }
  if(seen[end]<0)return [];
  const out=[];
  for(let i=end;i!==first;i=seen[i])out.push(point(i));
  return out.reverse();
 }
 return groundCache[id]={size,point,nearest,route,can:(x,y)=>!!open[at(x,y)]};
}

const mistEntrances={0:[948,1000],1:[994,315],2:[283,424],7:[204,1093],8:[1125,710]};
const mistSites=[
 // x, y, name, discovery, choice of two rewards
 [232,310,'逆流瀑布','水珠往天上跑。第一枚音符藏在石縫，摸起來涼涼的。','低音','dew','chime'],
 [1091,634,'藍晶洞','敲一敲透藍的石壁。最尖的回音，正好接上第二拍。','高音','kelp','dew'],
 [388,1060,'擱淺的帆船','船底掛著半隻銅鈴。浪一推，第三拍落在高低音之間。','中音','chime','kelp'],
 [655,273,'藤花小屋','門上刻著三道音痕。依照水滴、藍晶、銅鈴的順序敲門。'],
 [628,665,'千燈樹','樹皮下夾了一張舊畫。上面有三條路，最後都通往北方。'],
 [1070,264,'折光石門','紫水晶照出另一頭的風景。穿過去，就能到西邊的小橋。'],
 [145,664,'風鈴橋','橋下有一圈紫光，映著東北方的石門。'],
 [352,516,'石縫裡的信','「如果你也撿到了這封信，替我在樹上掛盞燈吧。」',null,'chime','coin'],
 [900,811,'走失的小燈','燈芯還熱著。一點光，正好夠替迷路的船帶路。',null,'dew','coin'],
 [701,395,'發光的腳印','一串小腳印停在樹根。泥土底下埋著一只銅盒。',null,'kelp','coin']
];
const mistGifts={dew:'星露 ×2',kelp:'潮眠藻 ×1',coin:'星幣 ×55',chime:'經驗 +18'};
const mistCount=m=>m.notes.filter(Boolean).length;
const mistLead=m=>!m.notes[0]?'西北方傳來倒流的水聲':!m.notes[1]?'東邊的石壁傳來清亮回音':!m.notes[2]?'西南的沙灘上有艘舊船':!m.open?'回北方的藤花小屋敲門':'藤花小屋的燈亮了';
function enterMist(s){
 const t=s?.trip;
 if(!t||t.invite||!mistEntrances[t.place]||s.queue.length||s.closing||s.turn>=yearDays)return false;
 let m=s.mist;
 if(m?.day!==s.turn){
  if(!fits(s,1)||s.trailDay===s.turn)return false;
  m=s.mist??={notes:[false,false,false],seen:[],open:false};
  m.day=s.turn;m.picks=[];m.position=t.cave?[1080,654]:mistEntrances[t.place].slice();
  m.wisp=[7,8,9][(s.turn+month(s))%3];
  advance(s,1);
 }
 m.inside=true;
 return true;
}
function mistPick(s,i,option){
 const m=s.mist,site=mistSites[i];
 if(!m?.inside||!site||m.day!==s.turn||!s.trip||Math.hypot(m.position[0]-site[0],m.position[1]-site[1])>68)return;
 if(i===5||i===6){
  if(option!=='cross')return;
  m.position=i===5?[188,684]:[1020,312];
  return '紫光一閃，你穿過了霧。';
 }
 if(i===4){
  if(option!=='guide')return;
  // Only mark destinations, without removing the fog in between.
  m.guide=true;return '三處迴音已標在地圖上。';
 }
 if(i===3){
  if(m.open||mistCount(m)!==3||option!=='021')return;
  m.open=true;
  s.kelp+=2;
  return '喀噠！壁爐自己亮了。媽媽的手記寫著「小女巫，妳終於找到回家的路了。」獲得潮眠藻 ×2。往後每天首採多一份星露。';
 }
 if((i>2&&i!==m.wisp)||m.picks.includes(i)||m.picks.length>=2||![0,1].includes(option))return;
 const gift=site[5+option],first=i<3&&!m.notes[i];
 if(i<3)m.notes[i]=true;
 m.picks.push(i);
 if(gift==='coin'){s.cash+=55;s.earned+=55;s.today.earned+=55}
 if(gift==='kelp')s.kelp++;
 if(gift==='dew')s.dew+=2;
 if(gift==='chime')s.xp+=18;
 return (first?'記下第'+(i+1)+'拍・'+site[4]+'。':'')+'帶回'+mistGifts[gift]+'。'+(m.picks.length===2?'今天的提燈熄了，明天再尋寶。':mistLead(m)+'。');
}
