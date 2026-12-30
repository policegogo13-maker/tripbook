/* 여행가계부 지구본: 나라 경계(world.js)를 지구본 모양(정사영)으로 그립니다.
   끌어서 돌리기, 두 손가락·휠로 확대, 누르면 나라·도시·핀 선택, flyTo 로 검색한 곳으로 이동 */
(function(){
const W=window.WORLD;
/* 주요 도시 (앱 도시 목록 CITIES 에 없는 곳을 더함): [한글, 나라, 위도, 경도] */
const MORE=[['베이징','CN',39.90,116.40],['상하이','CN',31.23,121.47],['광저우','CN',23.13,113.26],['선전','CN',22.54,114.06],['청두','CN',30.57,104.07],['시안','CN',34.34,108.94],['칭다오','CN',36.07,120.38],['하얼빈','CN',45.80,126.53],['쿤밍','CN',25.04,102.71],['장자제','CN',29.12,110.48],
['울란바토르','MN',47.89,106.91],['평양','KP',39.02,125.75],['마닐라','PH',14.60,120.98],['자카르타','ID',-6.21,106.85],['쿠알라룸푸르','MY',3.14,101.69],['코타키나발루','MY',5.98,116.07],['프놈펜','KH',11.56,104.92],['씨엠립','KH',13.36,103.86],['비엔티안','LA',17.97,102.63],['루앙프라방','LA',19.89,102.13],['양곤','MM',16.87,96.20],['치앙마이','TH',18.79,98.98],['하노이','VN',21.03,105.85],['호치민','VN',10.82,106.63],['나트랑','VN',12.24,109.19],['푸꾸옥','VN',10.29,103.98],
['뉴델리','IN',28.61,77.21],['뭄바이','IN',19.08,72.88],['카트만두','NP',27.72,85.32],['콜롬보','LK',6.93,79.86],['말레','MV',4.18,73.51],['두바이','AE',25.20,55.27],['아부다비','AE',24.45,54.38],['도하','QA',25.29,51.53],['리야드','SA',24.71,46.68],['이스탄불','TR',41.01,28.98],['카파도키아','TR',38.64,34.83],['텔아비브','IL',32.09,34.78],['카이로','EG',30.04,31.24],['마라케시','MA',31.63,-7.99],['카사블랑카','MA',33.57,-7.59],['나이로비','KE',-1.29,36.82],['케이프타운','ZA',-33.92,18.42],['요하네스버그','ZA',-26.20,28.05],
['런던','GB',51.51,-0.13],['에든버러','GB',55.95,-3.19],['더블린','IE',53.35,-6.26],['파리','FR',48.86,2.35],['니스','FR',43.70,7.27],['리옹','FR',45.76,4.84],['암스테르담','NL',52.37,4.90],['브뤼셀','BE',50.85,4.35],['베를린','DE',52.52,13.40],['뮌헨','DE',48.14,11.58],['프랑크푸르트','DE',50.11,8.68],['취리히','CH',47.38,8.54],['인터라켄','CH',46.69,7.86],['빈','AT',48.21,16.37],['잘츠부르크','AT',47.81,13.04],['프라하','CZ',50.08,14.44],['부다페스트','HU',47.50,19.04],['바르샤바','PL',52.23,21.01],['크라쿠프','PL',50.06,19.94],
['로마','IT',41.90,12.50],['밀라노','IT',45.46,9.19],['베네치아','IT',45.44,12.32],['피렌체','IT',43.77,11.26],['나폴리','IT',40.85,14.27],['마드리드','ES',40.42,-3.70],['바르셀로나','ES',41.39,2.17],['세비야','ES',37.39,-5.98],['그라나다','ES',37.18,-3.60],['리스본','PT',38.72,-9.14],['포르투','PT',41.15,-8.61],['아테네','GR',37.98,23.73],['산토리니','GR',36.39,25.46],['두브로브니크','HR',42.65,18.09],['자그레브','HR',45.81,15.98],['코펜하겐','DK',55.68,12.57],['스톡홀름','SE',59.33,18.07],['오슬로','NO',59.91,10.75],['헬싱키','FI',60.17,24.94],['레이캬비크','IS',64.15,-21.94],['모스크바','RU',55.76,37.62],['블라디보스토크','RU',43.12,131.89],
['뉴욕','US',40.71,-74.01],['로스앤젤레스','US',34.05,-118.24],['샌프란시스코','US',37.77,-122.42],['라스베이거스','US',36.17,-115.14],['시애틀','US',47.61,-122.33],['시카고','US',41.88,-87.63],['워싱턴 D.C.','US',38.91,-77.04],['보스턴','US',42.36,-71.06],['마이애미','US',25.76,-80.19],['올랜도','US',28.54,-81.38],['호놀룰루','US',21.31,-157.86],['앵커리지','US',61.22,-149.90],['밴쿠버','CA',49.28,-123.12],['토론토','CA',43.65,-79.38],['몬트리올','CA',45.50,-73.57],['밴프','CA',51.18,-115.57],['멕시코시티','MX',19.43,-99.13],['칸쿤','MX',21.16,-86.85],['하바나','CU',23.11,-82.37],
['리마','PE',-12.05,-77.04],['쿠스코','PE',-13.53,-71.97],['부에노스아이레스','AR',-34.60,-58.38],['산티아고','CL',-33.45,-70.67],['리우데자네이루','BR',-22.91,-43.17],['상파울루','BR',-23.55,-46.63],['보고타','CO',4.71,-74.07],['우유니','BO',-20.46,-66.83],
['시드니','AU',-33.87,151.21],['멜버른','AU',-37.81,144.96],['브리즈번','AU',-27.47,153.03],['골드코스트','AU',-28.02,153.40],['케언스','AU',-16.92,145.77],['퍼스','AU',-31.95,115.86],['오클랜드','NZ',-36.85,174.76],['퀸스타운','NZ',-45.03,168.66],['크라이스트처치','NZ',-43.53,172.64],['난디','FJ',-17.80,177.42],['괌','GU',13.44,144.79],['사이판','MP',15.18,145.75]];
let CITIES=null;
function cities(){if(CITIES)return CITIES;const base=(window.CITIES||[]).map(c=>({id:c.id,ko:c.ko,en:c.en||'',cc:c.cc,lat:c.lat,lon:c.lon,app:1}));
 const has=new Set(base.map(c=>c.ko.replace(/\(.*\)|\s/g,'')));
 for(const [ko,cc,lat,lon] of MORE){if(!has.has(ko.replace(/\s/g,'')))base.push({id:'w_'+ko,ko,en:'',cc,lat,lon})}
 return CITIES=base}
/* 나라 경계: 평면 지도 좌표 → 위도·경도 */
let RINGS=null,CENT=null;
function rings(){if(RINGS)return RINGS;RINGS={};CENT={};
 for(const [cc,d] of Object.entries(W.p)){if(cc==='AQ')continue;const rs=[];let cur=null;
  for(const m of d.matchAll(/([MLZ])([^MLZ]*)/g)){if(m[1]==='Z'){if(cur&&cur.length>2)rs.push(cur);cur=null;continue}const [x,y]=m[2].split(',').map(Number);const p=[x/W.k-180,W.top-y/W.k];if(m[1]==='M'){if(cur&&cur.length>2)rs.push(cur);cur=[p]}else cur&&cur.push(p)}
  if(cur&&cur.length>2)rs.push(cur);RINGS[cc]=rs;
  let big=rs[0],ba=0;for(const r of rs){let a=0;for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length];a+=p[0]*q[1]-q[0]*p[1]}a=Math.abs(a);if(a>ba){ba=a;big=r}}
  let sx=0,sy=0,sz=0;for(const [lo,la] of big){const L=lo*Math.PI/180,P=la*Math.PI/180;sx+=Math.cos(P)*Math.cos(L);sy+=Math.cos(P)*Math.sin(L);sz+=Math.sin(P)}
  CENT[cc]=[Math.atan2(sy,sx)*180/Math.PI,Math.atan2(sz,Math.hypot(sx,sy))*180/Math.PI]}
 CENT.US=[-98,39];CENT.RU=[90,60];CENT.FR=[2.5,46.5];CENT.NO=[9,61];CENT.CA=[-100,57];CENT.NZ=[172,-41];CENT.ID=[115,-2];CENT.JP=[137.5,36.5];CENT.FJ=[178,-17.8];CENT.KI=[173,1.5];
 return RINGS}
