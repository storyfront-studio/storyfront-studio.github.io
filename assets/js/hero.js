/* Home hero: pause off screen, pointer parallax, lazy extra screens, and the swipe deck on phones. No libraries. */
(() => {
  const hero = document.querySelector('.hh');
  if (!hero) return;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // Animate only while the hero is on screen.
  new IntersectionObserver(es => es.forEach(e => hero.classList.toggle('live', e.isIntersecting)), { threshold: 0.05 }).observe(hero);

  // The extra screens inside each phone load after the page has finished, so the first paint stays light.
  const loadImg = i => { i.src = i.dataset.src; i.removeAttribute('data-src'); };
  const loadMore = () => hero.querySelectorAll('img[data-src]').forEach(i => { if (!i.offsetParent || i.closest('.dk')) return; loadImg(i); });
  addEventListener('load', () => setTimeout(loadMore, 200));
  addEventListener('resize', () => setTimeout(loadMore, 400));

  // Desktop: the phones lean toward the pointer.
  const fan = hero.querySelector('.hh-fanwrap');
  if (fan && !reduce) {
    hero.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = fan.getBoundingClientRect();
      fan.style.setProperty('--px', Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)).toFixed(3));
      fan.style.setProperty('--py', Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)).toFixed(3));
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { fan.style.setProperty('--px', 0); fan.style.setProperty('--py', 0); });
  }

  // Phones and tablets: the swipe deck.
  const deck = hero.querySelector('.hh-deck');
  if (!deck) return;
  const items = [...deck.querySelectorAll('.dk')];
  const dots = hero.querySelector('.hh-dots');
  const nameEl = hero.querySelector('.hh-cap b'), kindEl = hero.querySelector('.hh-cap span'), openEl = hero.querySelector('.hh-cap .btn');
  items.forEach(() => dots.appendChild(document.createElement('i')));
  let cur = -1, auto = !reduce;

  const setActive = i => {
    if (i === cur) return;
    cur = i;
    items.forEach((it, k) => it.classList.toggle('on', k === i));
    [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
    // Warm up the neighbours before the user gets there, so nothing decodes mid-swipe.
    [-2, -1, 0, 1, 2].forEach(d => {
      const it = items[(i + d + items.length) % items.length];
      it.querySelectorAll('img').forEach(im => { if (im.loading === 'lazy') im.loading = 'eager'; if (Math.abs(d) <= 1 && im.dataset.src) loadImg(im); });
    });
    nameEl.textContent = items[i].dataset.n;
    kindEl.textContent = items[i].dataset.k;
    openEl.href = items[i].dataset.u;
  };
  const update = () => {
    const c = deck.scrollLeft + deck.clientWidth / 2;
    let best = 0, bd = 1e9;
    items.forEach((it, i) => {
      const dist = (it.offsetLeft + it.offsetWidth / 2 - c) / it.offsetWidth, a = Math.min(Math.abs(dist), 1.7);
      it.style.transform = `perspective(900px) translate3d(0,0,${-a * 60}px) rotateY(${-dist * 14}deg) scale(${1 - a * 0.08})`;
      it.style.opacity = 1 - a * 0.3;
      if (Math.abs(dist) < bd) { bd = Math.abs(dist); best = i; }
    });
    setActive(best);
  };
  const go = i => {
    i = (i + items.length) % items.length;
    const it = items[i];
    // The wrap from the last phone back to the first jumps instead of sweeping past all six.
    const wrap = Math.abs(i - cur) > 1;
    deck.scrollTo({ left: it.offsetLeft + it.offsetWidth / 2 - deck.clientWidth / 2, behavior: reduce || wrap ? 'auto' : 'smooth' });
  };
  let ticking = false, idle = 0;
  deck.addEventListener('scroll', () => {
    deck.classList.add('moving'); clearTimeout(idle); idle = setTimeout(() => deck.classList.remove('moving'), 160);
    if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; update(); }); }
  }, { passive: true });
  deck.addEventListener('scrollend', () => { update(); deck.classList.remove('moving'); });
  addEventListener('resize', update);
  ['pointerdown', 'wheel', 'touchstart'].forEach(ev => deck.addEventListener(ev, () => { auto = false; }, { passive: true }));
  hero.querySelector('.hh-arr.p').onclick = () => { auto = false; go(cur - 1); };
  hero.querySelector('.hh-arr.n').onclick = () => { auto = false; go(cur + 1); };

  // Mouse drag on tablets with a mouse.
  let down = false, sx = 0, sl = 0, moved = false;
  deck.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { down = true; moved = false; sx = e.clientX; sl = deck.scrollLeft; deck.style.scrollSnapType = 'none'; } });
  addEventListener('pointermove', e => { if (down) { moved = moved || Math.abs(e.clientX - sx) > 5; deck.scrollLeft = sl - (e.clientX - sx); } });
  addEventListener('pointerup', () => { if (down) { down = false; deck.style.scrollSnapType = ''; go(cur); } });
  deck.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } });

  setInterval(() => { if (auto && hero.classList.contains('live') && deck.offsetParent) go(cur + 1); }, 3800);
  const first = () => { if (deck.offsetParent) { deck.scrollLeft = items[0].offsetLeft + items[0].offsetWidth / 2 - deck.clientWidth / 2; update(); } };
  first(); addEventListener('load', first); addEventListener('resize', () => { if (cur < 0) first(); });
})();
