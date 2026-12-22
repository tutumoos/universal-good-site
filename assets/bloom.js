/* Onboarding flower: a pale pressed-flower silhouette on black. It roots just above the name at the foot of
   the page, its crooked stem climbs to [Enter], then the head swells until it almost touches the word and the petals fall open one by one. After that it sways.
   With reduced motion the open flower is drawn at once and stays still. */
(() => {
  const page = document.querySelector('.intro-page');
  if (!page) return;
  const brand = page.querySelector('.brand'), enter = page.querySelector('.enter');
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  cv.setAttribute('aria-hidden', 'true');
  page.prepend(cv);

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ink = getComputedStyle(document.documentElement).getPropertyValue('--fg').trim() || '#EDEDE8';
  const DELAY = 300, GROW = 5200, BLOOM = 2600;   // ms: pause, stem, opening
  const TAU = Math.PI * 2, N = 260;
  const clamp = v => Math.min(1, Math.max(0, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => .5 - Math.cos(Math.PI * clamp(t)) / 2;
  const out = t => 1 - Math.pow(1 - clamp(t), 3);
  // fixed roughness, so edges look cut from paper and never flicker
  const rough = i => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };

  const soft = x => { const i = Math.floor(x), u = x - i, k = u * u * (3 - 2 * u); return lerp(rough(i), rough(i + 1), k); };   // the same, in smooth swells

  // stem: sideways offset (share of the stem's height) from the root (0) to the head (1), evenly spaced
  const BEND = [.03, .012, .03, .004, -.034, -.07, -.098, -.082, -.046, -.03, -.012, 0];
  // petals: place on the rim (-1 left … 1 right), final angle (0 right, 90 down, 180 left), length, width, turn to open
  const PETALS = [[-.95, 176, .86, .34, 1], [-.72, 128, .82, .32, 4], [-.42, 108, .9, .33, 0], [-.1, 95, .74, .32, 6],
                  [.2, 80, .9, .3, 3], [.55, 68, .8, .3, 7], [.8, 40, 1.06, .31, 2], [.95, -3, 1.02, .23, 5]];

  let W, H, cx, yRoot, yTip, head, swing, start;
  function measure(){
    const dpr = devicePixelRatio || 1, p = page.getBoundingClientRect();
    W = p.width; H = p.height; cx = W / 2;
    head = Math.min(H * .062, W * .13);
    yRoot = brand.getBoundingClientRect().top - p.top - 14 - head * .2;
    // foot of the head: its dome (.8 of the head) stops a hair below the word
    yTip = enter.getBoundingClientRect().bottom - p.top - parseFloat(getComputedStyle(enter).paddingBottom) + 3 + head * .8;
    // narrow screens: the bow to the left stays 24px clear of the "Floral design Berlin" label
    const sub = page.querySelector('.sub:not(.sub-r)'), room = sub ? cx - (sub.getBoundingClientRect().right - p.left) - 24 : cx;
    const h = yRoot - yTip;
    swing = h * clamp(room / (h * -Math.min(...BEND)));
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function bend(t){   // smooth curve through BEND
    const n = BEND.length - 1, f = clamp(t) * n, i = Math.min(n - 1, Math.floor(f)), u = f - i;
    const a = BEND[Math.max(0, i - 1)], b = BEND[i], c = BEND[i + 1], d = BEND[Math.min(n, i + 2)];
    return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
  }
  const point = (t, s) => {   // rooted at the foot: the sway grows with the height
    const h = yRoot - yTip;
    return [cx + bend(t) * swing + h * .014 * t * t * Math.sin(TAU * .09 * s + t * 1.4), yRoot - h * t];
  };
  const angle = (t, s) => { const a = point(Math.max(0, t - .02), s), b = point(t, s); return Math.atan2(b[0] - a[0], a[1] - b[1]); };
  // thick at the root, thin above, a little fuller again under the head
  const half = t => head * (.026 + .07 * Math.pow(clamp(1 - t / .17), .7) * (1 + .3 * soft(t * 70)) + .012 * clamp((t - .9) / .1))
    * Math.pow(clamp((t + .002) / .03), .6);   // the root itself runs out to a point

  function stem(g, s){
    const L = [], R = [];
    for (let i = 0; i <= N; i++){
      const t = i / N * g, k = Math.round(t * N), a = angle(Math.max(t, .02), s), [x, y] = point(t, s);
      const w = half(t) * clamp((g - t) / .03 + .35);
      const wl = w * (1 + .22 * soft(k * .4)), wr = w * (1 + .22 * soft(k * .4 + 999));
      L.push([x - Math.cos(a) * wl, y - Math.sin(a) * wl]); R.push([x + Math.cos(a) * wr, y + Math.sin(a) * wr]);
    }
    ctx.beginPath();
    L.concat(R.reverse()).forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath(); ctx.fill();
  }

  function petal([rim, deg, len, wid, turn], b, s, i){
    const k = out((b - .12 - turn * .075) / .36);
    if (k <= 0) return;
    const settle = 1.6 * Math.sin(TAU * .13 * s + i * 1.7) * k;            // barely stirs once open
    const shut = 270 + rim * 16, a = lerp(shut < deg + 180 ? shut : shut - 360, deg, k) + settle;
    const l = head * len * lerp(.35, 1, k), w = head * wid * lerp(.4, 1, k) / 2;
    ctx.save();
    ctx.translate(rim * head * .4, -head * .04); ctx.rotate(a * Math.PI / 180);
    ctx.beginPath(); ctx.moveTo(0, -w * .35);
    ctx.bezierCurveTo(l * .3, -w * 1.1, l * .75, -w * 1.25, l * .96, -w * .4);
    ctx.lineTo(l * (.93 + .03 * rough(i)), -w * .05);                      // small notch at the tip
    ctx.lineTo(l, w * .3);
    ctx.bezierCurveTo(l * .8, w * 1.15, l * .3, w * 1.05, 0, w * .35);
    ctx.closePath(); ctx.fill(); ctx.restore();
  }

  function flower(g, b, s){
    const [x, y] = point(g, s), size = lerp(.1, .34, clamp(g * 1.1)) + (1 - .34) * out(b / .5);
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle(g, s) * .6);
    // the domed centre: a bud while the stem climbs
    const rx = head * .46 * size, ry = head * .78 * size, M = 56;
    ctx.beginPath();
    for (let i = 0; i <= M; i++){
      const a = Math.PI + Math.PI * i / M, j = 1 + .03 * rough(i + 40);
      ctx.lineTo(Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), .72) * rx * j, Math.sin(a) * ry * j);
    }
    ctx.quadraticCurveTo(rx * .7, ry * .24, 0, ry * .26);
    ctx.quadraticCurveTo(-rx * .7, ry * .24, -rx, 0);
    ctx.closePath(); ctx.fill();
    PETALS.forEach((p, i) => petal(p, b, s, i));
    ctx.restore();
  }

  function draw(g, b, s){
    ctx.clearRect(0, 0, W, H);
    if (g <= 0) return;
    ctx.fillStyle = ink;
    stem(g, s); flower(g, b, s);
  }
  function frame(now){
    const ms = now - start - DELAY;
    draw(ease(ms / GROW), clamp((ms - GROW * .93) / BLOOM), Math.max(0, ms) / 1000);
    requestAnimationFrame(frame);
  }

  let timer;
  addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(() => { measure(); if (still) draw(1, 1, 0); }, 100); });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    measure();
    if (still) { draw(1, 1, 0); return; }
    start = performance.now();
    requestAnimationFrame(frame);
  });
})();
