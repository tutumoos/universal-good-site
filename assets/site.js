/* Universal Good — shared parts and motion for the HTML prototype */
(() => {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const body = document.body;
const page = body.dataset.page || '';
const X = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 1L15 15M15 1L1 15"/></svg>';
const PLUS = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0V12M0 6H12"/></svg>';
const MAIL = 'hallo@universalgood.de';
const SOCIAL = [['Instagram','https://www.instagram.com/universalgood.ikebana'],['TikTok','https://www.tiktok.com/@universalgoodikebana'],['YouTube','https://www.youtube.com/@universalgood.ikebana']];
const WORK = [['work.html','All work','work'],['vessel.html','Never the same vessel','vessel'],['stories.html','Stories told with flowers','stories'],['digital.html','Digital Ikebana','digital'],['one-flower.html','One flower, one world','one-flower']];
const cur = p => p === page ? ' aria-current="page"' : '';
const ext = ([n,u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`;

/* ---------- header, menu, footer, cards ---------- */
if (body.dataset.title !== undefined) {
  document.body.insertAdjacentHTML('afterbegin', `
  <a class="vh" href="#main">Skip to content</a>
  <header class="hdr"><span class="title"><span>${body.dataset.title}</span></span>
    <button class="menu-btn neu" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><i></i><i></i><i></i></button>
  </header>
  <div class="scrim" data-menu-close></div>
  <aside class="drawer" id="drawer" aria-label="Menu" tabindex="-1" inert>
    <nav>
      <div class="work-group${['vessel','stories','digital','one-flower'].includes(page)?' work-open':''}">
        <button class="big work-toggle" type="button" aria-expanded="false">Work <span class="tog" aria-hidden="true"></span></button>
        <div class="sub"><div>${WORK.map(([h,n,p])=>`<a href="${h}"${cur(p)}>${n}</a>`).join('')}</div></div>
      </div>
      <a class="big" href="services.html"${cur('services')}>Service</a>
      <a class="big" href="about.html"${cur('about')}>About</a>
      <a class="big" href="book.html"${cur('book')}>Book a visit</a>
      <button class="big" type="button" data-contact>Contact</button>
    </nav>
    <div class="foot">
      <div><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a><a href="mailto:${MAIL}" data-contact aria-haspopup="dialog">${MAIL}</a></div>
      <div>${SOCIAL.map(ext).join('')}</div>
    </div>
  </aside>`);
}
if (body.dataset.footer !== 'none' && body.dataset.title !== undefined) {
  document.querySelector('main').insertAdjacentHTML('beforeend', `
  <footer class="site">
    <span class="copy">©2026 Universal Good</span>
    <span class="social">${SOCIAL.map(ext).join('')}</span>
    <span class="legal"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a></span>
    <a class="mail" href="mailto:${MAIL}" data-contact aria-haspopup="dialog">${MAIL}</a>
  </footer>`);
}
document.body.insertAdjacentHTML('beforeend', `
<div class="overlay" id="contact" role="dialog" aria-modal="true" aria-labelledby="contact-h">
  <form class="card" novalidate>
    <button class="x" type="button" data-overlay-close aria-label="Close">${X}</button>
    <h2 id="contact-h">Contact</h2>
    <div class="field"><label for="c-mail">Your email</label><input id="c-mail" type="email" placeholder="you@shop.de" autocomplete="email" required></div>
    <label for="c-msg">Message</label><textarea id="c-msg" required></textarea>
    <p class="err" aria-live="polite"></p>
    <div class="actions"><small>or write to <a class="u" href="mailto:${MAIL}">${MAIL}</a></small><button class="btn neu" type="submit">Send message</button></div>
  </form>
</div>
<div class="overlay" id="reply" role="dialog" aria-modal="true" aria-labelledby="reply-h">
  <div class="card reply">
    <button class="x" type="button" data-overlay-close aria-label="Close">${X}</button>
    <h2 id="reply-h">Thank you.</h2>
    <p class="reply-text"></p>
  </div>
</div>`);
window.UG = { PLUS };

/* ---------- menu ---------- */
const btn = document.querySelector('.menu-btn'), drawer = document.getElementById('drawer');
function setMenu(open){
  if (!btn) return;
  body.classList.toggle('menu-open', open);
  btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  drawer.inert = !open;
  if (open) drawer.focus({preventScroll:true});
}
btn?.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
document.querySelector('[data-menu-close]')?.addEventListener('click', () => setMenu(false));
const wt = document.querySelector('.work-toggle');
wt?.addEventListener('click', () => {
  if (innerWidth >= 900) { location.href = 'work.html'; return; }
  const g = wt.parentElement, open = !g.classList.contains('work-open');
  g.classList.toggle('work-open', open); wt.setAttribute('aria-expanded', open);
});

/* ---------- overlays (contact card, sent replies) ---------- */
let lastFocus = null;
function openOverlay(id, text){
  const o = document.getElementById(id);
  document.querySelectorAll('.overlay.open').forEach(x => x.classList.remove('open'));
  if (text) o.querySelector('.reply-text').textContent = text;
  lastFocus = lastFocus || document.activeElement;
  o.classList.add('open');
  setTimeout(() => (o.querySelector('input,textarea') || o.querySelector('.x')).focus(), 50);
}
function closeOverlays(){
  document.querySelectorAll('.overlay.open').forEach(x => x.classList.remove('open'));
  lastFocus?.focus?.(); lastFocus = null;
}
window.UG.openOverlay = openOverlay;
document.addEventListener('click', e => {
  if (e.target.closest('[data-contact]')) { e.preventDefault(); setMenu(false); openOverlay('contact'); }
  if (e.target.closest('[data-overlay-close]')) closeOverlays();
  if (e.target.classList?.contains('overlay')) closeOverlays();      // click outside the card
});
addEventListener('keydown', e => { if (e.key === 'Escape') { closeOverlays(); setMenu(false); } });
document.querySelector('#contact form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, mail = f.querySelector('#c-mail'), msg = f.querySelector('#c-msg'), err = f.querySelector('.err');
  if (!mail.checkValidity()) { err.textContent = 'Please add an email address I can reply to.'; mail.focus(); return; }
  if (!msg.value.trim()) { err.textContent = 'Please write a short message.'; msg.focus(); return; }
  err.textContent = '';
  // Prototype: nothing is sent. The live site posts this to Web3Forms.
  f.reset();
  openOverlay('reply', 'Your message is sent. I’ll reply as soon as I can.');
});

/* Text has no motion. Photos stay on the grid (no drift). */

/* ---------- soft fade for single photos ---------- */
const fades = document.querySelectorAll('.fade');
if (reduce) fades.forEach(f => f.classList.add('in'));
else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.15}); fades.forEach(f => io.observe(f)); }

/* ---------- Work grid: entrance ----------
   Photos on screen at load float up softly, row by row, left to right. Photos further down simply wait. */
if (!reduce) {
  const vh = innerHeight;
  [...document.querySelectorAll('.wgrid > a')].forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top > vh) return;
    const row = (+el.style.gridRowStart || 1) - 1, col = (parseInt(el.style.gridColumnStart) || 1) - 1;
    el.style.animationDelay = (300 + row * 300 + col * 450) + 'ms';
    el.classList.add('rise-in');
    el.addEventListener('animationend', () => { el.classList.remove('rise-in'); el.style.animationDelay = ''; }, {once: true});
  });
}

/* ---------- Work grid only: Wind ----------
   Scrolling is the breeze: each photo leans a little from its base, like a stem.
   Faster scrolling leans more; when scrolling stops, a soft spring sways it back to straight.
   Every photo has its own stiffness and lean, so they never move in lockstep. */
const stems = [...document.querySelectorAll('.wgrid > a')];
if (stems.length && !reduce) {
  const plants = stems.map((el, i) => {
    const d = Math.abs(+el.dataset.drift || 24);           // reuse the old drift values for variety
    return { el, a: 0, v: 0,
      lean: 0.6 + (d % 17) / 17 * 0.8,                       // 0.6–1.4: how much this stem catches the wind
      k: 0.006 + (i * 37 % 11) / 11 * 0.006,                  // spring stiffness (low = slow, heavy sway); some stems slower than others
      damp: 0.965 };
  });
  let lastY = scrollY, wind = 0, running = false;
  const MAX = () => innerWidth < 900 ? 2.5 : 4;              // degrees
  const tick = () => {
    const y = scrollY, dy = y - lastY; lastY = y;
    // wind follows scroll speed, and dies down by itself when scrolling stops
    wind += (Math.max(-40, Math.min(40, dy)) - wind) * 0.15;
    wind *= 0.96;
    const max = MAX(), vh = innerHeight;
    let moving = Math.abs(wind) > 0.05;
    for (const p of plants) {
      const target = Math.max(-max, Math.min(max, -wind / 8 * max * p.lean));   // a gentle trackpad scroll (~8 px per frame) already gives the full lean
      p.v += (target - p.a) * p.k; p.v *= p.damp; p.a += p.v;
      if (Math.abs(p.v) > 0.002 || Math.abs(p.a) > 0.01) moving = true;
      const r = p.el.getBoundingClientRect();
      if (r.bottom > -100 && r.top < vh + 100) p.el.style.transform = `rotate(${p.a.toFixed(3)}deg)`;
    }
    if (moving) requestAnimationFrame(tick);
    else { running = false; plants.forEach(p => { p.a = p.v = 0; p.el.style.transform = ''; }); }
  };
  addEventListener('scroll', () => { if (!running) { running = true; lastY = scrollY - 0; requestAnimationFrame(tick); } }, {passive: true});
}

/* ---------- tap a photo to zoom in, tap again (or Esc) to zoom back ---------- */
const zoomables = [...document.querySelectorAll('main figure img')].filter(i => !i.closest('a'));
zoomables.forEach(img => {
  img.classList.add('zoomable'); img.tabIndex = 0; img.setAttribute('role', 'button');
  img.setAttribute('aria-label', 'Zoom in: ' + (img.alt || 'photo'));
});
let zoomEl = null;
const openZoom = img => {
  if (zoomEl) return;
  const r = img.getBoundingClientRect();
  const z = document.createElement('div'); z.className = 'zoom'; z.setAttribute('role', 'dialog'); z.setAttribute('aria-label', img.alt || 'Photo');
  z.innerHTML = '<img alt=""><button class="zx" type="button" aria-label="Zoom out">×</button>';
  const big = z.querySelector('img'); big.src = img.currentSrc || img.src; big.alt = img.alt;
  Object.assign(big.style, {left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px'});
  document.body.appendChild(z); zoomEl = z; z._from = img;
  // fit the whole photo on screen, with a small margin
  const ratio = (img.naturalWidth || r.width) / (img.naturalHeight || r.height);
  const pad = innerWidth < 900 ? 13 : 40, mw = innerWidth - pad * 2, mh = innerHeight - pad * 2;
  let w = mw, h = w / ratio; if (h > mh) { h = mh; w = h * ratio; }
  requestAnimationFrame(() => requestAnimationFrame(() => {
    z.classList.add('on');
    Object.assign(big.style, {left: (innerWidth - w) / 2 + 'px', top: (innerHeight - h) / 2 + 'px', width: w + 'px', height: h + 'px'});
  }));
  z.addEventListener('click', closeZoom);
  z.querySelector('.zx').focus({preventScroll: true});
};
const closeZoom = () => {
  const z = zoomEl; if (!z) return; zoomEl = null;
  const img = z._from, r = img.getBoundingClientRect(), big = z.querySelector('img');
  z.classList.remove('on');
  Object.assign(big.style, {left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px'});
  setTimeout(() => z.remove(), reduce ? 0 : 460);
  img.focus({preventScroll: true});
};
zoomables.forEach(img => {
  img.addEventListener('click', () => openZoom(img));
  img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openZoom(img); } });
});
addEventListener('keydown', e => { if (e.key === 'Escape') closeZoom(); });
addEventListener('scroll', () => { if (zoomEl) closeZoom(); }, {passive: true});
})();
