{
const $ = s => document.querySelector(s);
const fmt = n => Math.round(n).toLocaleString('ru-RU').replace(/\s/g, ' ');
const motion = window.MOTION;

// team: halftone cover, colour on hover
const team = [['Рыжая', 'Аффилейт-менеджер', '02-affiliate-f', 'agent-02'], ['Улыбка', 'Бизнес-девелопер', '04-bizdev-m', 'agent-04'], ['Кремень', 'Сеньор-менеджер', '03-senior-f', ''], ['Пиксель', 'Техник', '06-tech-m', ''], ['Связь', 'Саппорт', '07-support-f', 'agent-07']];
$('#teamGrid').innerHTML = team.map(([n, r, c, h]) => `<div class="mem">${h ? `<img src="${BS_ROOT}assets/img/ht/${h}.webp" alt=""><img class="c" src="${BS_ROOT}assets/img/cast/${c}-01.webp" alt="">` : `<img src="${BS_ROOT}assets/img/cast/${c}-01.webp" alt="" class="gray"><img class="c" src="${BS_ROOT}assets/img/cast/${c}-01.webp" alt="">`}<div class="lab"><b>${n}</b><span>${r}</span><em>Написать в Telegram →</em></div><a href="${BS_ROOT}team/#${(TEAM.find(t => t.code === n) || {}).id || ''}" aria-label="Агент ${n}, ${r}"></a></div>`).join('');

// offers: six on the home page, all of them on /offers/
const offers = OFFERS.slice(0, 6);
$('#cases').innerHTML = offers.map(caseCard).join('');
$('#allN').textContent = OFFERS.length;
document.querySelectorAll('#filters button').forEach(b => { const n = b.dataset.f === 'all' ? offers.length : offers.filter(o => o.v === b.dataset.f).length; b.insertAdjacentHTML('beforeend', `<sup>${n}</sup>`); });
$('#filters').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const cards = [...document.querySelectorAll('.case')], before = new Map(cards.map(c => [c, c.getBoundingClientRect()]));
  cards.forEach(c => c.hidden = b.dataset.f !== 'all' && c.dataset.v !== b.dataset.f);
  if (!motion) return;
  cards.filter(c => !c.hidden).forEach((c, i) => { const a = before.get(c), z = c.getBoundingClientRect();
    if (a.width) c.animate([{ translate: `${a.left - z.left}px ${a.top - z.top}px` }, { translate: '0 0' }], { duration: 450, easing: 'cubic-bezier(.2,.9,.25,1)' });
    else c.animate([{ opacity: 0, scale: .9 }, { opacity: 1, scale: 1 }], { duration: 350, delay: i * 40, easing: 'ease-out', fill: 'backwards' }); });
});

// calculator: filled tracks, rolling sum, rank stamp
let rate = 130, shown = 0, target = 0, raf = 0, lastRank = '';
const ranks = [[0, 'Стажёр'], [50000, 'Агент'], [150000, 'Спецагент'], [400000, 'Резидент']];
const fill = el => el.style.setProperty('--p', (el.value - el.min) / (el.max - el.min) * 100 + '%');
function roll() { shown += (target - shown) * .18; if (Math.abs(target - shown) < 1) shown = target; $('#sum').textContent = fmt(shown) + ' $'; if (shown !== target) raf = requestAnimationFrame(roll); }
function calc() {
  const clicks = +$('#clicks').value, cr = +$('#cr').value, deps = clicks * 30 * cr / 100;
  $('#oClicks').textContent = fmt(clicks); $('#oCr').textContent = String(cr).replace('.', ',') + ' %';
  fill($('#clicks')); fill($('#cr'));
  target = deps * rate; cancelAnimationFrame(raf); if (motion && shown) roll(); else { shown = target; $('#sum').textContent = fmt(target) + ' $'; }
  $('#sumNote').textContent = `${fmt(deps)} депозитов в месяц по ${rate} $. Выплаты — каждую неделю.`;
  const r = ranks.filter(([m]) => target >= m).pop()[1];
  if (r !== lastRank) { const el = $('#rank'); el.textContent = 'Ранг: ' + r; if (lastRank && motion) { el.classList.remove('slam'); void el.offsetWidth; el.classList.add('slam'); } lastRank = r; }
}
$('#clicks').addEventListener('input', calc); $('#cr').addEventListener('input', calc);
$('#offer').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('#offer button').forEach(x => x.setAttribute('aria-pressed', x === b)); rate = +b.dataset.rate; calc(); });
calc();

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

// Chief's balloon: types a line, click for the next one
const say = $('#say'), lines = ['Агентству нужен твой трафик. Ты в деле?', 'Выплаты каждую неделю. Без отговорок.', 'Личный агент уже ждёт в Telegram.', 'Офферы прямые. Посредники ликвидированы.', 'Это секретно. Но тебе скажу: ставки растут.'];
let li = 0, typing = 0;
say.setAttribute('role', 'button'); say.tabIndex = 0; say.setAttribute('aria-label', 'Следующая реплика Шефа');
function type(text) { clearTimeout(typing); let i = 0; text = BS.nb(text); const hint = '<small>Нажмите — ещё</small>';
  if (!motion) { say.innerHTML = text + hint; return; }
  say.classList.remove('pop'); void say.offsetWidth; say.classList.add('pop');
  (function t() { say.innerHTML = text.slice(0, ++i) + hint; if (i < text.length) typing = setTimeout(t, 30); })(); }
const next = () => type(lines[li = (li + 1) % lines.length]);
say.addEventListener('click', next); say.addEventListener('keydown', e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), next()));
if (motion) setTimeout(() => type(lines[0]), 1300); else type(lines[0]);

// team cards tilt toward the cursor
if (motion && matchMedia('(hover: hover)').matches) document.querySelectorAll('.mem').forEach(m => {
  m.addEventListener('pointermove', e => { const r = m.getBoundingClientRect(); m.style.setProperty('--ty', ((e.clientX - r.left) / r.width - .5) * 14 + 'deg'); m.style.setProperty('--tx', -((e.clientY - r.top) / r.height - .5) * 14 + 'deg'); });
  m.addEventListener('pointerleave', () => { m.style.setProperty('--tx', '0deg'); m.style.setProperty('--ty', '0deg'); }); });

// accordion, declassify and the join form: core.js
}
