// Center lines are measured on 480px art proofs. One unit is two world pixels.
function district(id,art,start,spots,links,peopleAt,paths){
 const scale=([x,y,...data])=>[x*2,y*2,...data];
 return {id,art,name:id===9?'潮汐洞窟':places[id],start:scale(start),spots:spots.map(scale),
  links:links.map(scale),peopleAt:peopleAt.map(scale),ground:paths.map(line=>line.map(n=>n*2))};
}
const districts={
 0:district(0,'harbor',[240,332],
  [[285,408,'濕包裹'],[240,222,'噴泉'],[144,119,'蜜橙攤'],[353,252,'鮮魚攤']],
  [[320,153,'market'],[135,256,'gather']],[[160,193],[292,271]],
  [[26,239,410,239,260],[18,173,411,305,411],
   [27,125,251,306,251,326,211,335,152,260,133,153,136,147,191,128,249],
   [14,118,117,281,117],[16,318,155,405,152,447,101],
   [17,317,265,442,265],[20,164,221,229,236,300,217],
   [13,60,200,125,210],[13,50,264,173,267]]),
 1:district(1,'beacon',[238,411],
  [[61,125,'望遠鏡'],[420,151,'信號旗'],[234,180,'燈閘']],
  [[375,334,'gather']],[[151,241],[344,228]],
  [[19,231,453,233,401,244,368,208,334,128,316,89,286,95,267,141,236,169,201,225,183,275,195,320,212,351,194,379,182,382,162,427,142],
   [13,55,120,104,157,129,162,132,187,174,203],
   [18,322,210,349,243,329,288,337,321,306,336,302,352,241,370],
   [11,337,319,363,344,393,339],[15,329,191,367,180]]),
 2:district(2,'woods',[234,402],
  [[77,262,'溪石'],[376,213,'菇圈'],[253,343,'蕨葉'],[200,161,'老樹']],
  [[257,119,'deepWoods'],[380,303,'gather']],[[112,223],[303,248]],
  [[14,228,462,237,387,214,365,119,339,105,312,123,289,101,257,118,229,171,207,202,166,256,160,257,108],
   [12,14,179,92,174,141,148,209,169],[12,19,271,100,260],
   [16,91,179,118,214,112,243],[15,253,160,323,167,345,144,387,126,437,142,459,176,446,198,367,215,351,240,344,281,369,318,301,346,266,362,235,382],
   [12,320,159,341,195,370,220],[14,243,164,278,210,311,256,243,283,208,289,120,262],
   [13,309,255,352,226],[14,209,282,239,311,260,338,299,344],
   [13,359,294,414,305,442,343,418,370,359,390,291,354]]),
 4:district(4,'bakery',[237,393],
  [[125,357,'小圓桌'],[235,311,'揉麵桌'],[85,181,'磚窯']],
  [[237,197,'venue']],[[345,349]],
  [[24,234,426,235,333],[36,161,364,341,367],
   [16,79,190,355,191,382,182],[25,109,201,106,286,153,316,338,322,359,264,360,208],
   [18,353,327,428,346,400,392,327,392],[20,57,391,151,391],
   [15,118,310,115,361,163,367],[18,352,253,385,218,413,205]]),
 5:district(5,'observatory',[240,412],
  [[334,219,'星圖桌'],[365,360,'月球儀'],[239,190,'望遠鏡']],
  [[128,242,'venue']],[[172,309]],
  [[32,240,449,240,207],[49,162,257,316,254],
   [28,238,385,313,377,326,321,333,256,400,260],
   [19,117,343,160,379,245,387],[18,163,380,189,324,140,282,77,270,62,250],
   [15,92,191,120,204,144,168,170,212,232,190,300,204,319,177,333,226],
   [14,351,262,405,269,384,291],[15,330,357,370,373]]),
 6:district(6,'violet',[240,404],
  [[110,337,'植物圖鑑'],[389,233,'乾燥架'],[80,201,'蒸餾器']],
  [[235,205,'venue']],[[329,314]],
  [[31,236,446,239,334],[44,136,343,342,342],
   [29,70,231,174,211,356,215,401,239],
   [35,95,227,141,321,174,365,309,370,367,303,365,237],
   [19,83,202,61,265,132,276],[29,165,221,178,309,300,329,303,236],
   [20,279,258,393,267]]),
 7:district(7,'flood',[238,391],
  [[176,277,'漂流瓶'],[105,263,'石燈'],[347,332,'小船']],
  [[245,265,'tide'],[156,371,'gather'],[297,387,'venue']],[],
  [[28,234,430,236,291],[27,105,369,162,380,305,382,376,361],
   [13,103,258,174,272,262,267,328,252],[16,151,278,209,301,282,287,344,309],
   [16,136,311,224,323,316,361,349,333],[22,184,368,220,324,277,345]]),
 8:district(8,'island',[168,401],
  [[200,206,'草頂屋'],[400,84,'立石'],[105,300,'羊圈']],
  [[166,358,'venue'],[306,229,'gather']],[],
  [[13,166,445,167,309,176,283,155,231,85,209,105,178,96,150,142,101,183,87],
   [12,150,234,179,207,254,201,290,176,342,164,407,182,413,197,370,216,310,229,216,276,169,307,101,301],
   [12,100,302,75,291,73,255],[11,256,201,294,178,273,122,298,104,339,87,399,85,432,66],
   [12,213,273,302,250,308,226],[10,95,158,129,159,141,194],[11,119,92,83,98,120,123]]),
 9:district(9,'cavern',[239,394],
  [[108,377,'船骸'],[92,201,'冰藍晶'],[392,192,'紫晶'],[280,126,'琥珀晶'],[389,334,'寶箱']],
  [[235,438,'cave'],[145,252,'gather']],[],
  [[21,232,437,240,375,206,358,192,322],
   [13,191,326,146,260,89,231,76,209,100,195,157,194,118,151,74,91],
   [12,86,222,159,196,128,157,176,141,236,153,292,125,267,95,224,140],
   [14,144,260,176,216,259,179,247,155,304,130,347,111,329,92],
   [13,263,180,328,191,389,199,414,182,374,232,447,263,393,315,302,346,244,371],
   [12,190,314,263,305,326,339,375,377,433,362,385,338,423,306],
   [13,276,305,331,269,348,234,383,214],[13,108,376,175,389,217,359,143,259]])
};
const lowBeach={...districts[7],art:'shore',links:[[480,158,'cave'],...districts[7].links.slice(1)],
 ground:[...districts[7].ground,[52,478,521,480,150],[46,289,229,465,205,586,239]]};

