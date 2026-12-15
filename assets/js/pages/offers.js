{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const motion = window.MOTION;
const VSLUG = { casino: 'casino', bet: 'betting' };
const st = { q: '', v: 'all', models: new Set(), srcs: new Set(), sort: 'new', view: 'grid' };

// facts
$('#fN').textContent = OFFERS.length; $('#fG').textContent = Math.min(...OFFERS.map(o => o.hold)) + '\u00a0дн.';
$('#fMax').textContent = Math.max(...OFFERS.map(o => o.rateN)) + ' $';

// chips
const models = [...new Set(OFFERS.map(o => o.model))];
$('#models').outerHTML = models.map(m => `<button class="chip" type="button" data-model="${m}" aria-pressed="false">${m}</button>`).join('');
$('#srcs').outerHTML = SOURCES.map(s => `<button class="chip" type="button" data-src="${s}" aria-pressed="false">${s}</button>`).join('');
$$('#vert button').forEach(b => b.insertAdjacentHTML('beforeend', `<sup>${b.dataset.v === 'all' ? OFFERS.length : OFFERS.filter(o => o.v === b.dataset.v).length}</sup>`));

$('#cases').innerHTML = OFFERS.map(caseCard).join('');
const cards = new Map($$('.case').map(c => [c.dataset.no, c]));

function match(o) {
  const q = st.q.trim().toLowerCase();
  if (q && ![o.country, o.geo, o.no, VERT[o.v], o.code].some(x => x.toLowerCase().includes(q))) return false;
  if (st.v !== 'all' && o.v !== st.v) return false;
  if (st.models.size && !st.models.has(o.model)) return false;
  if (st.srcs.size && ![...st.srcs].every(s => o.traf.includes(s))) return false;
  return true;
}
const sorters = { new: (a, b) => a.age - b.age, rate: (a, b) => b.rateN - a.rateN || a.age - b.age, hold: (a, b) => a.hold - b.hold || b.rateN - a.rateN };

function render() {
  const grid = $('#cases'), before = new Map([...cards].map(([k, c]) => [k, c.hidden ? null : c.getBoundingClientRect()]));
  const list = [...OFFERS].sort(sorters[st.sort]);
  list.forEach(o => { const c = cards.get(o.no); c.hidden = !match(o); grid.append(c); });
  const n = list.filter(match).length;
  $('#cnt').textContent = n; $('#cntW').textContent = plural(n, 'операция', 'операции', 'операций');
  $('#empty').hidden = n > 0;
  $('#reset').hidden = !(st.q || st.v !== 'all' || st.models.size || st.srcs.size);
  if (!motion) return;
  let i = 0;
  list.forEach(o => { const c = cards.get(o.no); if (c.hidden) return; const a = before.get(o.no), z = c.getBoundingClientRect();
    if (a) { const dx = a.left - z.left, dy = a.top - z.top; if (dx || dy) c.animate([{ translate: `${dx}px ${dy}px` }, { translate: '0 0' }], { duration: 450, easing: 'cubic-bezier(.2,.9,.25,1)' }); }
    else c.animate([{ opacity: 0, scale: .92 }, { opacity: 1, scale: 1 }], { duration: 320, delay: Math.min(i++, 8) * 35, easing: 'ease-out', fill: 'backwards' }); });
}

let qt; $('#q').addEventListener('input', e => { clearTimeout(qt); qt = setTimeout(() => { st.q = e.target.value; render(); }, 120); });
$('#vert').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.v = b.dataset.v; $$('#vert button').forEach(x => x.setAttribute('aria-pressed', x === b)); render(); });
$('#sort').addEventListener('change', e => { st.sort = e.target.value; render(); });
document.querySelector('.row2').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return;
  const set = b.dataset.model ? st.models : st.srcs, k = b.dataset.model || b.dataset.src;
  set.has(k) ? set.delete(k) : set.add(k); b.setAttribute('aria-pressed', set.has(k)); render(); });
$('.views').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.view = b.dataset.view;
  $$('.views button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const go = () => $('#cases').classList.toggle('list', st.view === 'list');
  go(); if (motion) $$('.case:not([hidden])').forEach((c, i) => c.animate([{ opacity: 0, translate: '0 12px' }, { opacity: 1, translate: '0 0' }], { duration: 280, delay: Math.min(i, 10) * 25, easing: 'ease-out', fill: 'backwards' })); });
