(()=>{
const $=(s,el=document)=>el.querySelector(s),$$=(s,el=document)=>[...el.querySelectorAll(s)];
const WA='254116246299',wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

const burger=$('.burger'),nav=$('.nav');
burger&&burger.addEventListener('click',()=>burger.setAttribute('aria-expanded',nav.classList.toggle('open')));
$$('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa||"Hi Storyfront, I just saw the Tumbawe Events concept on your portfolio. I'd like a website like this for my business."));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(el=>io.observe(el));

/* gallery filter + viewer */
const mas=$('.mas');
if(mas){
 $$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{$$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('button',mas).forEach(p=>p.hidden=b.dataset.filter!=='all'&&!p.dataset.cat.includes(b.dataset.filter))}));
 const lb=$('.lbx'),img=$('img',lb);let list=[],cur=0,last;
 const show=i=>{cur=(i+list.length)%list.length;const p=list[cur];img.src=p.dataset.full;img.alt=$('img',p).alt;$('.cap',lb).textContent=$('small',p).textContent;$('.n',lb).textContent=`${cur+1} of ${list.length}`};
 const close=()=>{lb.hidden=true;document.body.style.overflow='';last&&last.focus()};
 mas.addEventListener('click',e=>{const p=e.target.closest('button');if(!p)return;last=p;list=$$('button',mas).filter(x=>!x.hidden);show(list.indexOf(p));lb.hidden=false;document.body.style.overflow='hidden';$('.x',lb).focus()});
 $('.x',lb).onclick=close;$('.prev',lb).onclick=()=>show(cur-1);$('.next',lb).onclick=()=>show(cur+1);
 lb.addEventListener('click',e=>{if(e.target===lb)close()});
 addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
}

/* before and after: sweeps once by itself, then it's theirs to drag */
const ba=$('.ba');
if(ba&&typeof RS!=='undefined'){
 const t={c:'#009C94',f1:'#FF5A5F',f2:'#ffd9d2',g:'#FFC145',l:'#FDF6EC'},narrow=innerWidth<700,box=narrow?'300 20 600 680':'0 0 1200 700';
 $('.before',ba).innerHTML=RS.scene({t,bare:true,day:true,box,label:'A bare beach'});
 $('.after',ba).innerHTML=RS.scene({t,tent:'aframe',style:'luxury',ex:new Set(['neon','balloon','lounge','dance','flower']),names:'Mr & Mrs',guests:240,box,label:'The same beach set up for a wedding evening'});
 const i=$('input',ba),set=v=>{ba.style.setProperty('--cut',v+'%');i.value=v};
 let touched=false;i.addEventListener('input',()=>{touched=true;set(i.value)});
 set(still?45:92);
 if(!still){const o=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;o.disconnect();const t0=performance.now();
  const step=now=>{if(touched)return;const p=Math.min(1,(now-t0)/2600),k=1-Math.pow(1-p,3);set(92-k*(narrow?72:57));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)},{threshold:.5});o.observe(ba)}
}

/* home guest slider */
const hg=$('#homeg');
if(hg){const up=()=>{$('#homeout').textContent=hg.value;hg.style.setProperty('--f',((hg.value-30)/570*100)+'%');$('#homego').href='plan.html?g='+hg.value;$('#homefood').textContent='KSh '+(hg.value*1800).toLocaleString('en-US')};hg.addEventListener('input',up);up()}

/* hire list builder */
const items=$$('.item[data-price]');
if(items.length){
 const money=n=>'KSh '+n.toLocaleString('en-US');
 const upd=()=>{let tot=0;const lines=[],lis=[];
  items.forEach(it=>{const q=Math.max(0,Math.min(2000,parseInt($('input',it).value,10)||0)),n=it.dataset.name,p=+it.dataset.price;it.classList.toggle('on',q>0);
   if(q){tot+=q*p;lines.push(`• ${q} × ${n} (from ${money(q*p)})`);lis.push(`<li><span>${q} × ${n}</span><span>${money(q*p)}</span></li>`)}});
  $('#hlist').innerHTML=lis.join('')||'<li><span>Add items with the + buttons.</span></li>';
  $('#htotal').textContent=money(tot);
  $('#hsend').href=wa(lines.length?`Hi Storyfront! I just tried the hire list on the Tumbawe Events concept:\n\n${lines.join('\n')}\n\n*Starting total:* ${money(tot)}`:"Hi Storyfront, I just saw the Tumbawe Events concept. I'd like a website like this for my business.")};
 items.forEach(it=>{const i=$('input',it),step=+it.dataset.step||1;
  $('.minus',it).onclick=()=>{i.value=Math.max(0,(+i.value||0)-step);upd()};
  $('.plus',it).onclick=()=>{i.value=(+i.value||0)+step;upd()};
  i.addEventListener('input',upd)});
 upd();
}
})();
