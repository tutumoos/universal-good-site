/* Onboarding stem: one flowing line grows from just under the title down to [Enter], then sways gently.
   Its curve is random, so each visit draws a different one, but it always passes to the right of the
   "Floral design Berlin" line. Enter stays dim until the stem reaches it.
   With reduced motion the finished stem is drawn at once and stays still. */
(() => {
  const page = document.querySelector('.intro-page');
  if (!page) return;
  const brand = page.querySelector('.brand'), enter = page.querySelector('.enter'), subs = page.querySelectorAll('.sub');
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  cv.setAttribute('aria-hidden', 'true');
  page.prepend(cv);

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ink = getComputedStyle(document.documentElement).getPropertyValue('--fg').trim() || '#EDEDE8';
  const TAU = Math.PI * 2, N = 420;
  const GROW = 5200, DELAY = 300;     // ms
  const SWAY_HZ = .1;                 // one slow sway every ~10 s
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeInOut = t => .5 - Math.cos(Math.PI * t) / 2;

  // The shape: one to two S-bends, plus a smaller ripple, at random phases.
  const r = Math.random;
  const pick = () => ({ f: lerp(1.1, 1.8, r()), ph: r() * TAU, f2: lerp(3, 4.5, r()), ph2: r() * TAU,
                        side: r() < .5 ? -1 : 1, swayPh: r() * TAU });
  let shape = pick();

  let W, H, cx, y0, y1, amp, sway, start;
  function measure(){
    const dpr = devicePixelRatio || 1, p = page.getBoundingClientRect();
    W = p.width; H = p.height; cx = W / 2;
    y0 = brand.getBoundingClientRect().bottom - p.top + 4;                 // right under the title
    const e = enter.getBoundingClientRect();
    y1 = e.top - p.top + parseFloat(getComputedStyle(enter).paddingTop) - 4;   // right above the word Enter
    const phone = W < 900;
    amp = phone ? W * .34 : Math.min(W * .22, 320);   // how far the bends reach from the centre line
    sway = phone ? 7 : 12;
    // keep the stem clear of the tagline: where the stem crosses its height, it must pass to the right of it
    // and of the right-hand label too: there it must pass to the left of it
    const boxes = [...subs].map(el => el.getBoundingClientRect()).filter(r => r.width).map(r => ({
      top: r.top - p.top - 10, bot: r.bottom - p.top + 10,
      left: r.left - p.left - 24, right: r.right - p.left + 24, onLeft: r.left - p.left < W / 2 }));
    if (boxes.length){
      const clear = () => { for (let i = 0; i <= 60; i++){ const t = i / 60, y = lerp(y0, y1, t), sx = x(t, 0);
        for (const b of boxes) if (y >= b.top && y <= b.bot && (b.onLeft ? sx - sway < b.right : sx + sway > b.left)) return false; }
        return true; };
      for (let k = 0; k < 200 && !clear(); k++) shape = pick();
    }
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // x of the stem at height t (0 = title, 1 = Enter); the envelope pins both ends to the centre line
  // but lets the bends open out quickly, so they swing wide for most of the height
  function x(t, s){
    const ramp = u => { u = Math.min(1, u / .22); return u * u * (3 - 2 * u); };   // 0 → 1 over the first 22% of the height
    const env = ramp(t) * ramp(1 - t), { f, ph, f2, ph2, side, swayPh } = shape;
    const curve = .85 * Math.sin(TAU * f * t * .5 + ph) + .15 * Math.sin(TAU * f2 * t * .5 + ph2);
    return cx + side * amp * env * curve + sway * Math.sin(Math.PI * t) * Math.sin(TAU * SWAY_HZ * s + swayPh + t * 2.2);
  }
  // thick under the title, thinning toward Enter, with a slight swell in the upper third
  const width = t => .8 + 2.1 * Math.pow(1 - t, 1.2) + .7 * Math.sin(Math.PI * Math.min(1, t * 1.6));

  function draw(grown, s){
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = ink; ctx.lineCap = 'round';
    const last = grown * (N - 1);
    for (let i = 0; i < last; i++){
      const t = i / (N - 1), t2 = Math.min(i + 1, last) / (N - 1);
      ctx.lineWidth = width(t);
      ctx.beginPath(); ctx.moveTo(x(t, s), lerp(y0, y1, t)); ctx.lineTo(x(t2, s), lerp(y0, y1, t2)); ctx.stroke();
    }
  }

  function frame(now){
    const ms = now - start, grown = easeInOut(Math.min(1, Math.max(0, (ms - DELAY) / GROW)));
    draw(grown, ms / 1000);
    if (grown === 1) enter.classList.remove('waiting');
    requestAnimationFrame(frame);
  }

  let resizeTimer;
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { measure(); if (still) draw(1, 0); }, 100); });

  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    measure();
    if (still) { draw(1, 0); return; }
    enter.classList.add('waiting');
    start = performance.now();
    requestAnimationFrame(frame);
  });
})();
