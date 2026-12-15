{
// agent's own Telegram (TEAM[].tg, https://t.me/...) or the department desk from config
const tgOf = t => /^https:\/\/t\.me\/\w{5,32}$/.test(t.tg || '') ? t.tg : BS.CFG.links[t.d === 'biz' ? 'tgAdvertisers' : t.d === 'sup' ? 'tgSupport' : 'tgWebmasters'];
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const motion = window.MOTION, nb = BS.nb;
const no = i => 'Агент № ' + String(i + 1).padStart(3, '0');
$('#tN').textContent = TEAM.length; $('#tD').textContent = Object.keys(DEPTS).length;

$('#tf').innerHTML = `<button type="button" data-f="all" aria-pressed="true">Все<sup>${TEAM.length}</sup></button>` + Object.keys(DEPTS).map(k => `<button type="button" data-f="${k}" aria-pressed="false">${DEPTS[k]}<sup>${TEAM.filter(t => t.d === k).length}</sup></button>`).join('');
$('#roster').innerHTML = TEAM.map((t, i) => `<article class="ag${t.id === 'chief' ? ' boss' : ''}" data-id="${t.id}" data-d="${t.d}">
  <div class="ph"><img src="${t.img}" alt=""></div>
  <div class="lab"><span>${no(i)} · ${DEPTS[t.d]}</span><b>${t.code}</b><em>${t.role}</em></div>
  <a href="#${t.id}" aria-label="Досье: ${t.code}, ${t.role}"></a></article>`).join('')
  + `<a class="ag-open" href="${BS_ROOT}careers/"><span class="q">?</span><div><span>Агент № ${String(TEAM.length + 1).padStart(3, '0')} · вакансия</span><b>Здесь можете быть вы</b><em>Открытые вакансии →</em></div></a>`;

function filter(f) {
  const cards = $$('.ag'), before = new Map(cards.map(c => [c, c.hidden ? null : c.getBoundingClientRect()]));
  cards.forEach(c => c.hidden = f !== 'all' && c.dataset.d !== f);
  $$('#tf button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
  if (!motion) return;
  cards.filter(c => !c.hidden).forEach((c, i) => { const a = before.get(c), z = c.getBoundingClientRect();
    if (a) c.animate([{ translate: `${a.left - z.left}px ${a.top - z.top}px` }, { translate: '0 0' }], { duration: 450, easing: 'cubic-bezier(.2,.9,.25,1)' });
    else c.animate([{ opacity: 0, scale: .9 }, { opacity: 1, scale: 1 }], { duration: 320, delay: i * 40, easing: 'ease-out', fill: 'backwards' }); });
}
$('#tf').addEventListener('click', e => { const b = e.target.closest('button'); b && filter(b.dataset.f); });

// tilt
if (motion && matchMedia('(hover: hover)').matches) $$('.ag').forEach(m => {
  m.addEventListener('pointermove', e => { const r = m.getBoundingClientRect(); m.style.setProperty('--ty', ((e.clientX - r.left) / r.width - .5) * 12 + 'deg'); m.style.setProperty('--tx', -((e.clientY - r.top) / r.height - .5) * 12 + 'deg'); });
  m.addEventListener('pointerleave', () => { m.style.setProperty('--tx', '0deg'); m.style.setProperty('--ty', '0deg'); }); });

// dossier
const dlg = $('#dossier');
function open(id, push = true) {
  const i = TEAM.findIndex(t => t.id === id); if (i < 0) return; const t = TEAM[i];
  const prev = TEAM[(i - 1 + TEAM.length) % TEAM.length], next = TEAM[(i + 1) % TEAM.length];
  $('#dPaper').innerHTML = `<span class="stamp big-stamp${t.d === 'lead' ? '' : ' navy'}">${t.d === 'lead' ? 'Руководство' : 'Допущен'}</span>
    <div class="meta"><span>${no(i)}</span><span>Отдел: ${DEPTS[t.d]}</span></div>
    <div class="tm-d"><div class="ph"><img src="${t.img}" alt="${t.code}"></div>
      <div><h2 id="dTitle">${t.code}</h2><div class="code">${t.role}</div>
        <div class="grid"><div><span>В агентстве</span><b>с ${t.since}</b></div><div><span>Языки</span><b>${t.lang}</b></div><div><span>ГЕО</span><b>${t.geo}</b></div></div></div></div>
    <p class="note">${nb(t.fact)}</p>
    <blockquote class="tm-q">«${nb(t.quote)}»</blockquote>
    <div class="acts"><a class="btn btn--red" href="${tgOf(t)}" target="_blank" rel="noopener noreferrer">Написать в Telegram</a>
      <span class="tm-nav"><button type="button" data-go="${prev.id}" aria-label="Предыдущий агент: ${prev.code}">← ${prev.code}</button><button type="button" data-go="${next.id}" aria-label="Следующий агент: ${next.code}">${next.code} →</button></span></div>`;
  if (!dlg.open) dlg.showModal(); else if (motion) $('#dPaper').animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], { duration: 260 });
  if (push) BS.setHash(id);
}
function close(push = true) { if (!dlg.open) return; dlg.close(); if (push) BS.setHash(''); }
$('#roster').addEventListener('click', e => { const c = e.target.closest('.ag'); if (!c) return; e.preventDefault(); open(c.dataset.id); });
$('#dPaper').addEventListener('click', e => { const b = e.target.closest('[data-go]'); b && open(b.dataset.go); });
$('#dX').addEventListener('click', () => close());
dlg.addEventListener('click', e => e.target === dlg && close());
dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
// links: /team/#smile opens a dossier, /team/#finance filters a department
const route = () => { const h = BS.hash(), dept = Object.keys(BS.DEPT_SLUG).find(k => BS.DEPT_SLUG[k] === h);
  if (dept) { close(false); filter(dept); $('#tf').scrollIntoView({ block: 'center' }); return; }
  TEAM.some(t => t.id === h) ? open(h, false) : close(false); };
BS.onRoute(route); route();
}