const areaCaption=(s,a)=>clock(s.hour)+'　集章 '+stampCount(s)+'/9 ›';
function districtPage(s,a){
 const book=noteBook(s,a),q=localStories[a.id],outside=[0,1,2,7,8].includes(a.id);
 const loot=s.trip.receipt;
 return `<section class="roam districtWalk site-${a.art} light${outside?phase(s.hour):0}" aria-label="${a.name}" style="--land:url('assets/roam-${a.art}.webp')">
 <div class="walkCamera"><div class="walkLand">
 <div class="walkPins"></div><div class="walkGoal" hidden></div>
 <div class="heroFeet"><i></i><span class="company"></span></div></div></div>
 <div class="walkBar">
 <button class="walkTitle districtTitle" data-walk="stamps" aria-label="集章冊"><span class="compassRose">${book.seal?q.mark:'✧'}</span><span><b>${a.name}</b>
 <small>${areaCaption(s,a)}</small></span></button>
 <div class="walkTools"><button data-walk="zoom">全圖</button><button data-walk="actions">行動</button><button class="gold" data-walk="depart">回程</button></div></div>
 ${loot?'<div class="siteLoot" role="status">'+chipify(loot)+'</div>':''}
 <div class="walkStick" aria-hidden="true"><i></i></div>
 <div class="walkHint" role="status"></div><div class="walkPop" hidden></div></section>`;
}
function siteAction(s,a,key){
 const late=!fits(s,1),first=s.mist?.day!==s.turn;
 switch(key){
  case 'gather':return ['採集','採集 · 1h',late,fieldNames(s,s.trip.place)];
  case 'venue':return [venueTitles[a.id],venueTitles[a.id],false,venueHints[a.id]];
  case 'market':return ['材料攤',s.hour>=17?'材料攤已收攤':'逛材料攤',s.hour>=17,'營業至 17:00'];
  case 'deepWoods':return ['迴音林',first?'進入迴音林 · 1h':'重返迴音林',first&&(late||s.trailDay===s.turn),'穿過老樹的樹洞'];
  case 'tide':return ['鳥居',s.hour<tide(s)?'等退潮 · '+(tide(s)-s.hour)+'h':'明日再來',s.hour>=tide(s)||!fits(s,tide(s)-s.hour),tideLine(s),'waitTide'];
  case 'cave':return a.id===9?['出口','回沙灘',false,tideLine(s)]:['洞窟','進入潮汐洞窟',false,tideLine(s)];
 }
}
function districtPins(s,a,pin){
 const b=noteBook(s,a);
 a.spots.forEach(([x,y,label],spot)=>{
  const known=b.seen.includes(spot);
  pin(x,y,'<span>'+(b.seal?'✓':'✦')+'</span><small>'+label+'</small>',known?label:'微光',{spot},'spark'+(known?' found':'')+(b.seal?' sealed':''));
 });
 for(const [x,y,key] of a.links){
  const [short]=siteAction(s,a,key);
  pin(x,y,short,short,{link:key},'localLink');
 }
 for(const [idx,k] of present(s,s.trip.place).entries()){
  const [x,y]=a.peopleAt[idx],name=people[k].name;
  pin(x,y,(k===7?'<span class="sprite fisherSprite"></span>':sprite(k))+'<small>'+(sideStory(s,a.id,k)?'✦ ':'')+name+'</small>',name,{k},'passer');
 }
 const friend=app.querySelector('.company');
 if(a.id===2&&!b.seal)friend.innerHTML='<i></i>'.repeat(b.flies?.length||0);
 if(a.id===8&&b.sheep&&!b.seal)friend.innerHTML='<span class="lamb" aria-label="小羊"></span>';
}
function uncoverSpots(s,a,pins,x,y){
 const b=noteBook(s,a);
 for(const p of pins)if(p.spot!=null&&!b.seen.includes(p.spot)&&Math.hypot(p.a-x,p.b-y)<170){
  b.seen.push(p.spot);p.el.classList.add('found');p.el.setAttribute('aria-label',p.label);
 }
}
function districtHint(s,a,p,option){
 if(!p){
  const b=noteBook(s,a),q=localStories[a.id];
  return '<small>'+(b.seal?'✓ '+q.title+'　已集章':'✦ '+q.lead(b))+'</small>';
 }
 if(p.k!=null)return btn('找'+p.label+'聊天','talk '+p.k,'gold');
 if(p.spot!=null){
  const b=noteBook(s,a),q=localStories[a.id];
  return (b.seal?'':'<small>'+q.lead(b)+'</small>')+option('✦　調查'+p.label,'use','gold');
 }
 const [,label,off,note,cmd]=siteAction(s,a,p.link);
 return '<small>'+note+'</small>'+btn(label,cmd||p.link,'gold',off);
}
function districtActions(s,a){
 const i=s.trip.place,star=storiesAt(s,i),guests=star.filter(k=>!present(s,i).includes(k));
 const actions=a.links.map(([,,key])=>{
  const [,label,off,,cmd]=siteAction(s,a,key);
  return btn(label,cmd||key,'gold',off);
 }).join('');
 const need=s.trip.recipe,tracking=need==null?'':recipes[need][0]+'・'+(missing(s,need).length?shortageText(s,need):'已備齊');
 const rare=fieldSpecials(s,i);
 return '<h2>'+a.name+'</h2><small>'+dateLine(s)+'・'+weather(s)+'　剩 '+freeHours(s)+'h</small>'+
  '<p>'+(tracking||fieldNames(s,i)||venueHints[i]||'')+(rare?'<br>✦ '+rare:'')+(i===7?'<br>'+tideLine(s):'')+'</p>'+
  '<div>'+actions+'</div><div>'+guests.map(k=>btn('✦ 找'+people[k].name,'guest '+k,'gold',!fits(s,1))).join('')+
  btn('近景互動','panorama')+'<button data-walk="stamps">集章冊</button></div>';
}
function districtDeparture(s,a){
 return '<h2>離開'+a.name+'</h2><p>回程 '+travel[s.trip.place]+' 小時，探索進度會保留。</p><div>'+
  btn('回街上','streetBack','gold')+btn('回藥房','return','gold')+'</div>';
}
function stampBook(s,a){
 const q=localStories[a.id],b=noteBook(s,a);
 return '<h2>霧汐集章冊　'+stampCount(s)+'/9</h2><div class="stampGrid">'+Object.values(districts).map(d=>{
  const got=s.excursions?.[d.id]?.seal;
  return '<div class="'+(got?'ink':'')+(d.id===a.id?' here':'')+'"><b>'+(got?localStories[d.id].mark:'·')+'</b>'+d.name+'</div>';
 }).join('')+'</div><b>'+q.title+'</b><p>'+(b.seal?q.reward:q.lead(b))+'</p><small>走近金色微光調查。每處完成一次可得星露 ×2 和經驗 +20，集滿九章再得潮眠藻 ×3。</small>';
}
