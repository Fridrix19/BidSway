/*
 * Site data: offers, team, vacancies.
 * The backend can serve this file from the database in the same shape (see README.md, "Data").
 */
window.SOURCES = ['FB', 'Google', 'Push', 'SEO', 'ASO', 'In-app', 'Telegram'];
window.OFFERS = [
  { no: '0142', geo: 'DE', country: 'Германия', v: 'casino', model: 'CPA', rate: 'CPA 130 $', rateN: 130, traf: ['FB', 'Push', 'ASO'], hold: 7, cap: 50, kpi: 'Депозит от 20 €', st: 'Одобрено', hot: 1, age: 1, code: 'Шпрее' },
  { no: '0157', geo: 'BR', country: 'Бразилия', v: 'bet', model: 'RevShare', rate: 'RevShare 45 %', rateN: 0, traf: ['SEO', 'Telegram'], hold: 14, cap: 0, kpi: 'Ставки на 3 события', st: 'Секретно', age: 3, code: 'Карнавал' },
  { no: '0163', geo: 'CA', country: 'Канада', v: 'casino', model: 'CPA', rate: 'CPA 160 $', rateN: 160, traf: ['Google', 'In-app'], hold: 7, cap: 30, kpi: 'Депозит от 30 CAD', st: 'Одобрено', age: 4, code: 'Клён' },
  { no: '0171', geo: 'PL', country: 'Польша', v: 'casino', model: 'CPA', rate: 'CPA 95 $', rateN: 95, traf: ['FB', 'Push'], hold: 7, cap: 80, kpi: 'Депозит от 50 PLN', st: 'Одобрено', age: 6, code: 'Висла' },
  { no: '0178', geo: 'MX', country: 'Мексика', v: 'bet', model: 'CPA', rate: 'CPA 70 $', rateN: 70, traf: ['Push', 'In-app'], hold: 10, cap: 100, kpi: 'Первая ставка от 10 $', st: 'В работе', hot: 1, age: 2, code: 'Текила' },
  { no: '0184', geo: 'AU', country: 'Австралия', v: 'casino', model: 'CPA', rate: 'CPA 180 $', rateN: 180, traf: ['SEO', 'Google'], hold: 14, cap: 20, kpi: 'Депозит от 30 AUD', st: 'Секретно', age: 9, code: 'Бумеранг' },
  { no: '0189', geo: 'IT', country: 'Италия', v: 'casino', model: 'Hybrid', rate: '60 $ + 25 %', rateN: 60, traf: ['FB', 'Google'], hold: 10, cap: 40, kpi: 'Депозит от 20 €', st: 'Одобрено', age: 5, code: 'Колизей' },
  { no: '0192', geo: 'ES', country: 'Испания', v: 'bet', model: 'CPA', rate: 'CPA 85 $', rateN: 85, traf: ['Telegram', 'Push'], hold: 7, cap: 60, kpi: 'Первая ставка от 10 €', st: 'Одобрено', age: 7, code: 'Фламенко' },
  { no: '0196', geo: 'FI', country: 'Финляндия', v: 'casino', model: 'CPA', rate: 'CPA 210 $', rateN: 210, traf: ['SEO'], hold: 14, cap: 15, kpi: 'Депозит от 25 €', st: 'Секретно', hot: 1, age: 0, code: 'Полярная ночь' },
  { no: '0201', geo: 'IN', country: 'Индия', v: 'bet', model: 'RevShare', rate: 'RevShare 40 %', rateN: 0, traf: ['Telegram', 'In-app', 'Push'], hold: 14, cap: 0, kpi: 'Активный игрок 7 дней', st: 'Одобрено', age: 11, code: 'Муссон' },
  { no: '0205', geo: 'TR', country: 'Турция', v: 'casino', model: 'CPA', rate: 'CPA 90 $', rateN: 90, traf: ['FB', 'Push', 'In-app'], hold: 7, cap: 70, kpi: 'Депозит от 300 TRY', st: 'В работе', age: 8, code: 'Босфор' },
  { no: '0208', geo: 'AT', country: 'Австрия', v: 'casino', model: 'CPA', rate: 'CPA 140 $', rateN: 140, traf: ['Google', 'ASO'], hold: 7, cap: 30, kpi: 'Депозит от 20 €', st: 'Одобрено', age: 12, code: 'Вальс' },
  { no: '0213', geo: 'CL', country: 'Чили', v: 'bet', model: 'CPA', rate: 'CPA 65 $', rateN: 65, traf: ['FB', 'Push'], hold: 10, cap: 90, kpi: 'Первая ставка от 5 $', st: 'Одобрено', age: 14, code: 'Анды' },
  { no: '0217', geo: 'NZ', country: 'Новая Зеландия', v: 'casino', model: 'CPA', rate: 'CPA 170 $', rateN: 170, traf: ['SEO', 'Google'], hold: 14, cap: 20, kpi: 'Депозит от 30 NZD', st: 'Секретно', age: 10, code: 'Киви' },
  { no: '0220', geo: 'PT', country: 'Португалия', v: 'casino', model: 'Hybrid', rate: '50 $ + 20 %', rateN: 50, traf: ['FB', 'Telegram'], hold: 10, cap: 40, kpi: 'Депозит от 20 €', st: 'Одобрено', age: 13, code: 'Порто' },
  { no: '0224', geo: 'NG', country: 'Нигерия', v: 'bet', model: 'RevShare', rate: 'RevShare 35 %', rateN: 0, traf: ['Telegram', 'Push', 'In-app'], hold: 14, cap: 0, kpi: 'Активный игрок 7 дней', st: 'В работе', age: 15, code: 'Сафари' },
  { no: '0229', geo: 'CZ', country: 'Чехия', v: 'casino', model: 'CPA', rate: 'CPA 110 $', rateN: 110, traf: ['FB', 'Google', 'Push'], hold: 7, cap: 40, kpi: 'Депозит от 500 CZK', st: 'Одобрено', age: 16, code: 'Пльзень' },
  { no: '0233', geo: 'JP', country: 'Япония', v: 'casino', model: 'CPA', rate: 'CPA 190 $', rateN: 190, traf: ['ASO', 'In-app'], hold: 14, cap: 25, kpi: 'Депозит от 3000 JPY', st: 'Секретно', hot: 1, age: 1, code: 'Сакура' }
];
window.VERT = { casino: 'Казино', bet: 'Беттинг' };

