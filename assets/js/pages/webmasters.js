{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const motion = window.MOTION;

// 02 picker
const ps = { src: new Set(), v: 'all', vol: 0 };
$('#pSrc').innerHTML = SOURCES.map(s => `<button class="chip" type="button" data-src="${s}" aria-pressed="false">${s}</button>`).join('');
const AG = [
  ['Рыжая', 'Аффилейт-менеджер', '02-affiliate-f', 'Ведёт новых агентов: даст связку, креативы и проверит первые запуски.'],
  ['Кремень', 'Сеньор-менеджер', '03-senior-f', 'Работает с опытными командами: индивидуальные ставки и приоритетные капы.'],
  ['Улыбка', 'Бизнес-девелопер', '04-bizdev-m', 'Большой объём — отдельный разговор: эксклюзивные офферы и прямые сделки.']];
function pick() {
  const list = OFFERS.filter(o => (ps.v === 'all' || o.v === ps.v) && [...ps.src].every(s => o.traf.includes(s)))
    .sort((a, b) => b.rateN - a.rateN || a.hold - b.hold);
  const n = list.length, el = $('#pN');
  el.textContent = n; $('#pW').textContent = plural(n, 'операция подходит', 'операции подходят', 'операций подходит');
  if (motion) el.animate([{ transform: 'scale(1.35) rotate(-4deg)', color: 'var(--cream)' }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,1.4,.4,1)' });
  $('#pList').innerHTML = n ? list.slice(0, 3).map(o => `<li><a href="${BS_ROOT}offers/#op-${o.no}"><span>№ ${o.no} · ${o.geo}</span><b>${VERT[o.v]}, ${o.country}</b><i>${o.rate.replace(/ (\$|%)/g, ' $1')}</i></a></li>`).join('')
    : `<li class="none">Под такой набор источников операций нет. Уберите один&nbsp;— или спросите агента, он найдёт оффер вне картотеки.</li>`;
  $('#pTip').textContent = !n ? 'Пусто. Уберите источник или пишите агенту.' : !ps.src.size ? 'Отметьте всё, что льёте. Подберу точнее.' : n < 4 ? 'Выбор узкий, зато ставки отличные.' : 'Неплохо. Забирайте задание.';
  const [nm, role, img, why] = AG[ps.vol];
  if ($('#pAg').textContent !== nm) { $('#pImg').src = `${BS_ROOT}assets/img/cast/${img}-01.webp`; if (motion) $('#pImg').animate([{ opacity: 0, translate: '0 20px' }, { opacity: 1, translate: '0 0' }], { duration: 400, easing: 'ease-out' }); }
  $('#pAg').textContent = nm; $('#pRole').textContent = role; $('#pWhy').textContent = why;
  const tags = [ps.v === 'bet' ? 'betting' : ps.v === 'casino' ? 'casino' : '', ...[...ps.src].map(s => s.toLowerCase())].filter(Boolean);
  $('#pAll').href = BS_ROOT + 'offers/' + (tags.length ? '#' + tags.join('+') : '');
}
$('#pSrc').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; const k = b.dataset.src; ps.src.has(k) ? ps.src.delete(k) : ps.src.add(k); b.setAttribute('aria-pressed', ps.src.has(k)); pick(); });
$('#pV').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ps.v = b.dataset.v; $$('#pV button').forEach(x => x.setAttribute('aria-pressed', x === b)); pick(); });
$('#pVol').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ps.vol = +b.dataset.a; $$('#pVol button').forEach(x => x.setAttribute('aria-pressed', x === b)); pick(); });
pick();

// 03 week: today marker and countdown to Wednesday
const d = new Date().getDay(), toPay = (3 - d + 7) % 7;
const today = $(`#week [data-d="${d}"]`); today.classList.add('today'); today.insertAdjacentHTML('afterbegin', '<em class="now">Сегодня</em>');
$('#count').innerHTML = toPay ? `До&nbsp;выплаты: <b>${toPay}&nbsp;${plural(toPay, 'день', 'дня', 'дней')}</b>` : 'Сегодня <b>день выплаты</b>';

// 04 ranks
const R = [
  ['Стажёр', 'I', 'С первого дня', ['Прямые офферы из картотеки', 'Личный агент в Telegram', 'Выплата раз в неделю', 'Готовые креативы и преленды']],
  ['Агент', 'II', 'От 50 000 $ выплат в месяц', ['Всё, что у стажёра', 'Индивидуальные ставки по офферам', 'Повышенные капы', 'Ранний доступ к новым ГЕО']],
  ['Спецагент', 'III', 'От 150 000 $ выплат в месяц', ['Всё, что у агента', 'Выплаты дважды в неделю', 'Свой дизайнер креативов', 'Приоритет на сверке']],
  ['Резидент', 'IV', 'От 400 000 $ выплат в месяц', ['Всё, что у спецагента', 'Эксклюзивные офферы под вас', 'Выплата по запросу', 'Приглашения на конференции за счёт агентства']]];
const nb = BS.nb;
function rank(i, anim) {
  $$('#rankList button').forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.classList.toggle('past', j < i); });
  const [n, lv, req, perks] = R[i];
  $('#rankCard').innerHTML = `<div class="lv">${lv}</div><div><span class="req">${nb(req)}</span><h3>${n}</h3><ul>${perks.map((p, j) => `<li${j === 0 && i ? ' class="inh"' : ''}>${nb(p)}</li>`).join('')}</ul></div><span class="stamp">Допуск ${lv}</span>`;
  if (anim && motion) { $('#rankCard .stamp').classList.add('slamme'); $$('#rankCard li').forEach((l, j) => l.animate([{ opacity: 0, translate: '-14px 0' }, { opacity: 1, translate: '0 0' }], { duration: 300, delay: j * 50, easing: 'ease-out', fill: 'backwards' })); }
}
$('#rankList').addEventListener('click', e => { const b = e.target.closest('button'); b && rank(+b.dataset.r, true); });
$('#rankList').addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return; const bs = $$('#rankList button'), i = (bs.findIndex(b => b.getAttribute('aria-selected') === 'true') + k + 4) % 4; bs[i].focus(); rank(i, true); });
rank(0);
}
