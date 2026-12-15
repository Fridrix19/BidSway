{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const motion = window.MOTION, nb = BS.nb;

// 01 planner
const REG = { 'Европа': ['FB', 'Google', 'ASO'], 'Сев. Америка': ['Google', 'SEO', 'In-app'], 'Латам': ['Push', 'Telegram', 'FB'], 'Азия': ['In-app', 'Telegram', 'ASO'], 'Африка': ['Push', 'Telegram'], 'Австралия и НЗ': ['SEO', 'Google'] };
const NAMES = ['Маяк', 'Гамбит', 'Джокер', 'Зеро', 'Флеш-рояль', 'Дабл-даун', 'Чёрный туз', 'Ривер', 'Красное зеро', 'Тотализатор'];
const pl = { v: 'casino', geo: new Set(['Европа']), m: 'CPA', ftd: 600 };
$('#plGeo').innerHTML = Object.keys(REG).map(r => `<button class="chip" type="button" data-g="${r}" aria-pressed="${pl.geo.has(r)}">${r}</button>`).join('');
const fmt = n => n.toLocaleString('ru-RU').replace(/\s/g, ' ');
let lastName = '';
function plan() {
  const g = [...pl.geo], ftd = pl.ftd;
  const ag = Math.max(3, Math.min(60, Math.ceil(ftd / 100) + g.length));
  const src = [...new Set(g.flatMap(r => REG[r]))].slice(0, 5);
  const key = pl.v + pl.m + g.join() + Math.round(ftd / 1000), h = [...key].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);
  const name = NAMES[h % NAMES.length];
  $('#plFtdO').textContent = fmt(ftd);
  $('#plFtd').style.setProperty('--p', (ftd - 100) / 4900 * 100 + '%');
  $('#plNo').textContent = String(1000 + h % 9000).padStart(4, '0');
  $('#plMeta').textContent = `${VERT[pl.v]} · ${pl.m}`;
  $('#plName').textContent = `Операция «${name}»`;
  $('#plAg').textContent = ag;
  $('#plStart').textContent = g.length ? `через ${g.length > 2 ? 72 : 48} ч` : '—';
  $('#plTest').textContent = fmt(Math.max(30, Math.round(ftd / 10 / 10) * 10)) + ' FTD';
  $('#plTerm').textContent = pl.m === 'RevShare' ? '30 дней' : ftd > 2000 ? '14 дней' : '7–14 дней';
  $('#plSrc').innerHTML = src.length ? src.map(s => `<span>${s}</span>`).join('') : '<span class="no">Выберите рынок</span>';
  $('#plNote').textContent = nb(!g.length ? 'Без рынка план не собрать: отметьте хотя бы один.' :
    pl.m === 'RevShare' ? 'На RevShare тест дольше: смотрим не депозит, а доход с игрока за месяц.' :
    ftd > 2500 ? 'Большая цель: подключим команды из рейтинга «Резидент» и разобьём кап по источникам.' :
    'Начнём с тестового объёма, расширим кап на источниках, которые прошли KPI.');
  $('#plSend').disabled = !g.length;
  if (name !== lastName && lastName && motion) $('#plName').animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' });
  lastName = name;
}
$('#plV').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; pl.v = b.dataset.v; $$('#plV button').forEach(x => x.setAttribute('aria-pressed', x === b)); plan(); });
$('#plM').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; pl.m = b.dataset.m; $$('#plM button').forEach(x => x.setAttribute('aria-pressed', x === b)); plan(); });
$('#plGeo').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; const k = b.dataset.g; pl.geo.has(k) ? pl.geo.delete(k) : pl.geo.add(k); b.setAttribute('aria-pressed', pl.geo.has(k)); plan(); });
$('#plFtd').addEventListener('input', e => { pl.ftd = +e.target.value; plan(); });
$('#plSend').addEventListener('click', () => {
  const st = $('#plStamp'); st.textContent = 'Передано'; st.classList.add('sent'); if (motion) { st.classList.remove('slamme'); void st.offsetWidth; st.classList.add('slamme'); }
  $('#bTask').value = `${$('#plName').textContent}: ${VERT[pl.v].toLowerCase()}, ${pl.m}, рынки — ${[...pl.geo].join(', ')}. Цель ${pl.ftd} FTD в месяц.`;
  setTimeout(() => { $('#brief').scrollIntoView({ behavior: motion ? 'smooth' : 'auto' }); $('#bCo').focus({ preventScroll: true }); }, motion ? 600 : 0);
});
plan();

