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
const walkGrid=6,groundCache=[];
function groundFor(){
 const id=0;
 if(groundCache[id])return groundCache[id];
 const size=960,n=size/walkGrid,open=new Uint8Array(n*n);
 const at=(x,y)=>Math.round(y/walkGrid)*n+Math.round(x/walkGrid);
 const point=i=>[i%n*walkGrid,Math.floor(i/n)*walkGrid];
 for(const [r,...line] of townGround){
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
