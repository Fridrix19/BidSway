{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const motion = window.MOTION, nb = BS.nb;
const CAT = { news: 'Новости', cases: 'Кейсы', guides: 'Гайды', events: 'События' };
const A = [
  { id: 'payday', cat: 'news', t: 'Выплаты теперь и по понедельникам для спецагентов', lead: 'С января агенты рангов «Спецагент» и «Резидент» получают деньги дважды в неделю.', d: '11 дек 2026', m: 3, img: BS_ROOT + 'assets/img/ht/pose-04.webp', bg: 'red', body: ['Агентство расширяет график выплат. Агенты с рангом от «Спецагента» получат вторую выплату в неделю — по понедельникам, за лиды, прошедшие холд к пятнице.', 'Для остальных агентов ничего не меняется: выплата приходит каждую среду. Переход на новый график — автоматически, как только ранг подтверждён.', 'Шеф прокомментировал коротко: «Деньги должны работать, а не лежать на балансе».'] },
  { id: 'br-case', cat: 'cases', t: 'Бразилия на push: 1 840 FTD за месяц', lead: 'Как команда из трёх байеров вышла на беттинг-оффер BR и не сгорела на тесте.', d: '9 дек 2026', m: 7, img: BS_ROOT + 'assets/img/ht/agent-04.webp', bg: 'sand', body: ['Команда пришла с опытом в нутре и без единого запуска в беттинге. Агент Тихий предложил оффер BR на RevShare с коротким тестом.', 'Первые 10 дней ушли на подбор креативов: лучше всего сработали баннеры с футбольными матчами дня. После третьей итерации конверсия в депозит выросла с 1,1 до 2,6 %.', 'К концу месяца — 1 840 FTD и переход команды на ранг «Спецагент».'] },
  { id: 'fb-guide', cat: 'guides', t: 'Гайд: как пройти модерацию FB с гемблинг-креативом', lead: 'Пять правил, которые сохраняют аккаунты. Проверено на 40 командах агентства.', d: '5 дек 2026', m: 9, img: BS_ROOT + 'assets/img/ht/agent-02.webp', bg: 'cream', body: ['Первое правило — никаких обещаний выигрыша. Модерация и регуляторы реагируют на слова «гарантированно», «точно», «миллион».', 'Второе — прогрев аккаунтов и постепенный рост бюджета. Резкий старт с крупного бюджета почти всегда заканчивается блокировкой.', 'Остальные три правила агент Рыжая разберёт лично: напишите в Telegram и попросите чек-лист.'] },
  { id: 'sigma', cat: 'events', t: 'Агентство едет на конференцию в Лиссабон', lead: 'Стенд, встречи с рекламодателями и вечеринка для агентов. Записывайтесь заранее.', d: '2 дек 2026', m: 2, img: BS_ROOT + 'assets/img/ht/pose-03.webp', bg: 'sand', body: ['В феврале команда агентства будет на крупной конференции по iGaming в Лиссабоне. Улыбка и Графиня проведут встречи с операторами.', 'Для агентов — закрытый вечер с Шефом. Количество мест ограничено, приглашения рассылают менеджеры.'] },
  { id: 'antifraud', cat: 'news', t: 'Новый антифрод отсекает эмуляторы за 40 мс', lead: 'Техники агентства обновили скоринг: меньше спорных лидов на сверке.', d: '28 ноя 2026', m: 4, img: BS_ROOT + 'assets/img/ht/pose-01.webp', bg: 'cream', body: ['Пиксель и команда техников выкатили новую версию скоринга. Эмуляторы и дата-центры отсекаются ещё до того, как лид попадёт к рекламодателю.', 'По тестам ноября доля спорных лидов на сверке снизилась на треть.'] },
  { id: 'aso-case', cat: 'cases', t: 'ASO в Японии: от нуля до 600 FTD', lead: 'Почему японский казино-оффер окупился только на третий месяц — и почему это нормально.', d: '21 ноя 2026', m: 8, img: BS_ROOT + 'assets/img/ht/agent-07.webp', bg: 'red', body: ['Японский рынок требует терпения: длинная модерация приложений и высокий порог доверия игроков.', 'Агент Кремень договорилась о повышенном капе на время теста, и к третьему месяцу команда вышла на 600 FTD при ставке 190 $.'] },
  { id: 'postback', cat: 'guides', t: 'Постбэк за 15 минут: инструкция для новичков', lead: 'Настраиваем передачу событий в Keitaro, Binom и собственный трекер.', d: '14 ноя 2026', m: 6, img: BS_ROOT + 'assets/img/ht/pose-02.webp', bg: 'sand', body: ['Постбэк — это сообщение от сети вашему трекеру о том, что игрок сделал депозит. Без него вы не видите, какие кампании приносят деньги.', 'В кабинете агентства есть шаблоны для популярных трекеров. Если что-то не работает — Пиксель на связи.'] },
  { id: 'geo-latam', cat: 'news', t: 'Пять новых ГЕО в Латинской Америке', lead: 'Чили, Перу, Колумбия, Эквадор и Уругвай — прямые офферы с первого дня.', d: '7 ноя 2026', m: 3, img: BS_ROOT + 'assets/img/ht/agent-04.webp', bg: 'cream', body: ['Графиня закрыла сделки с пятью операторами региона. Офферы уже в картотеке, ставки — от 55 до 90 $.', 'Для первых агентов на новых ГЕО — повышенная ставка на месяц.'] },
  { id: 'meetup', cat: 'events', t: 'Онлайн-разбор связок с Шефом', lead: 'Раз в месяц Шеф и сеньоры разбирают связки агентов в прямом эфире.', d: '1 ноя 2026', m: 2, img: BS_ROOT + 'assets/img/ht/pose-04.webp', bg: 'red', body: ['Присылайте связки менеджеру — лучшие разберём в эфире. Запись остаётся в канале агентства.'] }];
const EV = [['Фев', '2027', 'Конференция по iGaming', 'Лиссабон', 'Стенд и встречи с операторами'], ['Мар', '2027', 'Саммит аффилейтов', 'Дубай', 'Вечер агентов с Шефом'], ['Май', '2027', 'Выставка игорной индустрии', 'Сан-Паулу', 'Латам-офферы и новые ГЕО'], ['Июн', '2027', 'Летняя встреча агентов', 'Онлайн', 'Разбор связок и награждение']];
$('#mN').textContent = A.length;

const card = (a, i) => `<article class="clip ${a.bg}" data-id="${a.id}" data-cat="${a.cat}">
  <div class="cv"><img src="${a.img}" alt=""><span class="iss">№&nbsp;${String(A.length - i).padStart(2, '0')}</span><span class="cat">${CAT[a.cat]}</span></div>
  <div class="tx"><h3>${nb(a.t)}</h3><p>${nb(a.lead)}</p><div class="mt"><span>${a.d.replace(' ', ' ')}</span><span>${a.m}&nbsp;мин</span></div></div>
  <a href="#${a.id}" aria-label="Читать: ${a.t}"></a></article>`;
const f = A[0];
$('#feat').innerHTML = `<article class="feat reveal" data-id="${f.id}"><div class="cv"><img src="${f.img}" alt=""></div>
  <div class="tx"><span class="kick">Главное · ${CAT[f.cat]}</span><h2>${nb(f.t)}</h2><p>${nb(f.lead)}</p><div class="mt"><span>${f.d}</span><span>${f.m}&nbsp;мин чтения</span></div><span class="go">Читать выпуск →</span></div>
  <a href="#${f.id}" aria-label="Читать: ${f.t}"></a><span class="stamp">Срочно</span></article>`;
$('#press').innerHTML = A.slice(1).map((a, i) => card(a, i + 1)).join('');
$('#mf').innerHTML = `<button type="button" data-f="all" aria-pressed="true">Все<sup>${A.length - 1}</sup></button>` + Object.keys(CAT).map(k => `<button type="button" data-f="${k}" aria-pressed="false">${CAT[k]}<sup>${A.slice(1).filter(a => a.cat === k).length}</sup></button>`).join('');
const ms = { f: 'all', q: '' };
function mrender() {
  const cards = $$('.clip'), before = new Map(cards.map(c => [c, c.hidden ? null : c.getBoundingClientRect()])), q = ms.q.trim().toLowerCase();
  cards.forEach(c => { const a = A.find(x => x.id === c.dataset.id); c.hidden = (ms.f !== 'all' && a.cat !== ms.f) || (q && !(a.t + ' ' + a.lead).toLowerCase().includes(q)); });
  $('#mEmpty').hidden = cards.some(c => !c.hidden);
  if (!motion) return;
  cards.filter(c => !c.hidden).forEach((c, i) => { const a = before.get(c), z = c.getBoundingClientRect();
    if (a) c.animate([{ translate: `${a.left - z.left}px ${a.top - z.top}px` }, { translate: '0 0' }], { duration: 420, easing: 'cubic-bezier(.2,.9,.25,1)' });
    else c.animate([{ opacity: 0, scale: .92 }, { opacity: 1, scale: 1 }], { duration: 300, delay: i * 40, fill: 'backwards' }); });
}
$('#mf').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ms.f = b.dataset.f; $$('#mf button').forEach(x => x.setAttribute('aria-pressed', x === b)); mrender(); });
let qt; $('#mq').addEventListener('input', e => { clearTimeout(qt); qt = setTimeout(() => { ms.q = e.target.value; mrender(); }, 120); });

