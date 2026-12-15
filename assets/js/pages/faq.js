{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const motion = window.MOTION, nb = BS.nb;
const C = { start: 'Новичкам', traffic: 'Трафик', pay: 'Выплаты', tech: 'Трекинг', adv: 'Рекламодателям' };
const Q = [
  ['start', 'Нужен опыт в арбитраже?', 'Нет. Новичку агент подберёт оффер с низким порогом входа, выдаст связку и креативы и проверит первые запуски.'],
  ['start', 'Сколько стоит вступление?', 'Ничего. Регистрация, кабинет, креативы и личный агент бесплатны. Агентство зарабатывает на разнице со ставкой рекламодателя.'],
  ['start', 'Как получить первое задание?', 'Оставьте Telegram в анкете — агент напишет в течение рабочего дня, выдаст кодовое имя, доступ в кабинет и первый оффер.'],
  ['start', 'Можно работать командой?', 'Да. Заведём субаккаунты, статистика по каждому байеру, выплата одной суммой или раздельно.'],
  ['start', 'Что такое ранги агентства?', 'Стажёр, Агент, Спецагент и Резидент. Ранг растёт с выплатами за месяц и открывает индивидуальные ставки, капы и частые выплаты.'],
  ['traffic', 'Какой трафик принимаете?', 'FB, Google, push, SEO, ASO, in-app и Telegram. Список разрешённых источников указан в досье каждого оффера.'],
  ['traffic', 'Что запрещено?', 'Фрод, боты, мотивированный трафик, спам и брендовый контекст без согласования. Нарушение — заморозка выплат по операции до разбора.'],
  ['traffic', 'Можно свои креативы?', 'Можно, после проверки агентом. Креативы с обещанием гарантированного выигрыша не пропускаем.'],
  ['traffic', 'Есть прелендинги?', 'Да, готовые под каждое ГЕО. Нужен свой — сделает дизайнер агентства, обычно за 1–2 дня.'],
  ['traffic', 'Что такое кап?', 'Максимальное число депозитов в день, которое рекламодатель оплачивает по офферу. Превышение капа агент согласует заранее.'],
  ['pay', 'Когда приходят выплаты?', 'Каждую среду за лиды, прошедшие холд. Спецагенты и Резиденты получают вторую выплату по понедельникам.'],
  ['pay', 'Что такое холд?', 'Срок проверки лида рекламодателем — от 7 до 14 дней в зависимости от оффера. После холда деньги уходят в ближайшую выплату.'],
  ['pay', 'Есть минимальная сумма вывода?', 'Есть, она зависит от способа выплаты. Точную сумму агент назовёт при регистрации.'],
  ['pay', 'Какие способы выплаты?', 'USDT TRC20 и ERC20, BTC, банковская карта, счёт юрлица и Capitalist.'],
  ['pay', 'Что если лид не засчитали?', 'Агент поднимает его на сверке во вторник и показывает ответ рекламодателя. Спорные случаи с чистыми данными решаем в пользу вебмастера.'],
  ['tech', 'Как настроить постбэк?', 'В кабинете есть шаблоны для Keitaro, Binom и других трекеров. Если не работает — техник агентства поможет за 15 минут.'],
  ['tech', 'Есть API?', 'Да: статистика, офферы и ссылки. Ключ выдаётся в кабинете, документацию пришлёт агент.'],
  ['tech', 'Как часто обновляется статистика?', 'В реальном времени по кликам и регистрациям, депозиты — по мере передачи от рекламодателя, обычно за минуты.'],
  ['tech', 'Можно субаккаунты и метки?', 'Да, до пяти меток на ссылку. Они приходят в постбэк и видны в отчётах.'],
  ['adv', 'Каких рекламодателей берёте?', 'Только лицензированные казино и букмекеров. Перед запуском проверяем лицензию, выплаты игрокам и отзывы.'],
  ['adv', 'Как быстро запуск?', 'Первый трафик — через 48–72 часа после брифа и настройки трекинга. Тест длится 1–2 недели.'],
  ['adv', 'Как вы боретесь с фродом?', 'Автоматический антифрод на входе, ручная проверка источников агентом и еженедельная сверка. Подтверждённый фрод не оплачивается.'],
  ['adv', 'Какие модели оплаты?', 'CPA, RevShare и Hybrid. Модель выбираем под экономику игрока и горизонт окупаемости.'],
  ['adv', 'Можно ограничить источники?', 'Да. Запрещённые источники, ГЕО и креативы фиксируем в брифе, агенты получают их вместе с оффером.']
].map(([c, q, a], i) => ({ id: 'q' + (i + 1), c, q, a }));
$('#fqN').textContent = Q.length; $('#fqC').textContent = Object.keys(C).length;

$('#fqCats').innerHTML = `<span>Рубрика</span><button class="chip" type="button" data-c="all" aria-pressed="true">Все</button>` + Object.keys(C).map(k => `<button class="chip" type="button" data-c="${k}" aria-pressed="false">${C[k]}</button>`).join('');
$('#fqList').innerHTML = Object.keys(C).map(k => `<div class="fq-sec" data-c="${k}" id="sec-${k}"><h3>${C[k]}</h3>${Q.filter(x => x.c === k).map(x => `<details id="${x.id}" data-c="${k}"><summary data-t="${nb(x.q)}">${nb(x.q)}</summary><div class="ans"><p data-t="${nb(x.a)}">${nb(x.a)}</p><button class="lnk" type="button" data-link="${x.id}">Ссылка на вопрос</button></div></details>`).join('')}</div>`).join('');
$('#fqToc').innerHTML = Object.keys(C).map(k => `<a href="#sec-${k}" data-c="${k}">${C[k]}<sup>${Q.filter(x => x.c === k).length}</sup></a>`).join('');

const st = { q: '', c: 'all' };
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function mark(el, re) { el.innerHTML = re ? el.dataset.t.replace(re, '<mark>$1</mark>') : el.dataset.t; }
function render() {
  const q = st.q.trim(), re = q.length > 1 ? new RegExp('(' + esc(q).replace(/\s+/g, '[\\s\\u00a0]+') + ')', 'gi') : null; let n = 0;
  $$('#fqList details').forEach(d => { const x = Q.find(y => y.id === d.id);
    const ok = (st.c === 'all' || x.c === st.c) && (!re || re.test(x.q + ' ' + x.a)); if (re) re.lastIndex = 0;
    d.hidden = !ok; if (ok) n++;
    mark(d.querySelector('summary'), ok ? re : null); mark(d.querySelector('.ans p'), ok ? re : null);
    if (re && ok) d.open = true; });
  $$('.fq-sec').forEach(s => s.hidden = !s.querySelector('details:not([hidden])'));
  $('#fqCnt').textContent = n; $('#fqW').textContent = plural(n, 'вопрос', 'вопроса', 'вопросов');
  $('#fqEmpty').hidden = n > 0;
  $$('#fqToc a').forEach(a => a.classList.toggle('dim', !$(`#sec-${a.dataset.c}`).querySelector('details:not([hidden])')));
}
let qt; $('#fq').addEventListener('input', e => { clearTimeout(qt); qt = setTimeout(() => { st.q = e.target.value; if (!st.q.trim()) $$('#fqList details').forEach(d => d.open = false); render(); }, 120); });
$('#fqCats').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; st.c = b.dataset.c; $$('#fqCats .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); render(); });
$('#fqAll').addEventListener('click', e => { const vis = $$('#fqList details:not([hidden])'), open = vis.some(d => !d.open); vis.forEach(d => d.open = open); e.target.textContent = open ? 'Свернуть все' : 'Раскрыть все'; });
$('#fqList').addEventListener('click', e => { const b = e.target.closest('[data-link]'); if (!b) return; const url = location.origin + location.pathname + '#' + b.dataset.link; history.replaceState(null, '', '#' + b.dataset.link);
  navigator.clipboard?.writeText(url).then(() => toast('Ссылка на вопрос скопирована.'), () => toast('Ссылка в адресной строке — скопируйте её.')); });

// toc: highlight the section in view
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('#fqToc a').forEach(a => a.classList.toggle('on', a.dataset.c === e.target.dataset.c)); }), { rootMargin: '-40% 0px -55% 0px' });
$$('.fq-sec').forEach(s => io.observe(s));

// deep link to a question
const h = location.hash.slice(1), d0 = h && document.getElementById(h);
if (d0 && d0.tagName === 'DETAILS') { d0.open = true; d0.classList.add('hit'); setTimeout(() => d0.scrollIntoView({ block: 'center' }), 50); }
render();

// ask form
$('#askForm').addEventListener('submit', e => { e.preventDefault(); const f = e.target, q = $('#aQ').value.trim(), tg = $('#aTg').value.trim().replace(/^@?/, '@');
  const err = q.length < 5 ? ['aQ', 'Напишите вопрос — хотя бы пару слов.'] : !/^@[A-Za-z0-9_]{5,32}$/.test(tg) ? ['aTg', 'Нужен ник в Telegram: от 5 символов, латиница, цифры и подчёркивание.'] : null;
  if (err) return BS.shake(f, $('#' + err[0]), err[1], $('#aErr'));
  $('#aErr').textContent = '';
  BS.send('question', { question: q, telegram: tg }, f).then(() => {
    f.hidden = true; $('#aDone').textContent = `Вопрос у Шефа. Ответ придёт в Telegram: ${tg}.`;
  }).catch(() => {}); });
}