const rad=Math.PI/180;
function create(cv,o){rings();const ctx=cv.getContext('2d');
 const S={lam:o.lon??127,phi:o.lat??30,z:o.zoom||1,fill:o.fill||{},pins:o.pins||[],sel:o.sel||null,selCity:o.selCity||null,cities:o.cities!==false,visited:o.visitedCities||new Set()};
 let Wd=0,Hd=0,R=0,cx=0,cy=0,paths={},raf=0,dpr=1,anim=null;
 /* light-dark() 같은 CSS 값을 실제 색으로 바꿔 읽기 */
 const probe=document.createElement('i');probe.style.display='none';cv.parentNode.appendChild(probe);
 const css=n=>{if(!getComputedStyle(cv).getPropertyValue(n).trim())return '';probe.style.color='';probe.style.color=`var(${n})`;return getComputedStyle(probe).color};
 function size(){const r=cv.getBoundingClientRect();dpr=Math.min(2.5,window.devicePixelRatio||1);Wd=r.width;Hd=r.height;cv.width=Math.round(Wd*dpr);cv.height=Math.round(Hd*dpr);base()}
 function base(){R=Math.min(Wd,Hd)/2*0.9*S.z;cx=Wd/2;cy=Hd/2}
 function pr(lon,lat){const l=(lon-S.lam)*rad,p=lat*rad,p0=S.phi*rad;const cosc=Math.sin(p0)*Math.sin(p)+Math.cos(p0)*Math.cos(p)*Math.cos(l);
  const x=Math.cos(p)*Math.sin(l),y=Math.cos(p0)*Math.sin(p)-Math.sin(p0)*Math.cos(p)*Math.cos(l);return [cx+R*x,cy-R*y,cosc]}
 function inv(px,py){const x=(px-cx)/R,y=-(py-cy)/R;const r=Math.hypot(x,y);if(r>1)return null;const c=Math.asin(r),p0=S.phi*rad;
  const lat=r?Math.asin(Math.cos(c)*Math.sin(p0)+y*Math.sin(c)*Math.cos(p0)/r):p0;const lon=S.lam*rad+Math.atan2(x*Math.sin(c),r*Math.cos(p0)*Math.cos(c)-y*Math.sin(p0)*Math.sin(c));return [((lon/rad+540)%360)-180,lat/rad]}
 function draw(){raf=0;base();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,Wd,Hd);
  const sea=css('--gsea')||'#dce8f7',land=css('--gland')||'#e9e4da',edge=css('--gedge')||'#ffffff',acc=css('--accent')||'#3f63b8',acc2=css('--accent2')||'#e0803a',ink=css('--ink')||'#222';
  // 바다·빛
  const g=ctx.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R);g.addColorStop(0,css('--gsea1')||'#f2f7fd');g.addColorStop(1,sea);
  ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();
  // 경위선
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.clip();ctx.strokeStyle='rgba(120,140,170,.16)';ctx.lineWidth=.7;
  for(let lo=-180;lo<180;lo+=30){ctx.beginPath();let pen=false;for(let la=-85;la<=85;la+=5){const [x,y,c]=pr(lo,la);if(c>0){pen?ctx.lineTo(x,y):ctx.moveTo(x,y);pen=true}else pen=false}ctx.stroke()}
  for(let la=-60;la<=60;la+=30){ctx.beginPath();let pen=false;for(let lo=-180;lo<=180;lo+=5){const [x,y,c]=pr(lo,la);if(c>0){pen?ctx.lineTo(x,y):ctx.moveTo(x,y);pen=true}else pen=false}ctx.stroke()}
  // 나라
  paths={};ctx.lineJoin='round';
  for(const [cc,rs] of Object.entries(RINGS)){const P=new Path2D();let any=false;
   for(const r of rs){let vis=0;const pts=r.map(([lo,la])=>{const q=pr(lo,la);if(q[2]>0)vis++;return q});if(!vis)continue;any=true;
    pts.forEach((q,i)=>{let [x,y,c]=q;if(c<=0){const dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy)||1;x=cx+dx/d*R;y=cy+dy/d*R}i?P.lineTo(x,y):P.moveTo(x,y)});P.closePath()}
   if(!any)continue;paths[cc]=P;const f=S.fill[cc];ctx.fillStyle=f==='vis'?acc:f==='plan'?acc2:land;ctx.fill(P);
   ctx.strokeStyle=edge;ctx.lineWidth=cc===S.sel?2.4:.6;if(cc===S.sel){ctx.strokeStyle=ink}ctx.stroke(P)}
  ctx.restore();
  // 테두리·그림자
  ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.strokeStyle='rgba(60,80,120,.25)';ctx.lineWidth=1.2;ctx.stroke();
  const sh=ctx.createRadialGradient(cx+R*.3,cy+R*.35,R*.5,cx,cy,R*1.02);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(20,30,60,.16)');ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.fillStyle=sh;ctx.fill();
  // 도시
  S.hit=[];const fs=Math.max(10,Math.min(13,9+S.z*1.2));ctx.font=`700 ${fs}px "Noto Sans KR",sans-serif`;ctx.textBaseline='middle';
  if(S.cities){const showLab=S.z>=1.6;const used=[];
   for(const c of cities()){const [x,y,cs]=pr(c.lon,c.lat);if(cs<0.15)continue;const v=S.visited.has(c.ko)||S.visited.has(c.id),sel=S.selCity&&S.selCity.ko===c.ko;
    if(!v&&!sel&&!c.app&&S.z<1.3)continue;
    ctx.beginPath();ctx.arc(x,y,sel?5:v?3.6:2.6,0,Math.PI*2);ctx.fillStyle=sel||v?ink:'rgba(60,70,90,.55)';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.2;ctx.stroke();S.hit.push({t:'city',c,x,y,r:12});
    if(showLab||sel||v){const w=ctx.measureText(c.ko).width;const box=[x+6,y-fs/2-2,w+8,fs+4];if(sel||!used.some(b=>box[0]<b[0]+b[2]&&box[0]+box[2]>b[0]&&box[1]<b[1]+b[3]&&box[1]+box[3]>b[1])){used.push(box);
     ctx.fillStyle='rgba(255,255,255,.82)';ctx.beginPath();ctx.roundRect?ctx.roundRect(...box,6):ctx.rect(...box);ctx.fill();ctx.fillStyle=sel?acc:'#2b2f3a';ctx.fillText(c.ko,x+10,y)}}}}
  // 핀
  for(const p of S.pins){const [x,y,c]=pr(p.lon,p.lat);if(c<0.05)continue;ctx.save();ctx.translate(x,y);ctx.fillStyle=p.color==='plan'?acc2:css('--red')||'#d7372f';ctx.strokeStyle='#fff';ctx.lineWidth=1.6;
   ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-3,-7,-9,-10,-9,-16);ctx.arc(0,-16,9,Math.PI,0);ctx.bezierCurveTo(9,-10,3,-7,0,0);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(0,-16,3.2,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();
   if(p.n>1){ctx.fillStyle=ink;ctx.font='800 11px sans-serif';ctx.textAlign='center';ctx.fillText(p.n,0,-31);ctx.textAlign='left'}ctx.restore();S.hit.unshift({t:'pin',p,x,y:y-14,r:16})}
 }
 const req=()=>{if(!raf)raf=requestAnimationFrame(draw)};
 /* 조작 */
 const P=new Map();let g0=null,moved=0,vel=[0,0],last=0;
 const pt=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,pt(e));anim=null;moved=0;vel=[0,0];last=performance.now();
  g0={lam:S.lam,phi:S.phi,z:S.z,pts:[...P.values()].map(a=>a.slice())}});
 cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const prev=P.get(e.pointerId);P.set(e.pointerId,pt(e));const ps=[...P.values()];
  if(ps.length>=2&&g0.pts.length>=2){const d0=Math.hypot(g0.pts[0][0]-g0.pts[1][0],g0.pts[0][1]-g0.pts[1][1]),d1=Math.hypot(ps[0][0]-ps[1][0],ps[0][1]-ps[1][1]);S.z=Math.max(.8,Math.min(8,g0.z*d1/(d0||1)));moved=99;req();return}
  const [x,y]=ps[0];const dx=x-prev[0],dy=y-prev[1];moved+=Math.abs(dx)+Math.abs(dy);const k=90/R;S.lam-=dx*k/Math.max(.2,Math.cos(S.phi*rad))*Math.min(1,Math.cos(S.phi*rad)+.3);S.phi=Math.max(-80,Math.min(80,S.phi+dy*k));
  const now=performance.now();vel=[dx/(now-last||16),dy/(now-last||16)];last=now;req()});
 const up=e=>{if(!P.has(e.pointerId))return;const p=P.get(e.pointerId);P.delete(e.pointerId);if(P.size)return;
  if(moved<8&&o.onTap){const [x,y]=p;const h=(S.hit||[]).find(h=>Math.hypot(h.x-x,h.y-y)<h.r);if(h)o.onTap(h.t==='pin'?{pin:h.p}:{city:h.c});else{let cc=null;for(const [k,P2] of Object.entries(paths))if(ctx.isPointInPath(P2,x*dpr,y*dpr)){cc=k;break}
   /* isPointInPath 는 변환을 따르므로 다시 확인 */
   if(!cc){ctx.save();ctx.setTransform(dpr,0,0,dpr,0,0);for(const [k,P2] of Object.entries(paths))if(ctx.isPointInPath(P2,x*dpr,y*dpr)){cc=k;break}ctx.restore()}
   o.onTap(cc?{cc}:{})}}
  else if(moved>=8&&Math.hypot(...vel)>.25&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let [vx,vy]=vel;const step=()=>{vx*=.92;vy*=.92;const k=90/R*16;S.lam-=vx*k;S.phi=Math.max(-80,Math.min(80,S.phi+vy*k));draw();if(Math.hypot(vx,vy)>.02&&!P.size&&!anim)raf=requestAnimationFrame(step);else raf=0};raf=requestAnimationFrame(step)}
  o.onView&&o.onView(view())};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();S.z=Math.max(.8,Math.min(8,S.z*Math.exp(-e.deltaY*.0015)));req();o.onView&&o.onView(view())},{passive:false});
 const view=()=>({lon:S.lam,lat:S.phi,zoom:S.z});
 function flyTo(lon,lat,zoom){const a={lam:S.lam,phi:S.phi,z:S.z},b={lam:lon,phi:Math.max(-70,Math.min(70,lat)),z:zoom||S.z};let dl=((b.lam-a.lam+540)%360)-180;const t0=performance.now(),T=matchMedia('(prefers-reduced-motion: reduce)').matches?1:800;anim=1;
  const step=now=>{const t=Math.min(1,(now-t0)/T),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;S.lam=a.lam+dl*e;S.phi=a.phi+(b.phi-a.phi)*e;S.z=a.z+(b.z-a.z)*e;draw();if(t<1&&anim)requestAnimationFrame(step);else{anim=null;o.onView&&o.onView(view())}};requestAnimationFrame(step)}
 const ro=new ResizeObserver(()=>{size();draw()});ro.observe(cv);size();draw();
 return{set(p){Object.assign(S,p);req()},flyTo,zoom(f){S.z=Math.max(.8,Math.min(8,S.z*f));req();o.onView&&o.onView(view())},view,redraw:req,destroy(){ro.disconnect();probe.remove()}}}
/* 장소 찾기: 앱 도시 + 주요 도시 + 나라 */
function search(q){q=String(q||'').trim().toLowerCase().replace(/\s/g,'');if(!q)return[];const out=[];
 for(const c of cities())if(c.ko.replace(/\s/g,'').toLowerCase().includes(q)||(c.en&&c.en.toLowerCase().replace(/\s/g,'').includes(q)))out.push({type:'city',c});
 for(const r of (window.TB?TB.searchPlaces(q):[]))if(r.type==='country'&&!out.some(o=>o.cc===r.cc))out.push(r);
 return out.slice(0,10)}
const centroid=cc=>{rings();return CENT[cc]||null};
window.GLOBE={create,search,cities,centroid};
})();
