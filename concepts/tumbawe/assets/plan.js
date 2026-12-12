/* Planner for the Tumbawe Events concept. The business and every price here are invented. */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const WA='254116246299',DEPOSIT=0.3;
const fmtN=n=>Math.round(n).toLocaleString('en-US'),ksh=n=>'KSh '+fmtN(n);
const esc=t=>String(t).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]);
const r500=n=>Math.round(n/500)*500,r1k=n=>Math.round(n/1000)*1000;
const TENTS={
 peak:{name:'Peak canopy',d:'Pointed canopies of 80 seats, plus a serving canopy',f:g=>{const v=Math.ceil(g/80)*5500+4500;return[v,v*1.4]},note:g=>`${Math.ceil(g/80)} canopies plus a serving canopy`},
 bline:{name:'Frame marquee',d:'Straight-sided marquees of 100 seats, good in wind',f:g=>{const v=Math.ceil(g/100)*27000+18000;return[v,v*1.2]},note:g=>`${Math.ceil(g/100)} marquees plus a serving tent`},
 aframe:{name:'Sailcloth tent',d:'One sailcloth tent sized to your guests',f:g=>[Math.max(95000,g*900),Math.max(118000,g*1100)],note:()=>'Sized to your guests, about KSh 900 to 1,100 a guest'},
 none:{name:'Open sky',d:'Under the stars, or your venue has its own cover',f:()=>[0,0],note:()=>''}};
const STYLES={
 classic:{name:'Breeze',d:'Folding chairs with sashes, dressed tables, a centrepiece on every table, backdrop, entrance arch, cake table and fairy lights.',chairs:'folding chairs with sashes',table:[1500,2000],centre:[800,1500],items:[['Backdrop and entrance arch',22500,40500],['Cake and gift table',7000,12500],['Fairy lights',4500,13500,2]]},
 signature:{name:'Tide',d:'Limewashed tiffany chairs, floral centrepieces, ceiling and wall draping, a floral backdrop, lighting, entrance arch, welcome sign and cake table.',chairs:'limewashed tiffany chairs',table:[4000,5000],centre:[1500,2000],items:[['Ceiling and wall draping',72000,99000,1],['Floral backdrop',58500,85500,2],['Lighting',40500,85500,2],['Entrance arch and welcome sign',9000,25000],['Cake and gift table',7000,12500]]},
 luxury:{name:'Lantern',d:'Everything in Tide, plus a stage and backdrop, premium florals, chandeliers, photo signage and bridal chairs.',chairs:'limewashed tiffany chairs',table:[4000,6000],centre:[2000,3000],items:[['Ceiling and wall draping',72000,99000,1],['Stage and backdrop',85500,117000,2],['Florals',76500,108000,1],['Lighting',40500,85500,2],['Chandeliers',27000,67500],['Welcome and photo signage',49500,63000],['Entrance arch',9000,25000],['Cake and gift table',7000,12500],['Bridal chairs',5500,7000]]}};
