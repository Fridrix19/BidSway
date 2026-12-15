# BidSway — сайт

Статический сайт: HTML, CSS и JS без сборки. Заливается на любой хостинг как есть.

## Структура

```
/                      главная
/offers/               офферы         /offers/#op-0142 — досье оффера, /offers/#betting+telegram — фильтры
/webmasters/           вебмастерам
/advertisers/          рекламодателям
/about/  /team/  /careers/            агентство   /team/#smile — досье агента, /team/#finance — отдел
/media/                медиа          /media/#payday — статья
/faq/                  FAQ            /faq/#q3 — вопрос
/contacts/             контакты
/privacy/ /terms/ /cookies/           юридические страницы
404.html

assets/css/main.css        все стили
assets/js/config.js        настройки: адреса API, кабинет, админка, контакты, пресс-кит
assets/js/data.js          данные: офферы, команда, вакансии
assets/js/core.js          шапка, подвал, меню, формы, общие функции (window.BS)
assets/js/pages/*.js       скрипт конкретной страницы
assets/js/vendor/          lottie (стикеры на главной)
assets/img/  assets/lottie/
```

Ссылки — только чистые: `/offers/`, без `index.html` и `?id=`. Внутреннее состояние страниц живёт в якоре `#`.

## Как залить

1. Скопировать содержимое папки в корень сайта (`public_html`, `www`, `/var/www/bidsway`).
2. Включить HTTPS (Let's Encrypt у любого хостера).
3. Сервер:
   * **Apache / обычный хостинг** — всё уже в `.htaccess`: HTTPS, без www, заголовки безопасности, 404, кэш, запрет листинга и служебных файлов.
   * **nginx** — взять блоки из `nginx.conf.example`.
   * **Netlify, Cloudflare Pages** — заголовки в `_headers`, 404 подхватится сам.
4. Заменить домен `bidsway.com` в `robots.txt`, `sitemap.xml`, `nginx.conf.example`, если он другой.

Сайт работает и в корне домена, и в подпапке, например на GitHub Pages (`https://fridrix19.github.io/BidSway/`):
в разметке пути относительные, а скрипты берут адрес сайта из `window.BS_ROOT` (его вычисляет `config.js`).

### GitHub Pages

Settings → Pages → Source: Deploy from a branch → `main`, папка `/ (root)`. Файл `.nojekyll` уже лежит в корне.
Формы на GitHub Pages не работают: там нет сервера, который принял бы заявку. Для них нужен свой хостинг с бэкендом.

## Что заменить перед запуском

`assets/js/config.js`:

| Ключ | Сейчас | Что это |
|---|---|---|
| `links.telegramChannel` | `https://t.me/bidsway` | канал агентства |
| `links.tgWebmasters / tgAdvertisers / tgSupport` | `bidsway_aff / _biz / _help` | дежурные отделов, кнопки «Написать» |
| `links.pressEmail` | `press@bidsway.com` | почта прессы |
| `links.pressKit.*` | `/press/...` | архивы пресс-кита: положить файлы в `/press/` |
| `cabinet.login / signup` | `/cabinet/login/`, `/cabinet/signup/` | страницы входа и регистрации (уже есть на сайте) |
| `cabinet.home` | `/cabinet/` | куда попадает агент после входа |
| `auth.login / signup / reset` | `null` | адреса API входа и регистрации; `null` — не подключено, формы показывают «скоро откроется» |
| `admin` | `/admin/` | админка |

Ники на странице «Контакты» стоят прямо в разметке (`contacts/index.html`, блок `.hand`) — поменять там же.
Личный Telegram агента — поле `tg` у человека в `TEAM` (`https://t.me/ник`); без него кнопка ведёт на дежурного отдела.
`.well-known/security.txt` — почта для сообщений об уязвимостях.

## Бэкенд

### Формы

Каждая форма шлёт `POST` с `Content-Type: application/json` на адрес из `config.js → api` и ждёт ответ `2xx`.
Любой другой ответ или тишина дольше `timeoutMs` — пользователь видит сообщение об ошибке, форма не сбрасывается.

| Форма | Ключ | Адрес | Поля |
|---|---|---|---|
| «Взять задание» (главная, вебмастерам) | `apply` | `/api/v1/leads/webmaster` | `telegram` |
| Бриф рекламодателя | `brief` | `/api/v1/leads/advertiser` | `company`, `site`, `contact`, `task` |
| Отклик на вакансию | `job` | `/api/v1/leads/job` | `vacancy`, `telegram`, `link`, `about` |
| Контакты | `contact` | `/api/v1/leads/contact` | `topic`, `name`, `contact`, `message` |
| Вопрос Шефу (FAQ) | `question` | `/api/v1/leads/question` | `question`, `telegram` |

В каждом запросе ещё `page` (путь страницы) и `sentAt` (ISO-время).

Защита на стороне сайта: скрытое поле-ловушка `website` и проверка, что форму не отправили быстрее 2,5 секунды.
Это отсекает простых ботов. На сервере обязательно:

* проверить и обрезать все поля заново, не доверять клиенту;
* лимит запросов с одного IP (в `nginx.conf.example` есть пример `limit_req`);
* принимать только `application/json` и только со своего домена (`Origin`);
* при необходимости — капча на стороне сервера после N запросов.

### Данные

`data.js` объявляет `window.OFFERS`, `window.TEAM`, `window.JOBS`, `window.DEPTS`, `window.VERT`, `window.SOURCES`.
Чтобы управлять ими из админки, бэкенд отдаёт этот же файл по адресу `/assets/js/data.js`, сгенерированный из базы
в той же форме. Ядро экранирует все строки перед выводом, так что HTML из базы в страницу не попадёт.

### Личный кабинет и админка

Кнопки «Вход» и «Регистрация» ведут на `cabinet.login` и `cabinet.signup`. Кабинет и админка — отдельные приложения
на `/cabinet/` и `/admin/` (закрыты от поисковиков в `robots.txt`) или на поддомене.
Админку лучше дополнительно закрыть по IP или VPN.

### Вход и регистрация

Страницы `/cabinet/login/` и `/cabinet/signup/` лежат на сайте и закрыты от поисковиков (`noindex`, `robots.txt`).
Пока `auth.login` и `auth.signup` в `config.js` равны `null`, формы проверяют поля и показывают «скоро откроется».
Чтобы подключить, впишите адреса API:

| Форма | Ключ | Тело запроса |
|---|---|---|
| Вход | `auth.login` | `login` (почта или @telegram), `password`, `remember` |
| Регистрация | `auth.signup` | `role` (`webmaster` / `advertiser`), `email`, `telegram`, `password` |

Ответ `2xx` — переход на `redirect` из JSON-ответа (только путь на этом же сайте) или на `cabinet.home`.
Ошибка — текст из поля `message` показывается под формой. Сессию сервер ставит сам cookie (`HttpOnly; Secure; SameSite=Lax`).
`auth.reset` — адрес страницы «Забыли пароль?»; пока `null`, ссылка подсказывает написать в саппорт.

Если API или кабинет переезжают на другой домен, добавьте его в `Content-Security-Policy`:
`connect-src` — для API, `form-action` — если формы будут отправляться туда напрямую.
CSP задана в трёх местах: `.htaccess`, `_headers`, `nginx.conf.example`, а также мета-тегом в каждой странице.

## Безопасность

* Строгая CSP: скрипты только с домена, без inline-скриптов и `eval`; шрифты — только Google Fonts.
* HSTS, `nosniff`, запрет встраивания во фреймы, `Referrer-Policy`, `Permissions-Policy`, `COOP`.
* Внешние ссылки открываются с `rel="noopener noreferrer"`.
* Сайт не ставит cookies и не подключает аналитику. Если подключите метрику — обновите `/cookies/` и CSP.

## Шрифты

Подключаются с Google Fonts. Чтобы не зависеть от Google (и не передавать ему IP посетителей), скачайте woff2
(Fira Sans Extra Condensed, Manrope, Pangolin, Rubik) в `assets/fonts/`, опишите их через `@font-face` в начале
`main.css`, уберите `<link>` на fonts.googleapis.com из страниц и Google-домены из CSP.

## Локальный просмотр

```
python -m http.server 8780
```

и открыть http://localhost:8780/.
