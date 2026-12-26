/* Service page: FAQ accordion and the "How it works" vine */
(() => {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('.faq .q').forEach(q => q.addEventListener('click', () => {
  const li = q.parentElement, open = !li.classList.contains('open');
  li.classList.toggle('open', open); q.setAttribute('aria-expanded', open);
}));

function Vine(root){
  const svg = root.querySelector('svg');
  const segs = [...svg.querySelectorAll('.seg')];
  const dots = [...svg.querySelectorAll('.dot')];
  const lbls = [...root.querySelectorAll('.lbl')];
  const again = root.querySelector('.lbl.again');
  const icon = root.querySelector('.again-ic');
  const trav = svg.querySelector('.traveller');
  const loop = svg.querySelector('.loop');
  const lens = segs.map(p => p.getTotalLength());
  const total = lens.reduce((a, b) => a + b, 0);
  // where along the drawn line each dot sits
  const at = dots.map(d => {
    const x = +d.getAttribute('cx'), y = +d.getAttribute('cy'); let best = [1e9, 0], off = 0;
    segs.forEach((p, i) => { for (let s = 0; s <= lens[i]; s += 2) { const q = p.getPointAtLength(s); const dd = (q.x-x)**2 + (q.y-y)**2; if (dd < best[0]) best = [dd, off + s]; } off += lens[i]; });
    return best[1];
  });
  let raf, travRaf;
  function set(drawn){
    let off = 0;
    segs.forEach((p, i) => { const v = Math.max(0, Math.min(lens[i], drawn - off)); p.style.strokeDasharray = lens[i]; p.style.strokeDashoffset = lens[i] - v; off += lens[i]; });
    at.forEach((a, i) => { if (drawn >= a - 2) { dots[i].classList.add('on'); lbls[i]?.classList.add('on'); } });
  }
  function travel(){
    const L = loop.getTotalLength(), period = 48000, t0 = performance.now();
    trav.classList.add('on');
    const step = now => { const p = loop.getPointAtLength(((now - t0) % period) / period * L); trav.setAttribute('cx', p.x); trav.setAttribute('cy', p.y); travRaf = requestAnimationFrame(step); };
    travRaf = requestAnimationFrame(step);
  }
  function play(){
    if (reduce) { set(total); again.classList.add('on'); return; }
    const dur = 7200, t0 = performance.now();
    const ease = t => t < .5 ? 2*t*t : 1 - (-2*t + 2)**2 / 2;
    const step = now => {
      const t = Math.min(1, (now - t0) / dur); set(total * ease(t));
      if (t < 1) raf = requestAnimationFrame(step);
      else { again.classList.add('on'); setTimeout(() => icon.classList.add('spin'), 400); setTimeout(travel, 2000); }
    };
    raf = requestAnimationFrame(step);
  }
  set(0);
  let started = false;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && !started && root.offsetParent !== null) { started = true; play(); io.disconnect(); }
  }), {threshold: .3});
  io.observe(root);
  // the hidden vine (phone vs desktop) starts when the layout switches
  addEventListener('resize', () => { if (!started && root.offsetParent !== null) { io.disconnect(); io.observe(root); } });
}
// The desktop drawing grows with the window, its words should not: step titles stay 18.5 to 22px, small text 14 to 17px.
// Each label is resized around its own point (the dot beside it), so it stays where it belongs on the line.
function wordSize(){
  const svg = document.querySelector('.vine-d svg');
  if (!svg) return;
  const pivots = [[259.6, 319.5], [554.8, 525.7], [938.2, 622.8], [460, 846.9], [700, 712]];   // the last two: right end of "Refresh", middle of "And again"
  // the first label has three more lines: on small windows it grows upwards, away from the line and "Arrange"
  const fit = () => {
    const title = 27 * svg.getBoundingClientRect().width / 1440;   // 27 = its size in the drawing
    if (!title) return;   // hidden on phone
    const s = Math.min(22, Math.max(18.5, title)) / title;
    svg.querySelectorAll('.lbl').forEach((g, i) => { const [x, y] = s > 1 && !i ? [240, 464] : pivots[i]; g.setAttribute('transform', `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`); });
  };
  fit(); addEventListener('resize', fit);
}
wordSize();
// desktop vine box is absolutely positioned, watch its parent instead
document.querySelectorAll('.vine').forEach(Vine);
})();
