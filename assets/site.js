/* Universal Good — shared parts and motion for the HTML prototype */
(() => {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const body = document.body;
const page = body.dataset.page || '';
/* ---------- language ----------
   English pages sit at the root, German ones in de/ with the same file names. Impressum and Datenschutz
   exist once, at the root: German pages link to them with ?lang=de, which keeps the menu German there. */
const LEGAL = page === 'impressum' || page === 'datenschutz';
const DE = document.documentElement.lang === 'de' || (LEGAL && new URLSearchParams(location.search).get('lang') === 'de');
const NAV = DE && LEGAL ? 'de/' : '';                        // from this page to the pages in its language
const legal = f => (DE && !LEGAL ? '../' : '') + f + (DE ? '?lang=de' : '');
const FILE = location.pathname.split('/').pop() || 'index.html';
const OTHER = LEGAL ? FILE + (DE ? '' : '?lang=de') : DE ? (FILE === 'index.html' ? '../' : '../' + FILE) : (FILE === 'index.html' ? 'de/' : 'de/' + FILE);
const LANG = `<span class="lang">${DE ? `<span aria-current="true">DE</span> / <a href="${OTHER}" lang="en" hreflang="en" aria-label="English version">EN</a>` : `<a href="${OTHER}" lang="de" hreflang="de" aria-label="Deutsche Version">DE</a> / <span aria-current="true">EN</span>`}</span>`;
const T = DE ? {
  allWork:'Alle Arbeiten', vessel:'Nie dasselbe Gefäß', stories:'Geschichten in Blumen', digital:'Digitales Ikebana', one:'Eine Blume, eine Welt',
  skip:'Zum Inhalt springen', open:'Menü öffnen', shut:'Menü schließen', menu:'Menü',
  work:'Arbeiten', service:'Service', about:'Über mich', journal:'Journal', book:'Besuch buchen', contact:'Kontakt',
  close:'Schließen', mail:'Deine E-Mail', mailEx:'du@laden.de', msg:'Nachricht', or:'oder schreib an', send:'Nachricht senden', sending:'Wird gesendet …',
  thanks:'Danke dir.', needMail:'Bitte gib eine E-Mail-Adresse an, unter der ich dir antworten kann.', needMsg:'Bitte schreib eine kurze Nachricht.',
  sent:'Deine Nachricht ist angekommen. Ich melde mich so bald wie möglich.', fail:`Das hat leider nicht geklappt. Bitte schreib an hallo@universalgood.de.`,
  beta:'Betatest', betaText:'Gib deine E-Mail-Adresse an, und ich schicke dir eine Einladung, sobald der Test beginnt. Du brauchst ein iPhone.', betaSend:'Anmelden',
  betaNews:'Schick mir auch den Newsletter mit Neuigkeiten von Second Blossom und Universal Good. Abmelden geht jederzeit.',
  betaSent:'Du stehst auf der Liste. Ich schreibe dir, sobald der Test beginnt.',
  zoomIn:'Vergrößern: ', zoomOut:'Verkleinern', photo:'Foto',
  ikebana:'Ikebana', app:'App', gen:'Generative Kunst'
} : {
  allWork:'All work', vessel:'A Study in Possibilities', stories:'Botanical storytelling', digital:'Digital Ikebana', one:'One flower, one world',
  skip:'Skip to content', open:'Open menu', shut:'Close menu', menu:'Menu',
  work:'Work', service:'Service', about:'About', journal:'Journal', book:'Book a visit', contact:'Contact',
  close:'Close', mail:'Your email', mailEx:'you@shop.de', msg:'Message', or:'or write to', send:'Send message', sending:'Sending…',
  thanks:'Thank you.', needMail:'Please add an email address I can reply to.', needMsg:'Please write a short message.',
  sent:'Your message is sent. I’ll reply as soon as I can.', fail:`Sorry, that didn’t go through. Please write to hallo@universalgood.de.`,
  beta:'Beta test', betaText:'Leave your email and I will send you an invitation when the test starts. You need an iPhone.', betaSend:'Sign up',
  betaNews:'Also send me the newsletter, with news from Second Blossom and Universal Good. You can stop it at any time.',
  betaSent:'You are on the list. I will write to you when the test starts.',
  zoomIn:'Zoom in: ', zoomOut:'Zoom out', photo:'Photo',
  ikebana:'Ikebana', app:'App', gen:'Generative art'
};
const WORK = [[T.ikebana,[['vessel.html',T.vessel,'vessel'],['stories.html',T.stories,'stories'],['one-flower.html',T.one,'one-flower']]],
  [T.app,[['second-blossom.html','Second Blossom','app']]],
  [T.gen,[['digitalikebana.html','Async','digital']]]];
const X = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 1L15 15M15 1L1 15"/></svg>';
const PLUS = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0V12M0 6H12"/></svg>';
const MAIL = 'hallo@universalgood.de';
/* Web3Forms access key: all forms email to MAIL through it. The key is public by design: it can only
   send to the inbox it was made for. Until it is filled in, all forms say they could not send. */
const FORM_KEY = 'cd9f4167-04b8-40bc-9116-8faf61831a75';
const SOCIAL = [['Instagram','https://www.instagram.com/universalgood.ikebana'],['TikTok','https://www.tiktok.com/@universalgoodikebana'],['YouTube','https://www.youtube.com/@universalgood.ikebana']];
const cur = p => p === page ? ' aria-current="page"' : '';
const inWork = page === 'work' || WORK.some(([,ps]) => ps.some(([,,p]) => p === page));   // underlines Work in the menu
const ext = ([n,u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`;

/* ---------- header, menu, footer, cards ---------- */
if (body.dataset.title !== undefined) {
  document.body.insertAdjacentHTML('afterbegin', `
  <a class="vh" href="#main">${T.skip}</a>
  <header class="hdr"><span class="title"><span>${body.dataset.title}</span></span>${LANG}
    <button class="menu-btn neu" type="button" aria-label="${T.open}" aria-expanded="false" aria-controls="drawer"><i></i><i></i><i></i></button>
  </header>
  <div class="scrim" data-menu-close></div>
  <aside class="drawer" id="drawer" aria-label="${T.menu}" tabindex="-1" inert>
    <nav>
      <button class="big wtog" type="button" aria-expanded="false" aria-controls="wsec"><span${inWork ? ' class="on"' : ''}>${T.work}</span><i aria-hidden="true"></i></button>
      <div class="wsec" id="wsec"><div><div class="wrow"><a href="${NAV}work.html"${cur('work')}>${T.allWork}</a></div>${WORK.map(([c,ps])=>`<div class="wrow"><span class="cat">${c}</span><div>${ps.map(([h,n,p])=>`<a href="${NAV}${h}"${cur(p)}>${n}</a>`).join('')}</div></div>`).join('')}</div></div>
      <a class="big" href="${NAV}journal.html"${cur('journal')}>${T.journal}</a>
      <a class="big part" href="${NAV}services.html"${cur('services')}>${T.service}</a>
      <a class="big" href="${NAV}book.html"${cur('book')}>${T.book}</a>
      <a class="big" href="${NAV}about.html"${cur('about')}>${T.about}</a>
      <button class="big" type="button" data-contact>${T.contact}</button>
    </nav>
    <div class="foot">
      <div><a href="${legal('impressum.html')}">Impressum</a><a href="${legal('datenschutz.html')}">Datenschutz</a><a href="mailto:${MAIL}" data-contact aria-haspopup="dialog">${MAIL}</a></div>
      <div>${SOCIAL.map(ext).join('')}</div>
    </div>
  </aside>`);
}
if (body.dataset.footer !== 'none' && body.dataset.title !== undefined) {
  document.querySelector('main').insertAdjacentHTML('beforeend', `
  <footer class="site">
    <span class="copy">©2027 Universal Good</span>
    <span class="social">${SOCIAL.map(ext).join('')}</span>
    <span class="legal"><a href="${legal('impressum.html')}">Impressum</a><a href="${legal('datenschutz.html')}">Datenschutz</a></span>
    <a class="mail" href="mailto:${MAIL}" data-contact aria-haspopup="dialog">${MAIL}</a>
  </footer>`);
}
document.body.insertAdjacentHTML('beforeend', `
<div class="overlay" id="contact" role="dialog" aria-modal="true" aria-labelledby="contact-h">
  <form class="card" novalidate>
    <button class="x" type="button" data-overlay-close aria-label="${T.close}">${X}</button>
    <h2 id="contact-h">${T.contact}</h2>
    <div class="field"><label for="c-mail">${T.mail}</label><input id="c-mail" type="email" placeholder="${T.mailEx}" autocomplete="email" required></div>
    <label for="c-msg">${T.msg}</label><textarea id="c-msg" required></textarea>
    <input class="vh" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="err" aria-live="polite"></p>
    <div class="actions"><small>${T.or} <a class="u" href="mailto:${MAIL}">${MAIL}</a></small><button class="btn neu" type="submit">${T.send}</button></div>
  </form>
</div>
<div class="overlay" id="reply" role="dialog" aria-modal="true" aria-labelledby="reply-h">
  <div class="card reply">
    <button class="x" type="button" data-overlay-close aria-label="${T.close}">${X}</button>
    <h2 id="reply-h">${T.thanks}</h2>
    <p class="reply-text"></p>
  </div>
</div>`);
/* beta test sign-up, only on a page with a [data-beta] button (Second Blossom) */
if (document.querySelector('[data-beta]')) document.body.insertAdjacentHTML('beforeend', `
<div class="overlay" id="beta" role="dialog" aria-modal="true" aria-labelledby="beta-h">
  <form class="card" novalidate>
    <button class="x" type="button" data-overlay-close aria-label="${T.close}">${X}</button>
    <h2 id="beta-h">${T.beta}</h2>
    <p class="lead">${T.betaText}</p>
    <div class="field"><label for="beta-mail">${T.mail}</label><input id="beta-mail" type="email" placeholder="${T.mailEx}" autocomplete="email" required></div>
    <label class="tick"><input type="checkbox" name="news"><span>${T.betaNews}</span></label>
    <input class="vh" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="err" aria-live="polite"></p>
    <div class="actions"><small><a class="u" href="${legal('datenschutz.html')}">Datenschutz</a></small><button class="btn neu" type="submit">${T.betaSend}</button></div>
  </form>
</div>`);
if (page === 'home') document.querySelector('.intro-page').insertAdjacentHTML('beforeend', LANG);
window.UG = { PLUS, MAIL, DE };

/* ---------- sending forms (Web3Forms emails each one to MAIL) ----------
   Resolves when the message is delivered; throws if it is not, so a form never says "sent" falsely. */
async function send(subject, fields){
  if (!FORM_KEY) throw new Error('No Web3Forms access key yet');
  const r = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {'Content-Type': 'application/json', Accept: 'application/json'},
    body: JSON.stringify({access_key: FORM_KEY, subject, from_name: 'universalgood.de', ...fields})
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.success) throw new Error(j.message || `Send failed (${r.status})`);
}
window.UG.send = send;

/* ---------- menu ---------- */
const btn = document.querySelector('.menu-btn'), drawer = document.getElementById('drawer');
function setMenu(open){
  if (!btn) return;
  body.classList.toggle('menu-open', open);
  btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? T.shut : T.open);
  drawer.inert = !open;
  if (open) drawer.focus({preventScroll:true});
}
btn?.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
document.querySelector('.wtog')?.addEventListener('click', e => {   // Work: opens and closes its list
  const t = e.currentTarget;
  t.setAttribute('aria-expanded', t.getAttribute('aria-expanded') !== 'true');
});
document.querySelector('[data-menu-close]')?.addEventListener('click', () => setMenu(false));

/* ---------- Work: the big name at the top; the header shows it small once it has scrolled away ---------- */
const big = document.querySelector('.wk-big');
if (big) new IntersectionObserver(([e]) => body.classList.toggle('wk-scrolled', !e.isIntersecting), {rootMargin:'-64px 0px 0px 0px'}).observe(big);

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
  if (e.target.closest('[data-beta]')) { e.preventDefault(); openOverlay('beta'); }
  if (e.target.closest('[data-overlay-close]')) closeOverlays();
  if (e.target.classList?.contains('overlay')) closeOverlays();      // click outside the card
});
addEventListener('keydown', e => { if (e.key === 'Escape') { closeOverlays(); setMenu(false); } });
/* The contact card and the beta card send the same way; the beta card has no message field. */
function wireForm(f, subject, sentText){
  if (!f) return;
  const mail = f.querySelector('[type=email]'), msg = f.querySelector('textarea'), err = f.querySelector('.err');
  const sendBtn = f.querySelector('[type=submit]'), trap = f.querySelector('[name=botcheck]'), news = f.querySelector('[name=news]'), label = sendBtn.textContent;
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if (!mail.checkValidity()) { err.textContent = T.needMail; mail.focus(); return; }
    if (msg && !msg.value.trim()) { err.textContent = T.needMsg; msg.focus(); return; }
    err.textContent = '';
    sendBtn.disabled = true; sendBtn.textContent = T.sending;
    try {
      // a bot that ticks the hidden box gets the thank-you but nothing is sent
      if (!trap.checked) await send(subject + (DE ? ' (German page)' : ''), {email: mail.value.trim(), message: msg ? msg.value.trim() : 'Please invite me to the beta test.', ...(news && {newsletter: news.checked ? 'Yes' : 'No'})});
      f.reset();
      openOverlay('reply', sentText);
    } catch {
      err.textContent = T.fail;
    } finally {
      sendBtn.disabled = false; sendBtn.textContent = label;
    }
  });
}
wireForm(document.querySelector('#contact form'), 'Message from universalgood.de', T.sent);
wireForm(document.querySelector('#beta form'), 'Second Blossom beta test', T.betaSent);

/* Text has no motion. Photos stay on the grid (no drift). */

/* ---------- arriving from the Work grid: start at the photo that was clicked ----------
   work.html links each photo to its detail page with the photo's file name as the hash
   (vessel.html#comparison-02). Open the page with that photo in view, centred below the header,
   or top-aligned if it is taller than the screen. Only on a fresh visit: reload and Back keep the
   browser's own scroll position, and anything the visitor does first wins. */
{
  const name = decodeURIComponent(location.hash.slice(1));
  const img = /^[\w-]+$/.test(name) && document.querySelector(`main img[src*="img/${name}."]`);
  const nav = performance.getEntriesByType('navigation')[0];
  if (img && (!nav || nav.type === 'navigate')) {
    img.loading = 'eager';
    const target = img.closest('figure') || img;
    let moved = false;
    const stop = () => { moved = true; };
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(t => addEventListener(t, stop, { once: true, passive: true }));
    const place = () => {
      if (moved) return;
      const hdr = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr')) || 0;
      const r = target.getBoundingClientRect(), room = innerHeight - hdr;
      scrollTo(0, Math.max(0, scrollY + r.top - hdr - Math.max(16, (room - r.height) / 2)));
    };
    place();
    document.fonts?.ready.then(place);           // text above may change height once the fonts arrive
    addEventListener('load', place, { once: true });
  }
}

/* ---------- soft fade for single photos ---------- */
const fades = document.querySelectorAll('.fade');
if (reduce) fades.forEach(f => f.classList.add('in'));
if (reduce) document.querySelectorAll('.sb video, .wk video').forEach(v => { v.autoplay = false; v.pause(); v.controls = true; });   // app film: still until asked
else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.15}); fades.forEach(f => io.observe(f)); }

/* ---------- Work grid on phone: a photo left alone in its row spans both columns ----------
   The phone grid has 2 columns and fills them in order. A wide photo needs a whole row, so a single
   photo just before it, or an odd one at the end, would sit alone. Mark those .solo; site.css makes
   them full width on phone. On desktop (7 columns) the class does nothing. */
{
  let col = 0, prev = null;
  for (const el of document.querySelectorAll('.wgrid > a')) {
    if (el.classList.contains('wide')) { if (col === 1) prev.classList.add('solo'); col = 0; }
    else col = 1 - col;
    prev = el;
  }
  if (col === 1) prev.classList.add('solo');
}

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
  img.setAttribute('aria-label', T.zoomIn + (img.alt || T.photo));
});
let zoomEl = null;
const openZoom = img => {
  if (zoomEl) return;
  const r = img.getBoundingClientRect();
  const z = document.createElement('div'); z.className = 'zoom'; z.setAttribute('role', 'dialog'); z.setAttribute('aria-label', img.alt || T.photo);
  z.innerHTML = `<img alt=""><button class="zx" type="button" aria-label="${T.zoomOut}">×</button>`;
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