const CATER=[['none','No catering',0],['pilau','Coast pilau, with a drink',600],['biriani','Biriani, with a drink',750],['buffet','Swahili buffet',1800],['premium','Seafood buffet',2700]];
const CREW=[[50,5500,27000],[100,36000,58500],[150,90000,108000],[300,103500,117000],[600,144000,171000]];
const EXTRAS=[
 ['ceremony','Ceremony arch and aisle','Sand, garden or hall',()=>[63000,72000]],
 ['stage','Deck and backdrop','For the couple or speakers',()=>[85500,117000],['luxury']],
 ['dance','Sand dance floor','Boards laid over the sand',()=>[54000,72000]],
 ['sound','Sound system','PA with wireless mics',g=>g<=100?[22500,27000]:[45000,81000]],
 ['lights','Lighting','Uplights and pin spots',()=>[40500,85500],['signature','luxury']],
 ['chand','Chandeliers','A set of six',()=>[27000,67500],['luxury']],
 ['neon','Neon sign with names','Custom wording',()=>[36000,45000]],
 ['signage','Welcome and photo signage','Entrance and photo boards',()=>[49500,63000],['luxury']],
 ['balloon','Balloon garland','In your colours',()=>[31500,40500]],
 ['flower','Flower wall','Photo spot',()=>[13500,18000]],
 ['lounge','Lounge sets','Two sofa sets',()=>[18000,21500]],
 ['thrones','Carved couple chairs','A pair, carved wood',()=>[5500,7000],['luxury']],
 ['trad','Swahili lounge corner','Carved benches, brass lamps, kikoi',g=>[13500+50*g,22500+80*g]],
 ['gen','Generator','Fuel charged separately',g=>g<=300?[4500,7000]:[13500,18000]],
 ['cake','Celebration cake','Priced on your design',()=>null],
 ['kids',"Kids' corner",'Soft play and games',()=>null]
].map(([id,name,d,f,inc])=>({id,name,d,f,inc:inc||[]}));
const EX=Object.fromEntries(EXTRAS.map(e=>[e.id,e]));
/* c: [cloth, flower 1, flower 2, metal, linen] */
const PAL=[['lagoon','Lagoon and coral','#009c94','#ff5a5f','#ffd9d2','#ffc145','#fdf6ec'],['reef','Coral reef','#e2545a','#ff9a8b','#ffe3dd','#d4a84b','#fff5f1'],['sandbar','Sandbar and gold','#b98a4a','#e9d3a7','#fffaf0','#d4a84b','#fbf4e6'],['mangrove','Mangrove green','#1f6b52','#6fb58a','#f4ecc9','#c9a24a','#eef6ee'],['bougain','Bougainvillea','#b51f72','#ff5fa2','#ffd27a','#d4a84b','#fff2f7'],['indigo','Indigo night','#1d3a7a','#5b7fd6','#e8eeff','#c8ced8','#eef1f8'],['shell','Ivory and shell','#cdb7a3','#f2e2d5','#ffffff','#d4a84b','#fffaf5'],['kikoi','Kikoi brights','#e3641c','#009c94','#ffc145','#8b5a2b','#fdf1dc']].map(([id,name,c,f1,f2,g,l])=>({id,name,t:{c,f1,f2,g,l}}));
const EVENTS=[['wedding','Beach wedding','Mr & Mrs'],['ruracio','Family ceremony','Karibu'],['corporate','Company retreat','Cheers'],['baby','Baby shower','Oh baby'],['birthday','Birthday','Happy birthday'],['other','Other celebration','Celebrate']];
const LOCS=[['mombasa','Mombasa'],['diani','Diani'],['kilifi','Kilifi or Watamu'],['other','Further inland']];
const SUG={wedding:['ceremony','dance','chand','thrones','neon'],ruracio:['trad','sound','lounge'],corporate:['stage','sound','lights'],baby:['balloon','flower','cake'],birthday:['balloon','neon','cake'],other:['balloon','sound','lounge']};

const S={g:150,tent:'aframe',style:'signature',cat:'buffet',ev:'wedding',loc:'mombasa',pal:'lagoon',ex:[],names:'',name:'',date:'',venue:'',own:'',notes:''};
try{const d=JSON.parse(localStorage.getItem('tumbawe-plan'));if(d)for(const k in S)if(typeof d[k]===typeof S[k])S[k]=d[k]}catch(e){}
const q=new URLSearchParams(location.search);
if(q.get('g'))S.g=+q.get('g');
if(EVENTS.some(e=>e[0]===q.get('ev')))S.ev=q.get('ev');
S.g=Math.min(600,Math.max(30,Math.round((+S.g||150)/10)*10));
if(!TENTS[S.tent])S.tent='aframe';if(!STYLES[S.style])S.style='signature';
S.ex=Array.isArray(S.ex)?S.ex.filter(k=>EX[k]):[];
if(!PAL.some(p=>p.id===S.pal))S.pal='lagoon';

