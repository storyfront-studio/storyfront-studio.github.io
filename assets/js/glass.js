/* Liquid Glass behaviour:
   - the glass lights up where the pointer is (and where a finger lands)
   - on phones, an iOS-style floating tab bar with a sliding selection pill, which shrinks while scrolling down */
(() => {
  const root = document.documentElement;
  const GLASS = '.case,.mini a,.steps li,.pkg,.faq details,.decisions li,.metrics div,.next a,.concept-note,.check,.why div,.hdr .wrap,.btn,.lg-tabs,.hh-chip,.hh-cap,.hh-arr,.ia-pk,.ia-steps li,.ia-id,.ia-rep';

  // Pointer glow: each glass surface reads --mx/--my for its highlight.
  const light = e => {
    const el = e.target.closest && e.target.closest(GLASS);
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  addEventListener('pointermove', light, { passive: true });
  addEventListener('pointerdown', light, { passive: true });

  // Phone dock, built from the header's own links so it always matches the page.
  const icons = {
    home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
    work: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
    packages: '<path d="M3 12V4h8l9 9-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/>',
    how: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    about: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
  };
  const want = [['home', 'Home'], ['work', 'Work'], ['packages', 'Packages'], ['how', 'How'], ['about', 'About']];
  const navLinks = [...document.querySelectorAll('.nav a:not(.btn)')];
  const wa = document.querySelector('.nav .btn-wa');
  const items = want.map(([k, label]) => {
    const a = navLinks.find(x => x.dataset.k === k);
    return a && { k, href: a.getAttribute('href'), label };
  }).filter(Boolean);
  if (items.length && wa) {
    const dock = document.createElement('div');
    dock.className = 'lg-dock';
    dock.innerHTML = `<nav class="lg-tabs lq-rim" aria-label="Sections"><span class="lg-pill" aria-hidden="true"></span>${items.map(i =>
      `<a href="${i.href}" data-k="${i.k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[i.k]}</svg><span>${i.label}</span></a>`).join('')}</nav>
      <a class="lg-wa lq-rim" href="${wa.getAttribute('href')}" target="_blank" rel="noopener" aria-label="Message Storyfront on WhatsApp">${wa.querySelector('svg').outerHTML}</a>`;
    document.body.appendChild(dock);
    const tabs = [...dock.querySelectorAll('.lg-tabs a')];
    const pill = dock.querySelector('.lg-pill');
    const select = k => {
      const i = Math.max(0, tabs.findIndex(t => t.dataset.k === k));
      tabs.forEach((t, j) => t.classList.toggle('on', j === i));
      pill.style.transform = `translateX(${i * 100}%)`;
    };
    const page = document.body.dataset.page;
    const current = page === 'check' ? 'packages' : page;
    select(current);
    if (!items.some(i => i.k === current)) pill.style.opacity = 0;
    tabs.forEach(t => t.addEventListener('click', () => select(t.dataset.k)));
    let lastY = scrollY;
    addEventListener('scroll', () => {
      const y = scrollY;
      if (Math.abs(y - lastY) > 6) { dock.classList.toggle('small', y > lastY && y > 200); lastY = y; }
    }, { passive: true });
  }
})();
