/* 여행가계부: 나라·통화·환율·세계 지도·여행지 정보·일정 가져오기
   index.html 앞에서 불러옵니다. world.js(지도·나라 목록), places.js(나라 정보·도시) 다음에 둡니다. */
(function(){
const NAME_FIX={TW:'대만',CZ:'체코',AE:'아랍에미리트',RU:'러시아',MP:'사이판(북마리아나 제도)',TR:'튀르키예',MK:'북마케도니아',CD:'콩고민주공화국',GB:'영국',US:'미국',KR:'한국',KP:'북한',LA:'라오스',VN:'베트남',VA:'바티칸',MD:'몰도바',SY:'시리아',BO:'볼리비아',VE:'베네수엘라',IR:'이란',TZ:'탄자니아'};
for(const k in NAME_FIX)if(window.CTRY[k])window.CTRY[k][0]=NAME_FIX[k];
const ALIAS={MP:'사이판',GU:'괌',US:'하와이 미국 뉴욕 엘에이 LA',TW:'타이완',TR:'터키 이스탄불',CZ:'체코 프라하',GB:'영국 잉글랜드 런던 UK',NL:'홀랜드',AE:'두바이 UAE',CH:'스위스',JP:'일본',CN:'중국',VN:'다낭 하노이 호치민 나트랑',TH:'태국 방콕',PH:'필리핀 세부 보라카이',ID:'인도네시아 발리',MY:'말레이시아 코타키나발루',KR:'대한민국 국내 제주',DE:'독일',FR:'프랑스 파리'};
const ctryName=c=>(window.CTRY[c]||[c])[0];
const flag=c=>/^[A-Z]{2}$/.test(c)?String.fromCodePoint(...[...c].map(x=>127397+x.charCodeAt(0))):'';

/* ---------- 통화 ---------- */
const CURS=[['KRW','원'],['USD','미국 달러'],['JPY','엔'],['EUR','유로'],['CNY','위안'],['TWD','대만 달러'],['HKD','홍콩 달러'],['MOP','마카오 파타카'],['THB','바트'],['VND','동'],['PHP','필리핀 페소'],['SGD','싱가포르 달러'],['MYR','링깃'],['IDR','루피아'],['KHR','리엘'],['LAK','킵'],['MNT','투그릭'],['INR','인도 루피'],['NPR','네팔 루피'],['MVR','루피야'],['AED','디르함'],['TRY','튀르키예 리라'],['EGP','이집트 파운드'],['GBP','파운드'],['CHF','스위스 프랑'],['CZK','코루나'],['HUF','포린트'],['PLN','즈워티'],['DKK','덴마크 크로네'],['NOK','노르웨이 크로네'],['SEK','스웨덴 크로나'],['ISK','아이슬란드 크로나'],['CAD','캐나다 달러'],['MXN','멕시코 페소'],['AUD','호주 달러'],['NZD','뉴질랜드 달러']];
const CURN=Object.fromEntries(CURS);
const curName=c=>CURN[c]||c;
function curOptions(sel,extra){const codes=[...new Set([...(extra||[]),...CURS.map(x=>x[0])])].filter(Boolean);return codes.map(c=>`<option value="${c}"${c===sel?' selected':''}>${c} · ${curName(c)}</option>`).join('')}
const ZD=new Set(['KRW','JPY','VND','IDR','KHR','LAK','MNT','HUF','ISK','TWD','CLP','PYG','UGX']);
const rnd=(n,code)=>ZD.has(code||'KRW')?Math.round(n):Math.round(n*100)/100;
function fmtMoney(n,code){n=+n||0;code=code||'KRW';if(code==='KRW')return Math.round(n).toLocaleString('ko-KR')+'원';const z=ZD.has(code);
 try{return new Intl.NumberFormat('ko-KR',{style:'currency',currency:code,currencyDisplay:'narrowSymbol',minimumFractionDigits:z?0:2,maximumFractionDigits:z?0:2}).format(n)}catch(e){return n.toLocaleString('ko-KR',{maximumFractionDigits:z?0:2})+' '+code}}
const rateTxt=(r,base)=>(+r||0).toLocaleString('ko-KR',{maximumFractionDigits:4})+(base==='KRW'?'원':' '+base);

/* ---------- 환율 (open.er-api.com, 키 없음) ---------- */
const FXK='tripbook.fx.';
function fxCached(from){try{return JSON.parse(localStorage.getItem(FXK+from)||'null')}catch(e){return null}}
async function fxFetch(from,force){const c=fxCached(from);if(!force&&c&&Date.now()-c.t<6*36e5)return c;
 if(!navigator.onLine&&c)return c;
 const r=await fetch('https://open.er-api.com/v6/latest/'+encodeURIComponent(from));if(!r.ok)throw new Error('fx '+r.status);const j=await r.json();
 if(j.result!=='success'||!j.rates)throw new Error('fx');const o={t:Date.now(),upd:j.time_last_update_unix?new Date(j.time_last_update_unix*1000).toISOString().slice(0,10):'',rates:j.rates};
 try{localStorage.setItem(FXK+from,JSON.stringify(o))}catch(e){}return o}
/* 1 from = ? to */
async function fxRate(from,to,force){if(from===to)return{rate:1,upd:''};const o=await fxFetch(from,force);const v=o.rates[to];if(!v)throw new Error('no rate');return{rate:v,upd:o.upd,t:o.t}}
const fxRound=v=>v>=100?Math.round(v*100)/100:v>=1?Math.round(v*1e4)/1e4:+v.toPrecision(5);

/* ---------- 시간대 ---------- */
const TZ={KR:'Asia/Seoul',JP:'Asia/Tokyo',CN:'Asia/Shanghai',TW:'Asia/Taipei',HK:'Asia/Hong_Kong',MO:'Asia/Macau',TH:'Asia/Bangkok',VN:'Asia/Ho_Chi_Minh',PH:'Asia/Manila',SG:'Asia/Singapore',MY:'Asia/Kuala_Lumpur',ID:'Asia/Makassar',KH:'Asia/Phnom_Penh',LA:'Asia/Vientiane',MN:'Asia/Ulaanbaatar',IN:'Asia/Kolkata',NP:'Asia/Kathmandu',MV:'Indian/Maldives',AE:'Asia/Dubai',TR:'Europe/Istanbul',EG:'Africa/Cairo',FR:'Europe/Paris',GB:'Europe/London',IT:'Europe/Rome',ES:'Europe/Madrid',PT:'Europe/Lisbon',DE:'Europe/Berlin',CH:'Europe/Zurich',AT:'Europe/Vienna',CZ:'Europe/Prague',HU:'Europe/Budapest',NL:'Europe/Amsterdam',BE:'Europe/Brussels',GR:'Europe/Athens',HR:'Europe/Zagreb',FI:'Europe/Helsinki',NO:'Europe/Oslo',DK:'Europe/Copenhagen',SE:'Europe/Stockholm',IS:'Atlantic/Reykjavik',US:'America/New_York',CA:'America/Toronto',MX:'America/Mexico_City',AU:'Australia/Sydney',NZ:'Pacific/Auckland',GU:'Pacific/Guam',MP:'Pacific/Saipan',PL:'Europe/Warsaw'};
function tzOffset(tz,d){try{const p=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'}).formatToParts(d||new Date());const g=k=>+p.find(x=>x.type===k).value;
 const u=Date.UTC(g('year'),g('month')-1,g('day'),g('hour'),g('minute'),g('second'));return Math.round((u-Math.floor((d||new Date()).getTime()/1000)*1000)/6e4)}catch(e){return null}}
function tzInfo(tz){const off=tzOffset(tz),ko=tzOffset('Asia/Seoul');if(off==null)return null;const diff=(off-ko)/60;
 const now=new Intl.DateTimeFormat('ko-KR',{timeZone:tz,month:'long',day:'numeric',weekday:'short',hour:'numeric',minute:'2-digit'}).format(new Date());
 return{now,diff:diff===0?'한국과 같아요':`한국보다 ${Math.abs(diff)}시간 ${diff<0?'느려요':'빨라요'}`}}

/* ---------- 도시 ---------- */
const CITY=window.CITIES||[];const CBY=Object.fromEntries(CITY.map(c=>[c.id,c]));
function findCity(txt){const s=String(txt||'').replace(/\s/g,'');if(!s)return null;return CITY.find(c=>s.includes(c.ko.replace(/\(.*\)/,'').replace(/\s/g,'')))||CITY.find(c=>c.ko.replace(/\s/g,'').includes(s))||null}
function tripCity(t){return CBY[t.city]||(t.cc?.length?null:findCity(t.dest))||findCity(t.dest)}
function searchPlaces(q){q=String(q||'').trim().toLowerCase();if(!q)return[];const out=[];
 for(const c of CITY){if(c.ko.toLowerCase().includes(q)||c.en.toLowerCase().includes(q))out.push({type:'city',c})}
 for(const [cc,[n]] of Object.entries(window.CTRY)){if(n.toLowerCase().includes(q)||cc.toLowerCase()===q||(ALIAS[cc]||'').toLowerCase().includes(q))out.push({type:'country',cc})}
 return out.slice(0,12)}

/* ---------- 지도 그리기 ---------- */
const W=window.WORLD;
const proj=(lat,lon)=>[(lon+180)*W.k,(W.top-lat)*W.k];
const unproj=(x,y)=>[+(W.top-y/W.k).toFixed(4),+((x/W.k)-180).toFixed(4)];
function mapSVG(o){/* o:{fill:{cc:color}, pins:[{lat,lon,id,label,color,n}], vb, id} */
 const f=o.fill||{};const pins=o.pins||[];
 return `<svg class="wmap" id="${o.id||''}" viewBox="${o.vb||`0 0 ${W.w} ${W.h}`}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${o.label||'세계 지도'}"><rect x="-2000" y="-2000" width="5000" height="5000" class="sea"/>`+
 Object.entries(W.p).map(([cc,d])=>`<path d="${d}" data-cc="${cc}" class="land${f[cc]?' on':''}"${f[cc]?` style="fill:${f[cc]}"`:''}><title>${ctryName(cc)}</title></path>`).join('')+
 `<g class="pins">${pins.map(p=>{const [x,y]=proj(p.lat,p.lon);return `<g class="pin" data-pin="${p.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="9" class="hit"/><path d="M0 0C-1.6-3.6-5-5.6-5-9.4A5 5 0 0 1 5-9.4C5-5.6 1.6-3.6 0 0Z" style="fill:${p.color}"/><circle cy="-9.4" r="1.9" fill="#fff"/>${p.n>1?`<text y="-13" text-anchor="middle" class="pn">${p.n}</text>`:''}</g>`}).join('')}</g></svg>`}
/* 지도 이동·확대: 드래그, 두 손가락, 버튼 */
function mapPan(svg,onTap,onView){const vb=()=>svg.viewBox.baseVal;const P=new Map();let g=null,moved=false;
 const ar=()=>(svg.clientHeight/svg.clientWidth)||W.h/W.w;
 const clampVB=(x,y,w,h)=>{const cx=x+w/2;w=Math.max(12,Math.min(W.w*1.2,w));h=w*ar();x=cx-w/2;x=Math.max(-w*.4,Math.min(W.w-w*.6,x));y=Math.max(-h*.4,Math.min(W.h-h*.6,y));svg.setAttribute('viewBox',`${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);onView&&onView()};
 const toSVG=(cx,cy)=>{const r=svg.getBoundingClientRect(),v=vb();const s=Math.max(v.width/r.width,v.height/r.height);const ox=(r.width-v.width/s)/2,oy=(r.height-v.height/s)/2;return[v.x+(cx-r.left-ox)*s,v.y+(cy-r.top-oy)*s]};
 svg.addEventListener('pointerdown',e=>{P.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;const v=vb();
  if(P.size===1)g={m:'pan',x:e.clientX,y:e.clientY,v:{x:v.x,y:v.y,w:v.width,h:v.height}};
  else if(P.size===2){const [a,b]=[...P.values()];g={m:'pz',d:Math.hypot(a.x-b.x,a.y-b.y),c:toSVG((a.x+b.x)/2,(a.y+b.y)/2),v:{x:v.x,y:v.y,w:v.width,h:v.height}}}
  try{svg.setPointerCapture(e.pointerId)}catch(x){}});
 svg.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p||!g)return;p.x=e.clientX;p.y=e.clientY;const r=svg.getBoundingClientRect();
  if(g.m==='pan'){const dx=e.clientX-g.x,dy=e.clientY-g.y;if(Math.hypot(dx,dy)>6)moved=true;if(!moved)return;const s=Math.max(g.v.w/r.width,g.v.h/r.height);clampVB(g.v.x-dx*s,g.v.y-dy*s,g.v.w,g.v.h)}
  else if(g.m==='pz'&&P.size>=2){moved=true;const [a,b]=[...P.values()];const k=g.d/Math.max(1,Math.hypot(a.x-b.x,a.y-b.y));const w=g.v.w*k,h=g.v.h*k;clampVB(g.c[0]-(g.c[0]-g.v.x)*k,g.c[1]-(g.c[1]-g.v.y)*k,w,h)}});
 const up=e=>{const was=P.has(e.pointerId);P.delete(e.pointerId);if(was&&!moved&&g&&g.m==='pan'&&!P.size&&onTap){const [x,y]=toSVG(e.clientX,e.clientY);onTap({x,y,target:document.elementFromPoint(e.clientX,e.clientY)})}if(!P.size)g=null};
 svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',e=>{P.delete(e.pointerId);if(!P.size)g=null});
 svg.addEventListener('wheel',e=>{e.preventDefault();const v=vb(),k=e.deltaY>0?1.2:1/1.2,[cx,cy]=toSVG(e.clientX,e.clientY);clampVB(cx-(cx-v.x)*k,cy-(cy-v.y)*k,v.width*k,v.height*k)},{passive:false});
 return{zoom(k){const v=vb(),cx=v.x+v.width/2,cy=v.y+v.height/2;clampVB(cx-v.width*k/2,cy-v.height*k/2,v.width*k,v.height*k)},set(x,y,w,h){const r=ar();const cx=x+w/2,cy=y+h/2;if(h>w*r)w=h/r;h=w*r;clampVB(cx-w/2,cy-h/2,w,h)}}}
function fitBox(svg,ccs,pts){let x1=1e9,y1=1e9,x2=-1e9,y2=-1e9;
 for(const cc of ccs||[]){const el=svg.querySelector(`path[data-cc="${cc}"]`);if(!el)continue;try{const b=el.getBBox();/* 해외 영토가 섞인 나라(프랑스·미국 등)는 첫 덩어리만 */const big=b.width>W.w*.4;if(big)continue;x1=Math.min(x1,b.x);y1=Math.min(y1,b.y);x2=Math.max(x2,b.x+b.width);y2=Math.max(y2,b.y+b.height)}catch(e){}}
 for(const p of pts||[]){const [x,y]=proj(p.lat,p.lon);x1=Math.min(x1,x-4);y1=Math.min(y1,y-6);x2=Math.max(x2,x+4);y2=Math.max(y2,y+4)}
 if(x1>x2)return null;const pad=Math.max(8,(x2-x1)*.25,(y2-y1)*.25);return[x1-pad,y1-pad,x2-x1+pad*2,y2-y1+pad*2]}
const REGION={'전체':[0,0,W.w,W.h],'아시아':[640,60,330,200],'유럽':[440,30,190,120],'아메리카':[20,20,380,330],'오세아니아':[760,190,240,150]};

/* ---------- 일정 가져오기: 표·글 읽기 ---------- */
const HK={date:/^(날짜|일자|일시|날|day|date|일차)$/i,time:/^(시간|시각|time|출발|시작)$/i,title:/^(일정|할\s?일|내용|활동|제목|title|activity|plan|스케줄|schedule|일정명|what)$/i,place:/^(장소|위치|place|location|where|목적지|지역|주소)$/i,note:/^(메모|비고|참고|note|notes|memo|설명|비용|팁|예약)$/i};
const pad2=n=>String(n).padStart(2,'0');
function parseDate(v,trip,last){if(v==null||v==='')return null;
 if(v instanceof Date&&!isNaN(v)){if(v.getFullYear()<1902)return null;return v.getFullYear()+'-'+pad2(v.getMonth()+1)+'-'+pad2(v.getDate())}
 if(typeof v==='number'){if(v>20000&&v<80000){const d=new Date(Math.round((v-25569)*864e5));return d.getUTCFullYear()+'-'+pad2(d.getUTCMonth()+1)+'-'+pad2(d.getUTCDate())}return null}
 const s=String(v).trim();let m;
 const sy=+(trip?.start||'').slice(0,4)||new Date().getFullYear();
 const st0=trip?.start?new Date(trip.start):new Date();const mk=(y,mo,d)=>{if(!(mo>=1&&mo<=12&&d>=1&&d<=31))return null;if(!y){/* 연도가 없으면 여행 시작일과 가장 가까운 해 */y=[sy-1,sy,sy+1].sort((a,b)=>Math.abs(new Date(a,mo-1,d)-st0)-Math.abs(new Date(b,mo-1,d)-st0))[0]}if(y<100)y+=2000;return y+'-'+pad2(mo)+'-'+pad2(d)};
 if((m=s.match(/(\d{4})\s*[-./년]\s*(\d{1,2})\s*[-./월]\s*(\d{1,2})/)))return mk(+m[1],+m[2],+m[3]);
 if((m=s.match(/(\d{1,2})\s*월\s*(\d{1,2})\s*일/)))return mk(0,+m[1],+m[2]);
 if((m=s.match(/(?:^|[^\d:])(\d{1,2})\s*[./]\s*(\d{1,2})(?:\s*[./]\s*(\d{2,4}))?(?![\d:])/))){if(m[3])return m[3].length===4?mk(+m[3],+m[1],+m[2]):mk(2000+ +m[3],+m[1],+m[2]);return mk(0,+m[1],+m[2])}
 if((m=s.match(/(?:day|DAY|Day)\s*0?(\d{1,2})|(\d{1,2})\s*일\s*차|(\d{1,2})\s*일째|^D(\d{1,2})$/))){const n=+(m[1]||m[2]||m[3]||m[4]);if(trip?.start&&n>=1&&n<=60){const [y,mo,d]=trip.start.split('-').map(Number);const x=new Date(y,mo-1,d+n-1);return x.getFullYear()+'-'+pad2(x.getMonth()+1)+'-'+pad2(x.getDate())}}
 return null}
function parseTime(v){if(v==null||v==='')return '';
 if(v instanceof Date&&!isNaN(v))return(v.getFullYear()<1902||v.getHours()||v.getMinutes())?pad2(v.getHours())+':'+pad2(v.getMinutes()):'';
 if(typeof v==='number'&&v>=0&&v<1){const m=Math.round(v*1440);return pad2(Math.floor(m/60)%24)+':'+pad2(m%60)}
 const s=String(v);let m;
 if((m=s.match(/(오전|오후|AM|PM|am|pm)?\s*(\d{1,2})\s*[:：]\s*(\d{2})\s*(AM|PM|am|pm)?/))){let h=+m[2];const ap=(m[1]||m[4]||'').toLowerCase();if((ap==='오후'||ap==='pm')&&h<12)h+=12;if((ap==='오전'||ap==='am')&&h===12)h=0;if(h<24)return pad2(h)+':'+m[3]}
 if((m=s.match(/(오전|오후|아침|점심|저녁|밤|새벽)?\s*(\d{1,2})\s*시(?:\s*(\d{1,2})\s*분|\s*반)?/))){let h=+m[2];const ap=m[1]||'';if(/오후|저녁|밤/.test(ap)&&h<12)h+=12;if(ap==='점심'&&h<6)h+=12;const mi=m[3]?+m[3]:/반/.test(m[0])?30:0;if(h<24)return pad2(h)+':'+pad2(mi)}
 return ''}
const isDateLike=v=>v instanceof Date||parseDate(v,{start:'2026-01-01'})!=null&&!/^\s*\d{1,2}\s*[:：]/.test(String(v));
const isTimeLike=v=>(typeof v==='number'&&v>=0&&v<1)||(v instanceof Date&&v.getFullYear()<1902)||/^\s*(오전|오후)?\s*\d{1,2}\s*([:：]\s*\d{2}|시)/.test(String(v??''))&&String(v).trim().length<=16;
function rowsToItems(rows,trip){rows=rows.map(r=>(r||[]).map(c=>typeof c==='string'?c.trim():c)).filter(r=>r.some(c=>c!==''&&c!=null));if(!rows.length)return[];
 let map=null,start=0;
 for(let i=0;i<Math.min(6,rows.length);i++){const m={};rows[i].forEach((c,j)=>{const s=String(c??'').replace(/\s+/g,' ').trim();for(const k in HK)if(m[k]==null&&HK[k].test(s)){m[k]=j;break}});if(Object.keys(m).length>=2&&(m.title!=null||m.place!=null)){map=m;start=i+1;break}}
 if(!map){map={};const n=Math.max(...rows.map(r=>r.length));const texts=[];
  for(let j=0;j<n;j++){const col=rows.map(r=>r[j]).filter(v=>v!==''&&v!=null);if(!col.length)continue;
   if(map.date==null&&col.filter(isDateLike).length>=col.length*.5)map.date=j;else if(map.time==null&&col.filter(isTimeLike).length>=col.length*.5)map.time=j;else texts.push(j)}
  [map.title,map.place,map.note]=texts}
 if(map.title==null){map.title=map.place;map.place=null}
 const out=[];let last=null;
 for(const r of rows.slice(start)){const g=k=>map[k]!=null?r[map[k]]:'';
  let d=parseDate(g('date'),trip);if(d)last=d;
  const title=String(g('title')??'').trim();
  let time=parseTime(g('time'));
  if(!title){/* 날짜만 있는 줄 = 날짜 머리줄 */continue}
  if(!time&&map.time==null){const tt=parseTime(title.slice(0,14));if(tt)time=tt}
  let tl=title;if(map.time==null&&time)tl=tl.replace(/^\s*(오전|오후)?\s*\d{1,2}\s*([:：]\s*\d{2}|시(\s*\d{1,2}\s*분|\s*반)?)\s*(~|-|–)?\s*(\d{1,2}\s*[:：]\s*\d{2})?\s*/,'');
  out.push({date:d||last,time,title:tl.slice(0,80)||title.slice(0,80),place:String(g('place')??'').slice(0,80),note:String(g('note')??'').slice(0,160)})}
 return out}
function textToItems(txt,trip){const lines=String(txt||'').replace(/\r/g,'').split('\n');const out=[];let cur=null;
 for(let raw of lines){let s=raw.replace(/^[\s\-–•·*▶▷►✔✅☑︎◆◇○●□■>\]\[]+/,'').replace(/^\d{1,2}[.)]\s+/,'').trim();if(!s)continue;
  /* 날짜 머리줄: 날짜나 N일차가 있고 시간이 맨 앞에 없음 */
  const d=parseDate(s,trip);const lead=/^(오전|오후)?\s*\d{1,2}\s*([:：]\s*\d{2}|시)/.test(s);
  if(d&&!lead){cur=d;const rest=s.replace(/\d{4}\s*[-./년]\s*\d{1,2}\s*[-./월]\s*\d{1,2}\s*일?|\d{1,2}\s*월\s*\d{1,2}\s*일|\d{1,2}\s*[./]\s*\d{1,2}(\s*[./]\s*\d{2,4})?|(day|DAY|Day)\s*\d{1,2}|\d{1,2}\s*일\s*차|\d{1,2}\s*일째|\([월화수목금토일]\)|[월화수목금토일]요일/g,'').replace(/^[\s:：\-–|·,]+|[\s:：\-–|·,]+$/g,'');
   if(rest.length<4||/^[^\w가-힣]*$/.test(rest))continue;if(rest.length<=14&&!/\d/.test(rest))continue;s=rest}
  let time='';const tm=s.match(/^(오전|오후)?\s*\d{1,2}\s*([:：]\s*\d{2}|시(\s*\d{1,2}\s*분|\s*반)?)(\s*(~|-|–)\s*(오전|오후)?\s*\d{1,2}\s*([:：]\s*\d{2}|시))?/);
  let note='';if(tm){time=parseTime(tm[0].split(/~|-|–/)[0]);if(tm[4])note=tm[4].replace(/^\s*(~|-|–)\s*/,'')+'까지';s=s.slice(tm[0].length).replace(/^[\s:：\-–|·,]+/,'')}
  else{const tail=s.match(/\(\s*((오전|오후)?\s*\d{1,2}\s*([:：]\s*\d{2}|시))\s*\)\s*$/);if(tail){time=parseTime(tail[1]);s=s.slice(0,tail.index).trim()}}
  if(!s)continue;let place='';const at=s.match(/\s[@＠]\s*(.+)$/);if(at){place=at[1].trim();s=s.slice(0,at.index).trim()}
  const par=s.match(/\(([^()]{1,60})\)\s*$/);if(par){note=[par[1],note].filter(Boolean).join(' · ');s=s.slice(0,par.index).trim()}
  out.push({date:cur,time,title:s.slice(0,80),place:place.slice(0,80),note:note.slice(0,160)})}
 return out}
function splitDelim(txt){const t=String(txt||'').replace(/\r/g,'');const lines=t.split('\n').filter(l=>l.trim());if(!lines.length)return null;
 const tabs=lines.filter(l=>l.includes('\t')).length;if(tabs>=Math.max(1,lines.length*.5))return csvParse(t,'\t');
 const com=lines.map(l=>(l.match(/,/g)||[]).length);const same=com.filter(c=>c>=2&&c===com[0]).length;if(com[0]>=2&&same>=lines.length*.6)return csvParse(t,',');return null}
function csvParse(t,sep){const rows=[];let row=[],f='',q=false;for(let i=0;i<t.length;i++){const ch=t[i];
 if(q){if(ch==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=ch}
 else if(ch==='"'&&f==='')q=true;else if(ch===sep){row.push(f);f=''}else if(ch==='\n'){row.push(f);rows.push(row);row=[];f=''}else f+=ch}
 row.push(f);rows.push(row);return rows}
function parseAny(input,trip){/* input: string(붙여넣기) 또는 2차원 배열(엑셀) */
 if(Array.isArray(input))return rowsToItems(input,trip);const rows=splitDelim(input);return rows?rowsToItems(rows,trip):textToItems(input,trip)}
let xlsxP=null;function loadXLSX(){return xlsxP||(xlsxP=new Promise((res,rej)=>{if(window.XLSX)return res(window.XLSX);const s=document.createElement('script');s.src='xlsx.mini.min.js';s.onload=()=>res(window.XLSX);s.onerror=()=>{xlsxP=null;rej(new Error('xlsx'))};document.head.appendChild(s)}))}
async function readFile(file){const n=file.name.toLowerCase();
 if(/\.(xlsx|xlsm|xls|ods)$/.test(n)){const X=await loadXLSX();const wb=X.read(await file.arrayBuffer(),{cellDates:true});const ws=wb.Sheets[wb.SheetNames[0]];return X.utils.sheet_to_json(ws,{header:1,raw:true,defval:''})}
 let txt=await file.text();if(/\uFFFD/.test(txt)){try{txt=new TextDecoder('euc-kr').decode(await file.arrayBuffer())}catch(e){}}return txt.replace(/^\uFEFF/,'')}

window.TB={CURS,curName,curOptions,fmtMoney,rnd,rateTxt,ZD,fxRate,fxCached,fxRound,TZ,tzInfo,CITY,CBY,findCity,tripCity,searchPlaces,ctryName,flag,mapSVG,mapPan,fitBox,proj,unproj,REGION,parseAny,parseDate,parseTime,readFile,loadXLSX};
})();