const isInc=(id,style)=>EX[id].inc.includes(style);
const interp=(P,g,i)=>{if(g<=P[0][0])return P[0][i];let k=1;while(k<P.length-1&&g>P[k][0])k++;const a=P[k-1],b=P[k];return a[i]+(g-a[0])*(b[i]-a[i])/(b[0]-a[0])};
function calc(o={}){
 const s={...S,...o},g=s.g,t=TENTS[s.tent],st=STYLES[s.style],tables=Math.ceil(g/8),sc=Math.min(2.5,Math.max(.5,g/200)),sc2=Math.min(1.3,Math.max(.5,g/150)),rows=[],req=[];
 const add=(label,lo,hi,note)=>rows.push({label,lo:r500(lo),hi:r500(hi),note});
 if(s.tent!=='none'){const v=t.f(g);add(t.name,v[0],v[1],t.note(g))}
 add('Tables and chairs',tables*st.table[0],tables*st.table[1],`${tables} tables of 8 with ${st.chairs}`);
 add('Centrepieces',tables*st.centre[0],tables*st.centre[1],`One on each of the ${tables} tables`);
 let dl=0,dh=0;for(const[,lo,hi,k]of st.items){const m=k===1?sc:k===2?sc2:1;dl+=lo*m;dh+=hi*m}
 add(`${st.name} décor and styling`,dl,dh,st.items.map(i=>i[0]).join(', '));
 let xl=0,xh=0;const xn=[];for(const e of EXTRAS){if(!s.ex.includes(e.id)||isInc(e.id,s.style))continue;const v=e.f(g);if(!v){req.push(e.name);continue}xl+=v[0];xh+=v[1];xn.push(e.name)}
 if(xn.length)add('Extras',xl,xh,xn.join(', '));
 const cr=CATER.find(c=>c[0]===s.cat)||CATER[3];if(cr[2])add(cr[1],g*cr[2],g*cr[2],`${g} guests × KSh ${fmtN(cr[2])}`);
 add('Transport, setup crew and takedown',interp(CREW,g,1),interp(CREW,g,2),s.loc==='other'?'Plus travel and crew accommodation':'Coast crew, no travel charge');
 const lo=r1k(rows.reduce((a,x)=>a+x.lo,0)),hi=r1k(rows.reduce((a,x)=>a+x.hi,0));
 return{rows,req,lo,hi,dlo:Math.round(lo*DEPOSIT/100)*100,dhi:Math.round(hi*DEPOSIT/100)*100}}