function reset() { st.q = ''; st.v = 'all'; st.models.clear(); st.srcs.clear(); $('#q').value = '';
  $$('#vert button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === 'all')); $$('.chip').forEach(x => x.setAttribute('aria-pressed', 'false')); render(); }
$('#reset').addEventListener('click', reset); $('#reset2').addEventListener('click', reset);

// dossier
const dlg = $('#dossier');
function openDossier(no, push = true) {
  const o = OFFERS.find(x => x.no === no); if (!o) return;
  const banned = SOURCES.filter(s => !o.traf.includes(s));
  $('#dPaper').innerHTML = `<span class="stamp big-stamp${o.st === 'В работе' ? ' navy' : ''}">${o.st}</span>
    <div class="meta"><span>Операция № ${o.no}</span><span>${o.geo} · ${VERT[o.v]}</span></div>
    <h2 id="dTitle">${VERT[o.v]}, ${o.country}</h2>
    <div class="code">Кодовое имя: «${o.code}»</div>
    <div class="rate">${o.rate.replace(/ (\$|%)/g, ' $1')}</div>
    <div class="grid"><div><span>Модель</span><b>${o.model}</b></div><div><span>Холд</span><b>${o.hold} ${plural(o.hold, 'день', 'дня', 'дней')}</b></div><div><span>Кап в&nbsp;день</span><b>${o.cap ? o.cap + ' FTD' : 'Без капы'}</b></div>
      <div><span>KPI</span><b>${o.kpi}</b></div><div><span>Выплаты</span><b>Каждую неделю</b></div><div><span>ГЕО</span><b>${o.country}</b></div></div>
    <h4>Источники трафика</h4><div class="src">${o.traf.map(s => `<span>${s}</span>`).join('')}${banned.map(s => `<span class="no" title="Не принимается">${s}</span>`).join('')}</div>
    <p class="note">Мотивированный трафик и&nbsp;брендовый контекст запрещены. Креативы, связки и&nbsp;прелендинги выдаёт агент. Ставка выше обсуждается: <span class="redact" tabindex="0" role="button" title="Рассекретить">при объёме от&nbsp;100&nbsp;FTD в&nbsp;неделю</span>.</p>
    <div class="acts"><a class="btn btn--red" href="${BS_ROOT}#join">Взять задание</a><a class="alt" href="${BS_ROOT}#calc">Посчитать доход</a></div>`;
  $('#dPaper .redact').addEventListener('click', e => e.target.classList.add('open'));
  $('#dPaper .redact').addEventListener('keydown', e => e.key === 'Enter' && e.target.classList.add('open'));
  if (!dlg.open) dlg.showModal();
  if (push) BS.setHash('op-' + no);
}
function closeDossier(push = true) { if (!dlg.open) return; dlg.close(); if (push) BS.setHash(''); }
$('#cases').addEventListener('click', e => { const c = e.target.closest('.case'); if (!c) return; e.preventDefault(); openDossier(c.dataset.no); });
$('#dX').addEventListener('click', () => closeDossier());
dlg.addEventListener('click', e => e.target === dlg && closeDossier());
dlg.addEventListener('cancel', e => { e.preventDefault(); closeDossier(); });
// links: /offers/#op-0142 opens a dossier, /offers/#betting+telegram presets the filters
function applyTags(h) {
  const parts = h.toLowerCase().split('+'), v = Object.keys(VSLUG).find(k => parts.includes(VSLUG[k])), srcs = SOURCES.filter(s => parts.includes(s.toLowerCase()));
  if (!v && !srcs.length) return false;
  st.v = v || 'all'; $$('#vert button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === st.v));
  st.srcs = new Set(srcs); $$('.chip[data-src]').forEach(x => x.setAttribute('aria-pressed', st.srcs.has(x.dataset.src)));
  return true;
}
const route = () => { const h = BS.hash();
  if (h.startsWith('op-')) return openDossier(h.slice(3), false);
  closeDossier(false); if (applyTags(h)) render(); };
BS.onRoute(route);
applyTags(BS.hash());
render();
route();
}
