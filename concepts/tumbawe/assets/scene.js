/* Drawn event setup: tent, colours, extras and the client's names. */
const RS=(()=>{
let UID=0;
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const f=n=>Math.round(n*10)/10;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function bloom(x,y,n,R,t,r){let s='';const cs=[t.f1,t.f2,'#fff8f3',t.f1,t.c,t.g];
 for(let i=0;i<n;i++){const px=x+(r()-.5)*R*2.4,py=y+(r()-.5)*R*1.6,z=R*(.28+r()*.3),c=cs[(r()*cs.length)|0];
  s+=`<circle cx="${f(px+z*.8)}" cy="${f(py+z*.5)}" r="${f(z*.6)}" fill="#2f7a45"/><circle cx="${f(px)}" cy="${f(py)}" r="${f(z)}" fill="${c}"/><circle cx="${f(px-z*.2)}" cy="${f(py-z*.2)}" r="${f(z*.45)}" fill="#fff" opacity=".26"/>`}
 return s}
function chair(x,y,k,col){return`<path d="M${f(x-10*k)} ${f(y)}v${f(-34*k)}q${f(10*k)} ${f(-10*k)} ${f(20*k)} 0v${f(34*k)}M${f(x-10*k)} ${f(y-17*k)}h${f(20*k)}M${f(x)} ${f(y-39*k)}v${f(22*k)}" stroke="${col}" stroke-width="${f(2.6*k)}" fill="none"/>`}
function table(x,y,k,t,i,style){const cc=style==='classic'?'#f4ece6':t.g;
 let s=chair(x-46*k,y-14*k,k,cc)+chair(x,y-26*k,k,cc)+chair(x+46*k,y-14*k,k,cc);
 s+=`<path d="M${f(x-50*k)} ${f(y-8*k)}L${f(x-58*k)} ${f(y+34*k)}Q${f(x)} ${f(y+48*k)} ${f(x+58*k)} ${f(y+34*k)}L${f(x+50*k)} ${f(y-8*k)}Z" fill="${t.c}"/><ellipse cx="${f(x)}" cy="${f(y-8*k)}" rx="${f(50*k)}" ry="${f(12*k)}" fill="${t.l}"/><path d="M${f(x-18*k)} ${f(y+2*k)}L${f(x)} ${f(y+40*k)}L${f(x+18*k)} ${f(y+2*k)}Z" fill="${t.g}" opacity=".7"/>`;
 if(style==='classic')s+=bloom(x,y-18*k,4,10*k,t,rng(i+3));
 else s+=`<rect x="${f(x-2*k)}" y="${f(y-38*k)}" width="${f(4*k)}" height="${f(30*k)}" fill="${t.g}"/>`+bloom(x,y-44*k,style==='luxury'?9:6,(style==='luxury'?18:15)*k,t,rng(i+3));
 return s}
function strand(x1,y1,x2,y2,sag,n){let s=`<path d="M${x1} ${y1}Q${(x1+x2)/2} ${(y1+y2)/2+sag*2} ${x2} ${y2}" fill="none" stroke="#6d4a3a" stroke-width="1.5"/>`;
 for(let i=1;i<n;i++){const u=i/n,x=(1-u)*(1-u)*x1+2*(1-u)*u*(x1+x2)/2+u*u*x2,y=(1-u)*(1-u)*y1+2*(1-u)*u*((y1+y2)/2+sag*2)+u*u*y2;
  s+=`<circle cx="${f(x)}" cy="${f(y+5)}" r="10" fill="#ffd98a" opacity=".28"/><circle class="tw" style="animation-delay:${(i%7)*.4}s" cx="${f(x)}" cy="${f(y+5)}" r="3.4" fill="#fff3c4"/>`}
 return s}
/* o: {t:{c,f1,f2,g,l}, tent:'peak'|'bline'|'aframe'|'none', style, ex:Set, names, guests, day, bare, box} */
function scene(o){
 const t=o.t,id='rs'+(++UID),ex=o.ex||new Set(),st=o.style||'signature',tent=o.tent||'aframe',day=!!o.day,r=rng(11);
 const lux=st==='luxury',rich=st!=='classic';
 const has=k=>ex.has(k)||(lux&&['stage','chand','signage','thrones'].includes(k))||(rich&&k==='lights');
 let s=`<svg viewBox="${o.box||'0 0 1200 700'}" preserveAspectRatio="xMidYMax ${o.fit||'slice'}" role="img" aria-label="${esc(o.label||'Illustration of your event setup')}"><defs>
 <linearGradient id="${id}n" x1="0" y1="0" x2="0" y2="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#05283F"/><stop offset=".6" stop-color="#0B4F6C"/><stop offset="1" stop-color="#FF8A70"/></linearGradient>
 <linearGradient id="${id}d" x1="0" y1="0" x2="0" y2="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#6fc0ee"/><stop offset="1" stop-color="#e6f6f7"/></linearGradient>
 <linearGradient id="${id}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1d6"/><stop offset="1" stop-color="#ffc488"/></linearGradient>
 <radialGradient id="${id}h"><stop offset="0" stop-color="#ffd98a" stop-opacity=".65"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>
 <rect x="-900" y="-700" width="3000" height="1300" fill="url(#${id}${day?'d':'n'})"/>`;
 if(!day){for(let i=0;i<90;i++)s+=`<circle class="tw" style="animation-delay:${f(r()*3)}s" cx="${f(r()*2000-400)}" cy="${f(r()*420-100)}" r="${f(.8+r()*1.7)}" fill="#fff"/>`;
  s+=`<circle cx="1050" cy="120" r="90" fill="url(#${id}h)"/><circle cx="1050" cy="120" r="30" fill="#fff0cc"/>`}
 else s+=`<circle cx="1050" cy="120" r="40" fill="#ffe27a"/><g fill="#fff" opacity=".9"><ellipse cx="260" cy="130" rx="80" ry="22"/><ellipse cx="310" cy="112" rx="46" ry="26"/><ellipse cx="780" cy="80" rx="66" ry="18"/></g>`;
 const sx=day?'#2aa7b5':'#0b4a66';
 s+=`<rect x="-900" y="430" width="3000" height="125" fill="${sx}"/>`;
 const wr=rng(5);for(let i=0;i<60;i++){const x=wr()*1600-200,y=442+wr()*92;s+=`<path d="M${f(x)} ${f(y)}q9-6 18 0t18 0" fill="none" stroke="#fff" stroke-width="1.6" opacity="${day?'.55':'.22'}"/>`}
 s+=`<g transform="translate(150 438)" fill="${day?'#12344a':'#02121e'}"><path d="M-52 0h112q-16 24-58 22q-34-2-54-22z"/><path d="M0-4V-104q56 30 62 92z" fill="${day?'#fdf6ec':'#cfe6e4'}"/><path d="M0 0v-108" stroke="#5b3b22" stroke-width="4"/></g>`;
 s+=`<rect x="-900" y="545" width="3000" height="600" fill="${day?'#ecd4a4':'#5c5348'}"/><path d="M-900 545q75-10 150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>`;
 const palm=(x,k)=>`<g transform="translate(${x} 560) scale(${k})" fill="${day?'#2f7a45':'#16051a'}"><path d="M-7 0Q6-110-2-210L12-210Q22-110 9 0Z"/><path d="M4-210q-70-34-112 14q60-26 112-2q-34-62-92-52q60 4 90 48q-6-70 40-86q-26 36-34 84q36-52 96-34q-52 0-92 38q60-16 100 30q-52-30-108-26z"/></g>`;
 s+=palm(70,1.15)+palm(1155,1.3);
 if(o.bare){s+=`<g stroke="#b3935a" stroke-width="3">`;const gr=rng(21);for(let i=0;i<70;i++){const x=gr()*1200,y=565+gr()*125;s+=`<path d="M${f(x)} ${f(y)}l-4-9m4 9l1-12m-1 12l6-8"/>`}return s+'</g></svg>'}
 /* cover */
 const post=`<path d="M262 275v290M938 275v290" stroke="#e9dccd" stroke-width="12"/>`;
 if(tent==='none'){
  s+=`<path d="M262 565V262M938 565V262" stroke="#8a5a32" stroke-width="11"/>`;
  }else if(0){
  s+=`<rect x="180" y="150" width="840" height="415" fill="#f7e9dc"/><rect x="160" y="128" width="880" height="34" fill="#d9bfa8"/><rect x="180" y="500" width="840" height="65" fill="#c9a98f"/>`;
  [215,325,785,895].forEach(x=>s+=`<path d="M${x} 440V260q45-52 90 0v180z" fill="#0B5E73"/><path d="M${x+45} 232v208M${x} 330h90" stroke="#f7e9dc" stroke-width="5"/>`);
 }else if(tent==='peak'){
  [[250,483],[483,716],[716,950]].forEach(([a,b])=>{const m=(a+b)/2;s+=`<path d="M${a} 265Q${m-38} 225 ${m} 92Q${m+38} 225 ${b} 265Z" fill="#fff8f1"/><path d="M${m} 92V265" stroke="#e7d3c4" stroke-width="2"/><circle cx="${m}" cy="90" r="7" fill="${t.g}"/>`});
  s+=`<rect x="268" y="265" width="664" height="300" fill="url(#${id}i)"/><rect x="236" y="255" width="728" height="20" rx="4" fill="#fffaf5"/>`;
 }else{
  const apex=tent==='aframe'?70:150;
  s+=`<path d="M250 265L600 ${apex}L950 265Z" fill="#fff8f1"/><path d="M600 ${apex}L430 265M600 ${apex}L520 265M600 ${apex}V265M600 ${apex}L680 265M600 ${apex}L770 265" stroke="#e7d3c4" stroke-width="2" fill="none"/><rect x="268" y="265" width="664" height="300" fill="url(#${id}i)"/><rect x="236" y="255" width="728" height="20" rx="4" fill="#fffaf5"/><circle cx="600" cy="${apex-5}" r="8" fill="${t.g}"/>`;
 }
 if(tent!=='none'){for(let x=268;x<920;x+=66)s+=`<path d="M${x} 275q33 42 66 0z" fill="${t.f1}"/>`;
 s+=`<path d="M268 275h74Q312 420 282 440Q312 470 300 565h-32z" fill="${t.c}"/><path d="M932 275h-74Q888 420 918 440Q888 470 900 565h32z" fill="${t.c}"/><rect x="274" y="436" width="22" height="9" rx="4" fill="${t.g}"/><rect x="904" y="436" width="22" height="9" rx="4" fill="${t.g}"/>`;
}
 if(rich&&tent!=='none')s+=`<path d="M420 275L470 505H420ZM780 275L730 505H780Z" fill="${t.f1}" opacity=".35"/>`;
 if(has('lights'))s+=`<g opacity=".38"><path d="M330 565L360 330L420 565Z" fill="${t.f2}"/><path d="M870 565L840 330L780 565Z" fill="${t.f2}"/></g>`;
 if(tent!=='none')s+=post;
 /* backdrop + names */
 s+=`<path d="M452 505V385Q452 296 600 296Q748 296 748 385V505Z" fill="${t.c}"/><path d="M470 505V390Q470 316 600 316Q730 316 730 390V505Z" fill="none" stroke="${t.g}" stroke-width="5"/>`;
 if(has('stage'))s+=`<rect x="405" y="505" width="390" height="28" fill="${t.g}"/><rect x="392" y="530" width="416" height="15" fill="#7d4a14"/>`;
 s+=`<path d="M540 505v-30q0-12 12-12h96q12 0 12 12v30z" fill="#fff6ee"/>`;
 if(has('thrones'))s+=[520,656].map(x=>`<path d="M${x} 505v-62q12-26 24 0v62z" fill="${t.g}"/><rect x="${x+4}" y="480" width="16" height="22" rx="3" fill="#fff6ee"/>`).join('');
 s+=bloom(462,362,rich?15:7,32,t,rng(31))+bloom(444,446,rich?13:6,28,t,rng(32))+bloom(740,478,rich?12:6,28,t,rng(34));
 if(lux)s+=bloom(488,312,10,28,t,rng(33))+bloom(736,420,8,22,t,rng(35))+bloom(420,505,9,24,t,rng(36));
 const nm=String(o.names||'Mr & Mrs'),size=Math.max(26,Math.min(60,520/Math.max(8,nm.length)));
 s+=`<text class="${ex.has('neon')?'neon':'paint'}" x="600" y="408" text-anchor="middle" font-size="${f(size)}">${esc(nm)}</text>`;
 if(has('chand'))s+=[370,830].map(x=>`<path d="M${x} 275v52" stroke="${t.g}" stroke-width="2"/><circle cx="${x}" cy="340" r="42" fill="url(#${id}h)"/><path d="M${x-30} 328q30 30 60 0" fill="none" stroke="${t.g}" stroke-width="4"/>${[-30,-15,0,15,30].map(d=>`<circle cx="${x+d}" cy="${f(344-Math.abs(d)*.45)}" r="4" fill="#fff8d6"/><path d="M${x+d} ${f(350-Math.abs(d)*.45)}v13" stroke="#fff4c8" stroke-width="2"/>`).join('')}`).join('');
 if(ex.has('flower')){s+=`<rect x="782" y="350" width="98" height="140" rx="6" fill="#2f6b3f"/>`+bloom(831,390,22,22,t,rng(51))+bloom(831,450,20,22,t,rng(52))}
 if(ex.has('balloon')){const br=rng(61),cs=[t.c,t.f1,t.f2,t.g,'#fff'];for(let i=0;i<46;i++){const u=i/45,x=318+Math.sin(u*2.6)*34+u*86+(br()-.5)*30,y=545-u*250+(br()-.5)*26;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(10+br()*13)}" fill="${cs[(br()*cs.length)|0]}" stroke="#0000001f"/>`}}
 if(ex.has('sound'))s+=[372,806].map(x=>`<rect x="${x}" y="450" width="30" height="76" rx="4" fill="#1a1a1e"/><circle cx="${x+15}" cy="470" r="8" fill="#555"/><circle cx="${x+15}" cy="502" r="12" fill="#555"/>`).join('');
 /* floor */
 if(ex.has('dance')){s+=`<path d="M480 548H720L772 640H428Z" fill="#fdf3ea"/>`;for(let i=0;i<5;i++)for(let j=0;j<8;j++)if((i+j)%2){const y0=548+i*18.4,y1=y0+18.4,x=(y,c)=>480-(y-548)*.565+c*(240+(y-548)*1.13)/8;s+=`<path d="M${f(x(y0,j))} ${f(y0)}L${f(x(y0,j+1))} ${f(y0)}L${f(x(y1,j+1))} ${f(y1)}L${f(x(y1,j))} ${f(y1)}Z" fill="${t.c}" opacity=".85"/>`}
  s+=`<ellipse cx="600" cy="594" rx="56" ry="20" fill="#fff6ee" stroke="${t.g}" stroke-width="3"/><path d="M566 640H634L690 700H510Z" fill="${t.c}"/>`}
 else s+=`<path d="M566 545H634L704 700H496Z" fill="${t.c}"/><path d="M566 545L496 700M634 545L704 700" stroke="${t.g}" stroke-width="5"/>`;
 const pos=[[322,574,.94],[878,574,.94],[420,632,1.08],[780,632,1.08],[190,644,1.14],[1010,644,1.14],[362,512,.7],[838,512,.7]];
 const n=Math.max(2,Math.min(8,Math.round((o.guests||150)/30/2)*2));
 pos.slice(0,n).sort((a,b)=>a[1]-b[1]).forEach((p,i)=>s+=table(p[0],p[1],p[2],t,i,st));
 if(ex.has('lounge'))s+=[250,860].map(x=>`<path d="M${x} 692v-38q0-12 12-12h66q12 0 12 12v38z" fill="${t.f1}"/><rect x="${x-6}" y="668" width="102" height="24" rx="9" fill="${t.c}"/>`).join('');
 if(has('signage'))s+=`<path d="M508 690l16-84M572 690l-16-84" stroke="${t.g}" stroke-width="4"/><rect x="506" y="590" width="68" height="62" rx="4" fill="#fff6ee" stroke="${t.g}" stroke-width="3"/><text x="540" y="614" text-anchor="middle" font-size="13" fill="${t.c}" font-family="'Dancing Script',cursive">Welcome</text><path d="M520 626h40M526 636h28" stroke="${t.c}" stroke-width="2"/>`;
 if(ex.has('cake'))s+=`<rect x="656" y="618" width="52" height="30" rx="4" fill="#fff6ee"/><rect x="664" y="596" width="36" height="22" rx="4" fill="${t.f2}"/><rect x="672" y="580" width="20" height="16" rx="3" fill="#fff6ee"/><circle cx="682" cy="576" r="6" fill="${t.c}"/><path d="M646 650h72l-6 40h-60z" fill="${t.c}"/>`;
 if(ex.has('trad'))s+=[[238,560],[962,560]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="22" ry="26" fill="#a8612a"/><ellipse cx="${x}" cy="${y-30}" rx="10" ry="13" fill="#a8612a"/><path d="M${x-20} ${y-4}h40M${x-18} ${y+8}h36" stroke="#f2c05a" stroke-width="4"/>`).join('');
 if(ex.has('ceremony'))s+=`<path d="M92 646V520q52-80 104 0v126" fill="none" stroke="#fff6ee" stroke-width="8"/>`+bloom(108,510,10,20,t,rng(71))+bloom(180,506,10,20,t,rng(72));
 s+=[[548,580],[652,580],[522,636],[678,636]].filter(()=>!ex.has('dance')).map(p=>`<circle cx="${p[0]}" cy="${p[1]-14}" r="24" fill="url(#${id}h)"/><rect x="${p[0]-7}" y="${p[1]-24}" width="14" height="22" rx="3" fill="#ffe9a8" stroke="${t.g}" stroke-width="2.5"/>`).join('');
 s+=strand(250,272,950,272,22,30)+(rich?strand(268,300,932,300,30,26):'')+strand(600,tent==='peak'?95:tent==='aframe'?72:150,1130,330,26,20)+strand(600,tent==='peak'?95:tent==='aframe'?72:150,70,330,26,20);
 return s+'</svg>'}
return{scene}})();