$('#evList').innerHTML = EV.map(([m, y, t, c, w], i) => `<div class="ev"><div class="dt"><b>${m}</b><span>${y}</span></div><div><h3>${t}</h3><p>${c} · ${nb(w)}</p></div><a href="${BS_ROOT}contacts/" class="alt">Назначить встречу →</a></div>`).join('');

// reader
const dlg = $('#reader');
function read(id, push = true) {
  const a = A.find(x => x.id === id); if (!a) return; const i = A.indexOf(a), more = A.filter(x => x.cat === a.cat && x.id !== a.id).slice(0, 2);
  $('#rPaper').innerHTML = `<div class="meta"><span>Вестник BidSway · № ${String(A.length - i).padStart(2, '0')}</span><span>${a.d} · ${a.m} мин</span></div>
    <span class="kick">${CAT[a.cat]}</span><h2 id="rTitle">${nb(a.t)}</h2><p class="lead">${nb(a.lead)}</p>
    <figure class="${a.bg}"><img src="${a.img}" alt=""></figure>
    ${a.body.map(p => `<p>${nb(p)}</p>`).join('')}
    ${more.length ? `<h4>Ещё в рубрике «${CAT[a.cat]}»</h4><div class="more2">${more.map(m => `<button type="button" data-go="${m.id}">${nb(m.t)} →</button>`).join('')}</div>` : ''}
    <div class="acts"><button class="btn btn--red" type="button" id="rShare">Скопировать ссылку</button></div>`;
  if (!dlg.open) dlg.showModal(); else { dlg.scrollTop = 0; if (motion) $('#rPaper').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250 }); }
  if (push) BS.setHash(id);
}
function unread(push = true) { if (!dlg.open) return; dlg.close(); if (push) BS.setHash(''); }
document.querySelector('main').addEventListener('click', e => { const c = e.target.closest('[data-id]'); if (!c) return; e.preventDefault(); read(c.dataset.id); });
$('#rPaper').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) return read(b.dataset.go);
  if (e.target.id === 'rShare') navigator.clipboard?.writeText(location.href).then(() => toast('Ссылка на материал скопирована.'), () => toast('Скопируйте адрес из строки браузера.')); });
$('#rX').addEventListener('click', () => unread());
dlg.addEventListener('click', e => e.target === dlg && unread());
dlg.addEventListener('cancel', e => { e.preventDefault(); unread(); });
// links: /media/#payday opens the article
const route = () => { const id = BS.hash(); A.some(x => x.id === id) ? read(id, false) : unread(false); };
BS.onRoute(route); route();
}
