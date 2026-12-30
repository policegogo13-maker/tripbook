/* 여행가계부 테마: 계절·여행지에 맞춰 그림과 색을 바꿉니다.
   sakura 일본 벚꽃 · tropic 하와이 · snow 시라카와고 겨울 · autumn 서울 단풍 · europe 파리 */
(function(){
const R=(a,b)=>Array.from({length:b-a},(_,i)=>a+i);
const petal=(x,y,s=1,c='#ffb3c8',k='#e2557f')=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(a=>`<ellipse rx="4.2" ry="6.4" transform="rotate(${a}) translate(0 -5)" fill="${c}"/>`).join('')}<circle r="2" fill="${k}"/></g>`;
const SC={
/* 🇯🇵 벚꽃: 후지산·도리이·오층탑·벚나무 */
sakura:id=>`<svg class="scene" viewBox="0 0 390 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd3e0"/><stop offset="1" stop-color="#fff4ee"/></linearGradient></defs>
<rect width="390" height="230" fill="url(#${id}s)"/><circle cx="300" cy="70" r="30" fill="#ffb7c9" opacity=".55"/>
<path d="M40 230L168 86Q186 72 204 86L340 230Z" fill="#8f9fca"/><path d="M168 86Q186 72 204 86L226 110Q214 104 207 113Q198 102 188 113Q179 103 170 112Q160 104 148 108Z" fill="#fff"/>
<path d="M0 230V178Q60 150 120 176T250 170T390 160V230Z" fill="#d9bfd8"/>
<g fill="#5a465f" transform="translate(318 104)"><rect x="-3" y="-34" width="6" height="12"/>${R(0,5).map(i=>`<path d="M${-26+i*3} ${-22+i*22}H${26-i*3}L${20-i*3} ${-16+i*22}H${-20+i*3}Z"/><rect x="${-14+i*2}" y="${-16+i*22}" width="${28-i*4}" height="16" fill="#7a6480"/>`).join('')}</g>
<g transform="translate(78 150)"><rect x="-22" y="-2" width="7" height="62" fill="#e0453c"/><rect x="15" y="-2" width="7" height="62" fill="#e0453c"/><path d="M-36 -14Q0 -22 36 -14L34 -6Q0 -12 -34 -6Z" fill="#2d2530"/><rect x="-30" y="2" width="60" height="6" fill="#e0453c"/><rect x="-3" y="-8" width="6" height="10" fill="#2d2530"/></g>
<path d="M0 230V206Q80 190 160 204T390 196V230Z" fill="#f6c4d3"/>
<path d="M-10 8Q60 30 120 22T210 36" stroke="#6b4a4a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M60 26Q80 50 70 70" stroke="#6b4a4a" stroke-width="3" fill="none"/>
${[[20,14],[48,26],[80,20],[110,24],[140,30],[176,34],[70,62],[64,44],[96,36],[30,30],[124,14],[200,40]].map(([x,y])=>petal(x,y)).join('')}</svg>`,
/* 🇺🇸 하와이: 다이아몬드 헤드·야자수·서핑보드·히비스커스 */
tropic:id=>`<svg class="scene" viewBox="0 0 390 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#63cfe0"/><stop offset=".75" stop-color="#ffe9c7"/></linearGradient></defs>
<rect width="390" height="230" fill="url(#${id}s)"/><circle cx="292" cy="88" r="36" fill="#ffd166"/><circle cx="292" cy="88" r="50" fill="#ffd166" opacity=".25"/>
<path d="M120 150Q170 98 230 104Q262 96 300 116Q340 118 390 140V160H120Z" fill="#5e9a77"/><path d="M200 106Q232 112 252 104" stroke="#4b8164" stroke-width="3" fill="none"/>
<rect y="150" width="390" height="40" fill="#18b3c0"/><path d="M0 164q20-6 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 30 0M10 178q20-6 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#e8fbff" stroke-width="2.5" fill="none" opacity=".8"/>
<path d="M0 230V186Q100 176 200 184T390 180V230Z" fill="#f7deac"/>
${[[52,190,-8],[100,196,6]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0Q6-50-4-96" stroke="#8a5a34" stroke-width="7" fill="none" stroke-linecap="round"/>${[-80,-40,0,40,80,130,-130].map(a=>{const c=Math.cos((a-90)*Math.PI/180),s=Math.sin((a-90)*Math.PI/180);return `<path d="M-4 -96Q${(c*30).toFixed(1)} ${(-96+s*22).toFixed(1)} ${(c*52-4).toFixed(1)} ${(-96+s*36+18).toFixed(1)}" stroke="#2f8f4e" stroke-width="8" fill="none" stroke-linecap="round"/>`}).join('')}<circle cx="-2" cy="-92" r="4" fill="#6b4226"/><circle cx="-8" cy="-90" r="4" fill="#6b4226"/></g>`).join('')}
<g transform="translate(330 168) rotate(12)"><ellipse rx="10" ry="40" fill="#ff7a59"/><path d="M0 -40V40" stroke="#fff" stroke-width="3"/></g>
<g transform="translate(26 28)">${[0,72,144,216,288].map(a=>`<ellipse rx="11" ry="16" transform="rotate(${a}) translate(0 -13)" fill="#ff5d73"/>`).join('')}<circle r="5" fill="#ffd166"/><path d="M0 0L18 18" stroke="#ffd166" stroke-width="2"/></g>
<path d="M170 40q6-5 12 0q6-5 12 0M210 58q5-4 10 0q5-4 10 0" stroke="#2c5e6a" stroke-width="2" fill="none"/></svg>`,
/* 🇯🇵 시라카와고 겨울: 갓쇼즈쿠리 초가집·눈 덮인 산·삼나무·노란 불빛 */
snow:id=>{const house=(x,y,s,lit)=>`<g transform="translate(${x} ${y}) scale(${s})">
 <rect x="-30" y="-2" width="60" height="34" fill="#4a3426"/><rect x="-30" y="-2" width="60" height="4" fill="#2f2119"/>
 <path d="M-40 2L0 -74L40 2Z" fill="#8a6440"/><path d="M-40 2L0 -74L40 2L33 2L0 -60L-33 2Z" fill="#6e4d30"/>
 <path d="M-36 -4L0 -74L36 -4Q28 -12 22 -6Q14 -16 6 -8Q-2 -18 -10 -8Q-18 -16 -24 -6Q-30 -12 -36 -4Z" fill="#fff"/>
 <path d="M-9 -30H9V-14H-9Z" fill="${lit?'#ffcf5c':'#3a2a20'}"/><path d="M0 -30V-14M-9 -22H9" stroke="#4a3426" stroke-width="1.6"/>
 ${[-20,-6,8].map(wx=>`<rect x="${wx}" y="8" width="12" height="10" fill="${lit?'#ffcf5c':'#2f2119'}"/><path d="M${wx+6} 8V18" stroke="#4a3426" stroke-width="1.4"/>`).join('')}
 <path d="M-34 32Q0 26 34 32V36H-34Z" fill="#fff"/></g>`;
 const cedar=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-58L13-28H6L17-6H-17L-6-28H-13Z" fill="#1f3b45"/><path d="M0-58L6-44L0-42L-5-46Z M-10-30L4-31L-2-27Z M-14-8L6-10L-4-5Z" fill="#fff"/><rect x="-2.5" y="-6" width="5" height="8" fill="#3b2a20"/></g>`;
 return `<svg class="scene" viewBox="0 0 390 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f8fc9"/><stop offset=".65" stop-color="#bccdea"/><stop offset="1" stop-color="#e6edf8"/></linearGradient></defs>
<rect width="390" height="230" fill="url(#${id}s)"/>${[[30,24],[70,46],[130,18],[180,40],[236,20],[300,30],[360,52],[110,64]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="#fff" opacity=".8"/>`).join('')}<circle cx="318" cy="52" r="18" fill="#fff6dc"/><circle cx="318" cy="52" r="30" fill="#fff6dc" opacity=".35"/>
<path d="M0 150L60 92L104 124L160 70L226 136L270 100L330 140L390 106V230H0Z" fill="#a9bcdc"/><path d="M60 92L80 112L70 110L60 120L50 108ZM160 70L182 92L170 90L160 100L150 92L142 88ZM270 100L288 116L276 114L266 120Z" fill="#fff"/>
<path d="M0 230V160Q70 140 140 158T280 150T390 146V230Z" fill="#7f97c4"/>
${cedar(24,176,1)}${cedar(48,170,.8)}${cedar(372,170,1)}${cedar(350,178,.75)}
${house(118,176,.9,1)}${house(212,184,1.05,1)}${house(300,180,.8,0)}
<path d="M0 230V204Q100 192 200 202T390 196V230Z" fill="#f4f7fc"/><path d="M0 218Q120 210 240 216T390 212" stroke="#dfe7f3" stroke-width="3" fill="none"/></svg>`},
/* 🍁 서울 가을: 남산타워·궁궐 지붕·단풍나무 */
autumn:id=>`<svg class="scene" viewBox="0 0 390 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf9c"/><stop offset="1" stop-color="#fff3e2"/></linearGradient></defs>
<rect width="390" height="230" fill="url(#${id}s)"/><circle cx="96" cy="62" r="26" fill="#ffad6b" opacity=".6"/>
<path d="M150 230V150Q230 96 330 140Q370 150 390 160V230Z" fill="#b8643a"/>${[[180,140],[200,128],[222,120],[246,116],[272,120],[300,128],[326,138],[352,148],[236,132],[286,136]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${9+i%3*2}" fill="${['#e2662d','#f2a03d','#c9462b'][i%3]}"/>`).join('')}
<g transform="translate(258 112)"><rect x="-2" y="-78" width="4" height="22" fill="#9aa0a8"/><path d="M-5 -56H5L4 0H-4Z" fill="#eef0f2"/><ellipse cy="-46" rx="13" ry="6" fill="#5a7bbf"/><rect x="-7" y="-40" width="14" height="5" fill="#d6dbe2"/><circle cy="-80" r="2.5" fill="#e0453c"/></g>
<path d="M0 230V196Q100 182 200 194T390 190V230Z" fill="#e8c9a4"/>
<g transform="translate(96 168)"><rect x="-58" y="10" width="116" height="40" fill="#f4ead8"/>${[-48,-24,0,24,48].map(x=>`<rect x="${x-4}" y="10" width="8" height="40" fill="#b8312f"/>`).join('')}<rect x="-60" y="6" width="120" height="7" fill="#2f7a63"/><rect x="-60" y="2" width="120" height="4" fill="#d9a441"/>
<path d="M-86 -4Q-60 0 -54 -14Q0 -30 54 -14Q60 0 86 -4L80 4Q60 6 50 2H-50Q-60 6 -80 4Z" fill="#3d2b24"/><path d="M-52 -14Q0 -38 52 -14" stroke="#3d2b24" stroke-width="8" fill="none"/><path d="M-30 -26H30" stroke="#5a4036" stroke-width="5"/></g>
<g transform="translate(350 196)"><rect x="-3" y="-40" width="6" height="40" fill="#5b3a28"/>${[[0,-58,24],[-18,-46,16],[18,-46,16],[-8,-70,14],[10,-68,14]].map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${['#d8402a','#e86a2d','#f29b38','#c9342a','#e5582b'][i]}"/>`).join('')}</g></svg>`,
/* 🇫🇷 유럽: 에펠탑·오스만 건물·카페 차양·센강 */
europe:id=>{const bld=(x,w,h,c)=>`<g transform="translate(${x} ${200-h})"><rect width="${w}" height="${h}" fill="${c}"/><path d="M-3 0H${w+3}L${w-6} -16H6Z" fill="#5d6b8a"/>${R(0,Math.floor(w/14)).map(i=>`<rect x="${7+i*14}" y="-12" width="6" height="8" rx="3" fill="#e9eef7"/>`).join('')}${R(0,Math.floor((h-14)/22)).map(r=>R(0,Math.floor(w/14)).map(i=>`<rect x="${6+i*14}" y="${8+r*22}" width="7" height="12" fill="#4b5a7a"/><rect x="${4+i*14}" y="${20+r*22}" width="11" height="2" fill="#2d3550"/>`).join('')).join('')}</g>`;
 return `<svg class="scene" viewBox="0 0 390 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9cdea"/><stop offset=".65" stop-color="#f7dcc4"/><stop offset="1" stop-color="#fbeee0"/></linearGradient></defs>
<rect width="390" height="230" fill="url(#${id}s)"/><circle cx="76" cy="64" r="24" fill="#ffd9a8" opacity=".8"/>
<path d="M30 54q8-6 16 0q8-6 16 0q6 0 6 6h-44q0-6 6-6z" fill="#fff" opacity=".8"/><path d="M300 36q8-6 16 0q8-6 16 0q6 0 6 6h-44q0-6 6-6z" fill="#fff" opacity=".7"/>
<g transform="translate(250 200)" fill="none" stroke="#4a4f66" stroke-width="2.2" stroke-linejoin="round">
 <path d="M-46 0Q-24 -40 -10 -96L-5 -150L-2 -176L0 -186L2 -176L5 -150L10 -96Q24 -40 46 0" fill="#59607a" stroke="none"/>
 <path d="M-30 0Q0 -40 30 0Z" fill="#f7dcc4" stroke="none"/><path d="M-17 -60Q0 -80 17 -60Z" fill="#f7dcc4" stroke="none"/>
 <path d="M-40 -14H40M-25 -62H25M-12 -110H12M-6 -150H6"/><path d="M-36 -20L-12 -58M36 -20L12 -58M-22 -66L-8 -104M22 -66L8 -104M-30 -6L30 -6" stroke-width="1.2"/>
 <path d="M0 -186V-198" stroke-width="1.6"/></g>
${bld(0,74,88,'#efe3cf')}${bld(78,62,72,'#f3e9d8')}${bld(318,72,80,'#eee0ca')}
<g transform="translate(14 176)"><path d="M0 0H60L56 10H4Z" fill="#d8443a"/>${R(0,6).map(i=>`<path d="M${i*10} 0H${i*10+5}L${i*10+5} 10H${i*10+2}Z" fill="#fff"/>`).join('')}<path d="M4 10Q10 16 16 10Q22 16 28 10Q34 16 40 10Q46 16 52 10Q56 14 56 10" fill="#d8443a"/>
 <circle cx="14" cy="22" r="4" fill="#2d3550"/><circle cx="40" cy="22" r="4" fill="#2d3550"/><rect x="13" y="22" width="2" height="6" fill="#2d3550"/><rect x="39" y="22" width="2" height="6" fill="#2d3550"/></g>
<rect y="200" width="390" height="30" fill="#6f8fb8"/><path d="M10 210h30M70 216h40M150 208h26M220 214h44M300 209h30M340 218h36" stroke="#dbe6f4" stroke-width="2" stroke-linecap="round"/>
<path d="M150 200Q200 186 250 200" stroke="#c9b79a" stroke-width="5" fill="none"/></svg>`}};
SC.snow.flag='JP';
const NAME={sakura:'🌸 벚꽃 · 일본',tropic:'🌺 하와이 · 여름',snow:'❄️ 시라카와고 · 겨울',autumn:'🍁 단풍 · 서울',europe:'🗼 유럽 · 파리'};
const SEASON={sakura:'봄',tropic:'여름',snow:'겨울',autumn:'가을',europe:'유럽'};
const FX={sakura:{n:14,html:()=>`<svg width="10" height="10" viewBox="-5 -5 10 10"><ellipse rx="3" ry="4.6" fill="#ffb3c8"/></svg>`},
 tropic:{n:0},europe:{n:0},
 snow:{n:24,html:()=>`<svg width="6" height="6" viewBox="-3 -3 6 6"><circle r="2.6" fill="#fff" opacity=".9"/></svg>`},
 autumn:{n:9,html:i=>`<svg width="13" height="13" viewBox="-6 -6 12 12"><path d="M0-6L1.6-2L6-2.6L3-0L5 4L0 2L-5 4L-3 0L-6-2.6L-1.6-2Z" fill="${['#d8402a','#f29b38','#e5582b'][i%3]}"/></svg>`}};
const fx=k=>{const f=FX[k];if(!f||!f.n)return'';return `<div class="fx" aria-hidden="true">${R(0,f.n).map(i=>`<i style="left:${(i*37)%100}%;animation-duration:${6+(i*1.7)%6}s;animation-delay:-${(i*1.3)%8}s">${f.html(i)}</i>`).join('')}</div>`};
/* 색: 밝은 화면 / 어두운 화면 */
const PAL={
 sakura:{sky:['#ffd3e0', '#fff4ee', '#f6c4d3'],accent:'#e2557f',accentInk:'#c23d67',accent2:'#7c8ccf',bg:'#fff8f9',soft:'#ffe4ec',line:'#f3e3e8',mute:'#8a7d8c',ink:'#2b2433',sea:'#fdeef2',land:'#ecdfe6',heroInk:'#3a2540',fade:'rgba(255,248,249,.92)',dark:'#1a1418',darkSoft:'#3a2430'},
 tropic:{sky:['#63cfe0', '#ffe9c7', '#f7deac'],accent:'#0b9e9c',accentInk:'#077a78',accent2:'#ff7a59',bg:'#f1fbfa',soft:'#d7f4f1',line:'#e1f0ee',mute:'#6c8a90',ink:'#16323a',sea:'#e3f6f6',land:'#d6e6e3',heroInk:'#ffffff',fade:'rgba(4,60,72,.55)',dark:'#0f1a1b',darkSoft:'#183a3a'},
 snow:{sky:['#6f8fc9', '#e6edf8', '#f4f7fc'],accent:'#3f63b8',accentInk:'#2f4f99',accent2:'#e0803a',bg:'#f3f6fb',soft:'#e2e9f6',line:'#e2e8f1',mute:'#6f7b93',ink:'#16203a',sea:'#e6edf7',land:'#d5dbe6',heroInk:'#ffffff',fade:'rgba(30,48,96,.42)',dark:'#11151f',darkSoft:'#232d48'},
 autumn:{sky:['#ffcf9c', '#fff3e2', '#e8c9a4'],accent:'#d4622a',accentInk:'#b04c1b',accent2:'#7d9b5a',bg:'#fdf7f0',soft:'#fbe6d6',line:'#f2e5d9',mute:'#8d7768',ink:'#33241c',sea:'#fbefe4',land:'#eadccf',heroInk:'#3b2217',fade:'rgba(253,247,240,.92)',dark:'#1b1511',darkSoft:'#3d2a1f'},
 europe:{sky:['#b9cdea', '#fbeee0', '#6f8fb8'],accent:'#2f4a8a',accentInk:'#243b70',accent2:'#d9774b',bg:'#faf7f2',soft:'#e5eaf5',line:'#ece6dc',mute:'#7a7a86',ink:'#1e2338',sea:'#eaeef6',land:'#ddd8cf',heroInk:'#1e2338',fade:'rgba(250,247,242,.9)',dark:'#13151c',darkSoft:'#262d45'}};
const css=sel=>Object.entries(PAL).map(([k,p])=>`${sel(k)}{--accent:light-dark(${p.accent},color-mix(in srgb,${p.accent} 75%,#fff));--accentInk:light-dark(${p.accentInk},color-mix(in srgb,${p.accent} 60%,#fff));--accent2:${p.accent2};--bg:light-dark(${p.bg},${p.dark});--soft:light-dark(${p.soft},${p.darkSoft});--line:light-dark(${p.line},#2c2f3a);--mute:light-dark(${p.mute},#a3a7b3);--ink:light-dark(${p.ink},#eceef2);--sea:light-dark(${p.sea},#b9cde6);--land:light-dark(${p.land},#ece6da);--heroInk:${p.heroInk};--sky:linear-gradient(180deg,${p.sky[0]},${p.sky[1]} 70%,${p.sky[2]} 70%);--heroFade:linear-gradient(180deg,transparent 35%,${p.fade} 92%);--shadow:light-dark(color-mix(in srgb,${p.accent} 12%,transparent),rgba(0,0,0,.4))}`).join('\n');
/* 나라 묶음 */
const EU=new Set('FR IT ES PT DE GB IE NL BE LU CH AT CZ SK HU PL GR HR SI DK SE NO FI IS EE LV LT MT CY MC VA SM LI AD RO BG RS ME BA AL MK TR'.split(' '));
const TROP=new Set('TH VN PH ID MY SG KH LA MM GU MP MV FJ PW MH FM BN LK BS JM CU DO PR'.split(' '));
const SOUTH=new Set('AU NZ AR CL ZA UY PY BR'.split(' '));
const seasonOf=(m,south)=>{if(south)m=(m+6)%12;return m>=2&&m<=4?'sakura':m>=5&&m<=7?'tropic':m>=8&&m<=10?'autumn':'snow'};
/* 여행 → 테마. t.theme 이 있으면 그것, 없으면 나라·여행 시기로 */
function pick(t,date){if(t&&t.theme&&SC[t.theme])return t.theme;const cc=(t&&t.cc)||[];
 const d=date||(t&&t.start)||'';const m=(/^\d{4}-(\d\d)/.exec(d)?+RegExp.$1:new Date().getMonth()+1)-1;
 const lat=t&&t.loc&&t.loc.lat;
 if(cc.length&&cc.every(c=>EU.has(c)))return 'europe';
 if(cc.some(c=>TROP.has(c))||(typeof lat==='number'&&Math.abs(lat)<23.5)||(t&&/하와이|hawaii|괌|사이판|발리|세부|푸켓/i.test(t.dest||'')))return 'tropic';
 return seasonOf(m,cc.length&&cc.every(c=>SOUTH.has(c))||(typeof lat==='number'&&lat<-23.5));}
function homePick(){let v='';try{v=localStorage.getItem('tripbook.theme')||''}catch(e){}return SC[v]?v:seasonOf(new Date().getMonth())}
/* 국기 그림 (flags/xx.svg). 그림이 없으면 글자 국기 */
const FLAGS=new Set((window.FLAGCODES||'').split(' '));
const flagEmoji=c=>/^[A-Z]{2}$/.test(c)?String.fromCodePoint(...[...c].map(x=>127397+x.charCodeAt(0))):'';
const flagImg=(c,cls)=>!/^[A-Z]{2}$/.test(c||'')?'':FLAGS.size>1&&!FLAGS.has(c)?flagEmoji(c):`<img class="${cls||'flag'}" src="${window.FLAGBASE||''}flags/${c.toLowerCase()}.svg" alt="${flagEmoji(c)}" loading="lazy" decoding="async">`;
window.THEME={SC,NAME,SEASON,PAL,fx,css,pick,homePick,seasonOf,keys:Object.keys(SC),flagImg,flagEmoji};
})();