/* team: code names, departments, dossier facts */
window.DEPTS = { lead: 'Руководство', aff: 'Вебмастера', biz: 'Бизнес', fin: 'Финансы', tech: 'Техника', sup: 'Саппорт' };
window.TEAM = [
  { id: 'chief', code: 'Шеф', role: 'Глава агентства', d: 'lead', img: BS_ROOT + 'assets/img/chief-cutout.webp', since: 1962, lang: 'RU, EN', geo: 'Весь мир', fact: 'Лично подписывает каждую выплату. По легенде — с 1962 года.', quote: 'Трафик — это доверие. Остальное — цифры.' },
  { id: 'x', code: 'Леди Икс', role: 'Заместитель шефа', d: 'lead', img: BS_ROOT + 'assets/img/cast/01-chief-f-01.webp', since: 2016, lang: 'RU, EN, DE', geo: 'Европа', fact: 'Отвечает за процессы и качество. Помнит каждого вебмастера по нику.', quote: 'Если процесс работает без меня — я сделала его правильно.' },
  { id: 'red', code: 'Рыжая', role: 'Аффилейт-менеджер', d: 'aff', img: BS_ROOT + 'assets/img/cast/02-affiliate-f-01.webp', since: 2021, lang: 'RU, EN', geo: 'Европа, Латам', fact: 'Ведёт новичков: связка, креативы, первые запуски.', quote: 'Первый депозит — праздник. Сотый — привычка.' },
  { id: 'quiet', code: 'Тихий', role: 'Аффилейт-менеджер', d: 'aff', img: BS_ROOT + 'assets/img/cast/02-affiliate-m-01.webp', since: 2022, lang: 'RU, EN, ES', geo: 'Латам', fact: 'Знает пуш-трафик Латинской Америки лучше, чем испанский.', quote: 'Меньше слов, больше FTD.' },
  { id: 'flint', code: 'Кремень', role: 'Сеньор-менеджер', d: 'aff', img: BS_ROOT + 'assets/img/cast/03-senior-f-01.webp', since: 2018, lang: 'RU, EN', geo: 'Tier-1', fact: 'Работает с командами от 1 000 FTD в месяц. Торгуется за ставку жёстко — за вас.', quote: 'Ставка обсуждается. Качество — нет.' },
  { id: 'smile', code: 'Улыбка', role: 'Бизнес-девелопер', d: 'biz', img: BS_ROOT + 'assets/img/cast/04-bizdev-m-01.webp', since: 2019, lang: 'RU, EN, PT', geo: 'Бразилия, Европа', fact: 'Приводит прямых рекламодателей. Ездит на все крупные конференции.', quote: 'Прямой оффер — лучший оффер.' },
  { id: 'countess', code: 'Графиня', role: 'Бизнес-девелопер', d: 'biz', img: BS_ROOT + 'assets/img/cast/04-bizdev-f-01.webp', since: 2020, lang: 'RU, EN, FR', geo: 'Азия, Африка', fact: 'Открывает новые ГЕО раньше, чем о них пишут в чатах.', quote: 'Новое ГЕО — новая история.' },
  { id: 'safe', code: 'Сейф', role: 'Финансист', d: 'fin', img: BS_ROOT + 'assets/img/cast/05-finance-m-01.webp', since: 2017, lang: 'RU, EN', geo: '—', fact: 'Отправляет выплаты каждый месяц по Net30. За всё время — ни одной задержки.', quote: 'Срок выплаты — святое.' },
  { id: 'abacus', code: 'Счёты', role: 'Финансист', d: 'fin', img: BS_ROOT + 'assets/img/cast/05-finance-f-01.webp', since: 2021, lang: 'RU, EN', geo: '—', fact: 'Ведёт сверку с рекламодателями и разбирает спорные лиды.', quote: 'Цифры не врут. Люди — иногда.' },
  { id: 'pixel', code: 'Пиксель', role: 'Техник', d: 'tech', img: BS_ROOT + 'assets/img/cast/06-tech-m-01.webp', since: 2019, lang: 'RU, EN', geo: '—', fact: 'Настраивает постбэк за 15 минут и знает все трекеры по имени.', quote: 'Не работает? Покажи постбэк.' },
  { id: 'line', code: 'Связь', role: 'Саппорт', d: 'sup', img: BS_ROOT + 'assets/img/cast/07-support-f-01.webp', since: 2022, lang: 'RU, EN, UA', geo: '—', fact: 'Отвечает в Telegram в среднем за 4 минуты. Даже ночью.', quote: 'Я на линии. Всегда.' }
];