const range=(lo,hi)=>lo===hi?ksh(lo):`${ksh(lo)} – ${fmtN(hi)}`;
const ev=()=>EVENTS.find(e=>e[0]===S.ev)||EVENTS[0];
const loc=()=>(LOCS.find(l=>l[0]===S.loc)||LOCS[0])[1];
const pal=()=>PAL.find(p=>p.id===S.pal);
const cat=()=>(CATER.find(c=>c[0]===S.cat)||CATER[3])[1];
const signText=()=>S.names.trim()||ev()[2];
const dateObj=()=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(S.date);return m?new Date(+m[1],+m[2]-1,+m[3]):null};
const niceDate=()=>{const d=dateObj();return d?d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'}):''};
const daysLeft=()=>{const d=dateObj();if(!d)return null;const n=new Date();n.setHours(0,0,0,0);return Math.round((d-n)/864e5)};
const extrasList=()=>S.ex.filter(k=>!isInc(k,S.style)).map(k=>EX[k].name);
function countText(r){const n=daysLeft();if(n===null||n<0)return'';
 const lead=n===0?'<b>Today</b>':`<b>${n}</b>${n===1?'day':'days'} to go.`;
 return`${lead} Your 30% deposit, about ${range(r.dlo,r.dhi)}, holds the date.${n<=21?' That is close, so send your plan today.':''}`}
function message(r){const L=['Hi Storyfront! I just tried the event planner on the Tumbawe Events concept. This is what it sent:',''];
 L.push(`*Name:* ${S.name}`,`*Event:* ${ev()[1]}`,`*Date:* ${niceDate()}`,`*Guests:* ${S.g}`,`*Venue:* ${S.venue?`${S.venue} (${loc()})`:loc()}`,'',
  `*Tent:* ${TENTS[S.tent].name}`,`*Style:* ${STYLES[S.style].name}`,`*Catering:* ${cat()}`,`*Colours:* ${pal().name}${S.own?` (${S.own})`:''}`,`*Names on the sign:* ${signText()}`);
 const xs=extrasList();if(xs.length)L.push(`*Extras:* ${xs.join(', ')}`);
 L.push('','*Estimate, itemised*');r.rows.forEach(x=>L.push(`• ${x.label}: ${range(x.lo,x.hi)}`));if(r.req.length)L.push(`• ${r.req.join(', ')}: on request`);
 L.push('',`*Total estimate:* ${range(r.lo,r.hi)}`,`*30% deposit:* ${range(r.dlo,r.dhi)}`);
 if(S.notes)L.push('',`*Notes:* ${S.notes}`);
 L.push('','I\'d like a website like this for my business.');return L.join('\n')}

const tentIcon=t=>{const a='fill="#fff" stroke="#007A73" stroke-width="2" stroke-linejoin="round"',w='stroke="#007A73" stroke-width="2" fill="none"';
 const p={peak:`<path d="M2 36C8 33 12 22 13 8C14 22 18 33 24 36ZM22 36C28 33 31 22 32 8C33 22 36 33 42 36ZM40 36C46 33 50 22 51 8C52 22 56 33 62 36Z" ${a}/>`,bline:`<path d="M2 30L32 12L62 30Z" ${a}/><path d="M6 30V41M58 30V41" ${w}/>`,aframe:`<path d="M2 34L32 4L62 34Z" ${a}/><path d="M8 34V42M56 34V42M32 9V34" ${w}/>`,none:`<path d="M6 42V14L32 4L58 14V42Z" ${a}/><path d="M26 42V30a6 6 0 0 1 12 0V42" ${w}/>`}[t];
 return`<svg viewBox="0 0 64 44" aria-hidden="true">${p}</svg>`};

$('#tents').innerHTML=Object.entries(TENTS).map(([k,t])=>`<button type="button" class="tent" data-t="${k}">${tentIcon(k)}<b>${t.name}</b><small>${t.d}</small><span class="pr"></span><small data-pg></small></button>`).join('');
$('#styles').innerHTML=Object.entries(STYLES).map(([k,s])=>`<button type="button" data-s="${k}">${s.name}</button>`).join('');
$('#cats').innerHTML=CATER.map(([k,n,p])=>`<button type="button" class="chip" data-c="${k}">${n}${p?` <small>KSh ${fmtN(p)}</small>`:''}</button>`).join('');
$('#evs').innerHTML=EVENTS.map(([k,n])=>`<button type="button" class="chip" data-ev="${k}">${n}</button>`).join('');
$('#locs').innerHTML=LOCS.map(([k,n])=>`<button type="button" class="chip" data-loc="${k}">${n}</button>`).join('');
$('#sw').innerHTML=PAL.map(p=>`<button type="button" class="swb" data-pal="${p.id}"><i style="background:conic-gradient(${p.t.c} 0 50%,${p.t.f1} 0 75%,${p.t.g} 0)"></i>${p.name}</button>`).join('');
$('#ex').innerHTML=EXTRAS.map(e=>`<button type="button" class="exb" data-x="${e.id}"><b>${esc(e.name)}</b><small></small></button>`).join('');

const sceneNow=()=>RS.scene({t:pal().t,tent:S.tent,style:S.style,ex:new Set(S.ex),names:signText(),guests:S.g,box:'180 60 840 640',label:`Your ${TENTS[S.tent].name} ${STYLES[S.style].name} setup in ${pal().name}`});
let raf=0;const draw=()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;$$('[data-live]').forEach(el=>el.innerHTML=sceneNow())})};
const save=()=>{try{localStorage.setItem('tumbawe-plan',JSON.stringify(S))}catch(e){}};
const rowsHtml=r=>r.rows.map(x=>`<li><span>${esc(x.label)}${x.note?`<small>${esc(x.note)}</small>`:''}</span><span>${range(x.lo,x.hi)}</span></li>`).join('')+(r.req.length?`<li><span>${esc(r.req.join(', '))}</span><span>On request</span></li>`:'');
function refreshDate(r){const t=countText(r),c=$('#count');c.hidden=!t;c.innerHTML=t}
function update(){
 const g=S.g,r=calc(),sug=SUG[S.ev]||[],press=(sel,fn)=>$$(sel).forEach(b=>b.setAttribute('aria-pressed',fn(b.dataset)));
 $('#gout').textContent=g;const gi=$('#g');gi.value=g;gi.style.setProperty('--f',((g-30)/570*100).toFixed(1)+'%');
 press('[data-q]',d=>+d.q===g);
 $$('[data-t]').forEach(b=>{const k=b.dataset.t,x=calc({tent:k});b.setAttribute('aria-pressed',k===S.tent);b.querySelector('.pr').textContent=range(x.lo,x.hi);b.querySelector('[data-pg]').textContent=`about ${ksh(Math.round(x.lo/g/10)*10)} a guest and up`});
 press('[data-s]',d=>d.s===S.style);$('#sdesc').textContent=STYLES[S.style].d;
 press('[data-c]',d=>d.c===S.cat);press('[data-ev]',d=>d.ev===S.ev);press('[data-loc]',d=>d.loc===S.loc);press('[data-pal]',d=>d.pal===S.pal);
 $$('.exb').forEach(b=>{const e=EX[b.dataset.x],inc=isInc(e.id,S.style),v=e.f(g);b.setAttribute('aria-pressed',inc||S.ex.includes(e.id));b.disabled=inc;b.querySelector('small').innerHTML=esc(e.d)+' · '+(inc?`included in ${STYLES[S.style].name}`:v?'from '+ksh(v[0]):'on request')+(sug.includes(e.id)&&!inc?'<span class="sg"> · popular here</span>':'')});
 $('#ebig').textContent=range(r.lo,r.hi);
 $('#epg').textContent=`About ${ksh(Math.round(r.lo/g/10)*10)} to ${ksh(Math.round(r.hi/g/10)*10)} a guest`;
 $('#erows').innerHTML=rowsHtml(r);$('#edep').textContent=range(r.dlo,r.dhi);
 $('#bt').textContent=range(r.lo,r.hi);$('#bs').textContent=`${g} guests · ${TENTS[S.tent].name} · ${STYLES[S.style].name} · deposit ${ksh(r.dlo)}`;
 $('#names').placeholder=`For example Amina & Brian (shows "${ev()[2]}" if empty)`;
 refreshDate(r);draw();save()}

