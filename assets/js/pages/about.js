{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const motion = window.MOTION, nb = BS.nb;
$('#aN').textContent = TEAM.length;

// 01 archive
const ARC = [
  ['1962', 'Основание', 'Легенда', 'Шеф открывает бюро в подвале на Пятой улице: один стол, один телефон и картотека на 12 карточек. Первое задание — найти игроков для подпольного казино.', BS_ROOT + 'assets/img/st/08-glasses-01.webp'],
  ['1977', 'Сеть агентов', 'Легенда', 'Сорок агентов по всему миру передают сводки по телеграфу. Выплаты — наличными, строго по расписанию. Традиция жива до сих пор.', BS_ROOT + 'assets/img/cast/02-affiliate-f-01.webp'],
  ['1999', 'Переход в сеть', 'Легенда', 'Первые баннеры и партнёрские ссылки. Картотека переезжает в базу данных, телеграф — в электронную почту.', BS_ROOT + 'assets/img/cast/04-bizdev-m-01.webp'],
  ['2016', 'BidSway', 'Факт', 'Агентство становится CPA-сетью для iGaming: прямые офферы казино и беттинга, собственный трекинг и антифрод.', BS_ROOT + 'assets/img/st/07-thumbs-01.webp'],
  ['2021', 'Штаб в Telegram', 'Факт', 'У каждого вебмастера появляется личный агент в Telegram. Среднее время ответа — 4 минуты.', BS_ROOT + 'assets/img/cast/07-support-f-01.webp'],
  ['2026', 'Сегодня', 'Факт', 'Больше 3 000 агентов, 120 ГЕО и выплаты каждый месяц. Дело № 1962 открыто — и новые страницы пишутся каждый день.', BS_ROOT + 'assets/img/st/03-wink-01.webp']];
$('#years').innerHTML = ARC.map((a, i) => `<button type="button" role="tab" data-i="${i}" aria-selected="false"><b>${a[0]}</b><span>${a[1]}</span></button>`).join('');
let cur = -1;
function arc(i, anim) {
  if (i === cur) return; cur = i;
  $$('#years button').forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; b.classList.toggle('past', j < i); });
  $('#years').style.setProperty('--p', i / (ARC.length - 1));
  const [y, t, kind, txt, img] = ARC[i];
  $('#arcCard').innerHTML = `<div class="txt"><div class="meta"><span>Архив · дело № 1962</span><span>Лист ${i + 1} из ${ARC.length}</span></div><span class="yr">${y}</span><h3>${t}</h3><p>${nb(txt)}</p>
    <div class="nav2"><button type="button" data-k="-1" aria-label="Предыдущий год"${i ? '' : ' disabled'}><i class="ar l"></i>Раньше</button><button type="button" data-k="1" aria-label="Следующий год"${i < ARC.length - 1 ? '' : ' disabled'}>Позже<i class="ar"></i></button></div></div>
    <div class="pic"><img src="${img}" alt=""></div><span class="stamp${kind === 'Легенда' ? ' navy' : ''}">${kind}</span>`;
  if (anim && motion) { $('#arcCard').animate([{ opacity: 0, transform: 'translateY(14px) rotate(-.6deg)' }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.2,.9,.25,1)' }); $('#arcCard .stamp').classList.add('slamme'); }
}
$('#years').addEventListener('click', e => { const b = e.target.closest('button'); b && arc(+b.dataset.i, true); });
$('#years').addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return; const i = Math.min(ARC.length - 1, Math.max(0, cur + k)); arc(i, true); $$('#years button')[i].focus(); });
$('#arcCard').addEventListener('click', e => { const b = e.target.closest('.nav2 button'); b && arc(cur + +b.dataset.k, true); });
arc(0);

// 02 codex: flip cards
$('#codex').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });

// 03 chief's word: typed lines
const lines = ['Мы не самая большая сеть. Мы та, где вам отвечают.', 'Каждый месяц я подписываю выплаты. И ни разу не опоздал.', 'Фрод? В моём агентстве его не прячут, а увольняют.', 'Хороший агент знает ГЕО. Лучший — знает вебмастера по имени.'];
const say = $('#say2'); let li = 0, typing;
function type(t) { clearTimeout(typing); t = nb(t); if (!motion) { say.textContent = t; return; } let i = 0; (function f() { say.textContent = t.slice(0, ++i); if (i < t.length) typing = setTimeout(f, 28); })(); }
const next = () => type(lines[li = (li + 1) % lines.length]);
say.addEventListener('click', next); say.addEventListener('keydown', e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), next()));
type(lines[0]);

// 04 hq
const DUTY = { lead: 'Стратегия, качество и каждая выплата', aff: 'Ведут вебмастеров от первой ссылки до масштаба', biz: 'Прямые рекламодатели и новые ГЕО', fin: 'Сверка и выплаты по Net30', tech: 'Трекинг, постбэк, антифрод', sup: 'Telegram 24/7, ответ за минуты' };
$('#hqGrid').innerHTML = Object.keys(DEPTS).map(k => { const m = TEAM.filter(t => t.d === k);
  return `<a href="${BS_ROOT}team/#${BS.DEPT_SLUG[k]}"><span class="n">${m.length}</span><b>${DEPTS[k]}</b><p>${nb(DUTY[k])}</p><span class="faces">${m.map(t => `<img src="${t.img}" alt="${t.code}">`).join('')}</span><em>Личный состав →</em></a>`; }).join('');
}