/* vacancies */
window.JOBS = [
  { id: 'am', t: 'Аффилейт-менеджер', d: 'aff', f: 'Удалённо', lvl: 'Middle', pay: 'от 2 000 $ + % от оборота', do: ['Ведёте 30–50 вебмастеров', 'Подбираете офферы и связки', 'Разбираете статистику и спорные лиды'], need: ['Опыт в CPA от 1 года', 'Понимаете FB, push или ASO', 'Английский для переписки'] },
  { id: 'bd', t: 'Бизнес-девелопер', d: 'biz', f: 'Удалённо + конференции', lvl: 'Senior', pay: 'от 3 000 $ + % от сделок', do: ['Находите прямых рекламодателей', 'Ведёте переговоры о ставках и капах', 'Представляете агентство на конференциях'], need: ['Опыт в iGaming от 2 лет', 'Свои контакты операторов', 'Английский от B2'] },
  { id: 'fin', t: 'Финансовый аналитик', d: 'fin', f: 'Удалённо', lvl: 'Middle', pay: 'от 2 200 $', do: ['Сверка с рекламодателями', 'Ежемесячные выплаты агентам', 'Отчёты по марже и обороту'], need: ['Excel или SQL на уверенном уровне', 'Опыт с криптоплатежами', 'Внимательность к копейке'] },
  { id: 'dev', t: 'Backend-разработчик', d: 'tech', f: 'Удалённо', lvl: 'Senior', pay: 'от 4 000 $', do: ['Трекинг и постбэк-система', 'Антифрод-скоринг', 'API для вебмастеров и рекламодателей'], need: ['Go или Python от 4 лет', 'PostgreSQL, ClickHouse', 'Опыт highload'] },
  { id: 'sup', t: 'Саппорт-агент', d: 'sup', f: 'Удалённо, сменный график', lvl: 'Junior', pay: 'от 900 $', do: ['Отвечаете вебмастерам в Telegram', 'Помогаете с настройкой ссылок', 'Передаёте сложные вопросы менеджерам'], need: ['Грамотный русский и базовый английский', 'Готовность к сменам', 'Интерес к арбитражу'] },
  { id: 'des', t: 'Дизайнер креативов', d: 'aff', f: 'Удалённо', lvl: 'Middle', pay: 'от 1 800 $', do: ['Баннеры и видео под ГЕО', 'Прелендинги в стиле оффера', 'А/Б-варианты для тестов'], need: ['Портфолио с рекламными креативами', 'Figma, After Effects', 'Понимаете, что такое CTR'] }
];