// 02 launch: the line fills as you scroll through it
const line = $('#launchLine'), steps = $$('#launchLine li');
function fillLine() { const r = line.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .75 - r.top) / r.height));
  line.style.setProperty('--fill', p); steps.forEach((s, i) => s.classList.toggle('on', p >= i / steps.length + .02)); }
if (motion) { addEventListener('scroll', fillLine, { passive: true }); fillLine(); } else { line.style.setProperty('--fill', 1); steps.forEach(s => s.classList.add('on')); }

// 03 funnel
const FN = [
  ['Весь входящий трафик', 'Клики и регистрации со всех источников агентов. Каждое событие помечено источником и субаккаунтом.', ['Трекинг каждого клика', 'Метки источника и креатива']],
  ['Автоматический антифрод', 'Скоринг в реальном времени до того, как лид попадёт к вам.', ['Боты и эмуляторы', 'Прокси, VPN и дата-центры', 'Дубли устройств и аккаунтов']],
  ['Ручная проверка агентом', 'Менеджер смотрит креативы, площадки и поведение когорты.', ['Мотивированный трафик', 'Брендовый контекст без согласования', 'Креативы с обещанием выигрыша']],
  ['Ваши игроки', 'То, за что вы платите: живые игроки, прошедшие KPI оффера.', ['Депозит по KPI', 'Чистый источник', 'Сверка каждую неделю']]];
function fn(i) {
  $$('#funnel button').forEach((b, j) => b.classList.toggle('act', j === i));
  const [t, d, l] = FN[i];
  $('#fnCard').innerHTML = `<span class="lv">Слой ${i + 1}/4</span><h3>${nb(t)}</h3><p>${nb(d)}</p><h4>${i === 0 ? 'Что фиксируем' : i === 3 ? 'Что получаете' : 'Что отсеиваем'}</h4><ul class="${i === 1 || i === 2 ? 'cut' : ''}">${l.map(x => `<li>${nb(x)}</li>`).join('')}</ul>`;
  if (motion) $$('#fnCard li').forEach((li, j) => li.animate([{ opacity: 0, translate: '-12px 0' }, { opacity: 1, translate: '0 0' }], { duration: 260, delay: j * 50, fill: 'backwards' }));
}
$$('#funnel button').forEach(b => { const go = () => fn(+b.dataset.i); b.addEventListener('click', go); b.addEventListener('mouseenter', go); b.addEventListener('focus', go); });
fn(1);

// brief form
$('#briefForm').addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, co = $('#bCo').value.trim(), ct = $('#bCt').value.trim();
  const ok = /^@[A-Za-z0-9_]{5,32}$/.test(ct) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ct);
  const err = !co ? ['bCo', 'Укажите компанию или бренд.'] : !ok ? ['bCt', 'Нужен ник в Telegram (@username) или почта.'] : null;
  if (err) return BS.shake(f, $('#' + err[0]), err[1], $('#bErr'));
  $('#bErr').textContent = '';
  BS.send('brief', { company: co, site: $('#bSite').value.trim(), contact: ct, task: $('#bTask').value.trim() }, f).then(() => {
    $('#bDone').textContent = `Бриф от ${co} принят. Менеджер свяжется с вами: ${ct}.`; $('#briefBox').classList.add('ok');
  }).catch(() => {});
});
}
