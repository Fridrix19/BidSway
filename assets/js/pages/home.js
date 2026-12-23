{
const $ = s => document.querySelector(s);
const fmt = n => Math.round(n).toLocaleString('ru-RU').replace(/\s/g, ' ');
const motion = window.MOTION;

// team: halftone cover, colour on hover
const team = [['Рыжая', 'Аффилейт-менеджер', '02-affiliate-f', 'agent-02'], ['Улыбка', 'Бизнес-девелопер', '04-bizdev-m', 'agent-04'], ['Кремень', 'Сеньор-менеджер', '03-senior-f', ''], ['Пиксель', 'Техник', '06-tech-m', ''], ['Связь', 'Саппорт', '07-support-f', 'agent-07']];
$('#teamGrid').innerHTML = team.map(([n, r, c, h]) => `<div class="mem">${h ? `<img src="${BS_ROOT}assets/img/ht/${h}.webp" alt=""><img class="c" src="${BS_ROOT}assets/img/cast/${c}-01.webp" alt="">` : `<img src="${BS_ROOT}assets/img/cast/${c}-01.webp" alt="" class="gray"><img class="c" src="${BS_ROOT}assets/img/cast/${c}-01.webp" alt="">`}<div class="lab"><b>${n}</b><span>${r}</span><em>Написать в Telegram →</em></div><a href="${BS_ROOT}team/#${(TEAM.find(t => t.code === n) || {}).id || ''}" aria-label="Агент ${n}, ${r}"></a></div>`).join('');

// stickers, reveals, counters
// stickers: a still picture right away, the animation replaces it once it has loaded
// (opened from disk, offline or on a failed request the still stays)
document.querySelectorAll('[data-lottie]').forEach(el => {
  el.innerHTML = `<img class="lot-still" src="${BS_ROOT}assets/img/st/${el.dataset.lottie}-01.webp" alt="">`;
  if (!window.lottie || location.protocol === 'file:') return;
  el._a = lottie.loadAnimation({ container: el, renderer: 'svg', loop: true, autoplay: false, path: BS_ROOT + 'assets/lottie/' + el.dataset.lottie + '.json' });
  el._a.addEventListener('DOMLoaded', () => { const i = el.querySelector('.lot-still'); if (i) i.remove(); });
  el._a.addEventListener('data_failed', () => { el.querySelectorAll('svg').forEach(x => x.remove()); });
});
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) e.target.classList.add('in');
  e.target.querySelectorAll('[data-lottie]').forEach(l => l._a && (e.isIntersecting ? l._a.play() : l._a.pause()));
}), { threshold: .2 });
document.querySelectorAll('.reveal, .manifest').forEach(n => seen.observe(n));
const counter = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting || !motion) return; counter.unobserve(e.target);
  const end = +e.target.dataset.count, t0 = performance.now();
  (function f(t) { const k = Math.min(1, (t - t0) / 1200); e.target.textContent = fmt(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0);
}), { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(n => counter.observe(n));

// band: covers float at different depths under the cursor, lean apart on scroll
const band = $('.band'), covers = [...document.querySelectorAll('.cover')], chief = $('.chief-pop');
if (motion) {
  let mx = 0, my = 0, tick = false;
  const paint = () => { tick = false; covers.forEach(c => { const d = +c.dataset.d; c.style.setProperty('--px', mx * d * 18 + 'px'); c.style.setProperty('--py', my * Math.abs(d) * 12 + 'px'); }); chief.style.setProperty('--cx', mx * -10 + 'px'); };
  band.addEventListener('pointermove', e => { const r = band.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; if (!tick) { tick = true; requestAnimationFrame(paint); } });
  band.addEventListener('pointerleave', () => { mx = my = 0; requestAnimationFrame(paint); });
  addEventListener('scroll', () => { const y = Math.min(scrollY, 700) / 700; covers.forEach((c, i) => c.style.setProperty('--sy', (i % 2 ? 1 : -1) * y * 16 + 'px')); }, { passive: true });
}

// team cards tilt toward the cursor
if (motion && matchMedia('(hover: hover)').matches) document.querySelectorAll('.mem').forEach(m => {
  m.addEventListener('pointermove', e => { const r = m.getBoundingClientRect(); m.style.setProperty('--ty', ((e.clientX - r.left) / r.width - .5) * 14 + 'deg'); m.style.setProperty('--tx', -((e.clientY - r.top) / r.height - .5) * 14 + 'deg'); });
  m.addEventListener('pointerleave', () => { m.style.setProperty('--tx', '0deg'); m.style.setProperty('--ty', '0deg'); }); });

// accordion, declassify and the join form: core.js
}
