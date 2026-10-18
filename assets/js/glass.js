/* Liquid Glass behaviour:
   - the glass lights up where the pointer is (and where a finger lands)
   - on phones, an iOS-style floating tab bar with a sliding selection pill, which shrinks while scrolling down */
(() => {
  const root = document.documentElement;
  const GLASS = '.case,.mini a,.steps li,.pkg,.faq details,.decisions li,.metrics div,.next a,.concept-note,.check,.why div,.hdr .wrap,.btn,.lg-tabs';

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
    work: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
    packages: '<path d="M3 12V4h8l9 9-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/>',
    how: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    faq: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 .8-1 1.5v.4"/><circle cx="12" cy="17" r=".6"/>',
  };
  const want = [['work', 'Work'], ['packages', 'Packages'], ['how', 'How it works'], ['faq', 'FAQ']];
  const navLinks = [...document.querySelectorAll('.nav a:not(.btn)')];
  const wa = document.querySelector('.nav .btn-wa');
  const items = want.map(([k, label]) => {
    const a = navLinks.find(x => x.textContent.trim() === label);
    return a && { k, href: a.getAttribute('href'), label: label === 'How it works' ? 'How' : label };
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
    // Which section is on screen decides the selected tab (home page only; case pages keep "Work").
    const sections = items.map(i => document.getElementById(i.k)).filter(Boolean);
    if (sections.length) {
      const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && select(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
      sections.forEach(s => io.observe(s));
    }
    select('work');
    tabs.forEach(t => t.addEventListener('click', () => select(t.dataset.k)));
    let lastY = scrollY;
    addEventListener('scroll', () => {
      const y = scrollY;
      if (Math.abs(y - lastY) > 6) { dock.classList.toggle('small', y > lastY && y > 200); lastY = y; }
    }, { passive: true });
  }
})();