const modal=$('#preview');
function openPreview(){
 let first=null;
 for(const k of['name','date']){const el=$('#'+k),bad=!S[k].trim()||(k==='date'&&!(daysLeft()>=0));el.closest('.f').classList.toggle('bad',bad);if(bad&&!first)first=el}
 if(first){first.scrollIntoView({behavior:'smooth',block:'center'});first.focus({preventScroll:true});$('#need').hidden=false;return}
 $('#need').hidden=true;
 const r=calc(),xs=extrasList();
 $('#pscene').innerHTML=sceneNow();
 $('#ptitle').innerHTML=`${esc(S.name.trim())}, here is your <em>${esc(ev()[1].toLowerCase())}.</em>`;
 $('#pcount').innerHTML=countText(r);
 $('#pdl').innerHTML=[['Date',niceDate()],['Guests',S.g],['Venue',S.venue?`${S.venue}, ${loc()}`:loc()],['Tent',TENTS[S.tent].name],['Style',STYLES[S.style].name],['Catering',cat()],['Colours',pal().name+(S.own?` (${S.own})`:'')],['On the sign',signText()],['Extras',xs.join(', ')||'None added'],...(S.notes?[['Notes',S.notes]]:[])].map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('');
 $('#pbig').textContent=range(r.lo,r.hi);$('#prows').innerHTML=rowsHtml(r);$('#pdep2').textContent=range(r.dlo,r.dhi);
 $('#psend').href=`https://wa.me/${WA}?text=${encodeURIComponent(message(r))}`;
 modal.hidden=false;document.body.style.overflow='hidden';modal.scrollTop=0;$('#pclose').focus()}
const closePreview=()=>{modal.hidden=true;document.body.style.overflow=''};

document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.t)S.tent=d.t;else if(d.s)S.style=d.s;else if(d.c)S.cat=d.c;else if(d.q)S.g=+d.q;else if(d.ev)S.ev=d.ev;else if(d.loc)S.loc=d.loc;else if(d.pal)S.pal=d.pal;
 else if(d.x){if(isInc(d.x,S.style))return;S.ex=S.ex.includes(d.x)?S.ex.filter(k=>k!==d.x):[...S.ex,d.x]}
 else return;
 update()});
$('#g').addEventListener('input',e=>{S.g=+e.target.value;update()});
for(const k of['names','name','date','venue','own','notes']){const el=$('#'+k);el.value=S[k];el.addEventListener('input',()=>{S[k]=el.value.slice(0,k==='names'?22:300);el.closest('.f').classList.remove('bad');if(k==='names')draw();refreshDate(calc());save()})}
const td=new Date(),pad=n=>String(n).padStart(2,'0');$('#date').min=`${td.getFullYear()}-${pad(td.getMonth()+1)}-${pad(td.getDate())}`;
$$('[data-ready]').forEach(b=>b.addEventListener('click',openPreview));
$('#pclose').addEventListener('click',closePreview);$('#pedit').addEventListener('click',closePreview);
modal.addEventListener('click',e=>{if(e.target===modal)closePreview()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)closePreview()});
$('#pcopy').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(message(calc()));b.textContent='Copied'}catch(err){b.textContent='Copy not available'}setTimeout(()=>b.textContent='Copy my plan',1800)});
update();
})();
