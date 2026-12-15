/* Shared layer: header, footer, navigation, helpers, forms. Loaded on every page before the page script. */
(() => {
'use strict';
const CFG = window.BS_CONFIG;
const page = document.body.dataset.page || 'home';
const $ = s => document.querySelector(s);
const MOTION = matchMedia('(prefers-reduced-motion: no-preference)').matches;
window.MOTION = MOTION;

/* ---------- helpers ---------- */
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ESC[c]);
// Escapes every string in a data tree once, so templates can print values as HTML safely.
const clean = v => typeof v === 'string' ? esc(v) : Array.isArray(v) ? v.map(clean) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clean(x)])) : v;
// Typography: short words, prepositions and conjunctions never hang at a line end;
// particles stick to the previous word, numbers to their units, dashes to the word before.
const NB_SHORT = /(?<![А-Яа-яЁёA-Za-z0-9\-])([А-Яа-яЁё]{1,2}|или|как|для|без|под|над|при|про|что|где|чем|это|так|уже|еще|ещё|все|всё|его|её|их|ним|них) (?=\S)/gi;
const NB_PART = /(?<=\S) (ли|же|бы|ж)(?![А-Яа-яЁёA-Za-z0-9])/g;
const NB_DASH = / (—|–)(?= )/g;
const NB_UNIT = /(\d) (\$|%|€|₽|FTD|мин|ч|дн|дней|дня|день|лет|год|года|час|часа|часов|МБ|КБ|млн|тыс|мс|сек)(?![А-Яа-яЁёA-Za-z])/g;
const NB_NUM = /(\d) (\d{3})(?!\d)/g;
const nb = s => String(s).replace(NB_SHORT, '$1\u00a0').replace(NB_PART, '\u00a0$1').replace(NB_DASH, '\u00a0$1').replace(NB_UNIT, '$1\u00a0$2').replace(NB_NUM, '$1\u00a0$2');
const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE)$/;
function typeset(root) {
  if (root.nodeType === 3) return fix(root);
  if (root.nodeType !== 1 || SKIP.test(root.nodeName)) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => SKIP.test(n.parentNode.nodeName) ? 2 : 1 });
  for (let n; (n = w.nextNode());) fix(n);
}
// a short word before an inline element (`Как <em>мы</em>`) binds to it too
const NB_TAIL = new RegExp(NB_SHORT.source.replace('(?=\\S)', '$'), 'i');
function fix(n) { let t = nb(n.data); if (n.nextSibling && n.nextSibling.nodeType === 1) t = t.replace(NB_TAIL, '$1\u00a0'); if (t !== n.data) n.data = t; }
const hash = () => decodeURIComponent(location.hash.slice(1));
const setHash = (h, push = true) => history[push ? 'pushState' : 'replaceState'](null, '', h ? '#' + h : location.pathname + location.search);
const onRoute = fn => { addEventListener('popstate', fn); addEventListener('hashchange', fn); };

const plural = (n, one, few, many) => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 10 || b >= 20) ? few : many; };

/* ---------- data: escaped once, safe to print as HTML ---------- */
['SOURCES', 'OFFERS', 'VERT', 'DEPTS', 'TEAM', 'JOBS'].forEach(k => { if (window[k]) window[k] = clean(window[k]); });
const unit = s => String(s).replace(/ (\$|%|€|дн)/g, '\u00a0$1');
const caseCard = o => `<article class="case${o.hot ? ' hot' : ''}" data-no="${o.no}" data-v="${o.v}"><div class="row"><span>Операция № ${o.no}</span><span>${o.geo}</span></div>
  <h3>${VERT[o.v]}, ${o.country}</h3><div class="rate">${unit(o.rate)}</div><dl><dt>Трафик</dt><dd>${o.traf.join(', ')}</dd><dt>Холд</dt><dd>${o.hold} ${plural(o.hold, 'день', 'дня', 'дней')}</dd></dl>
  <a class="go" href="${BS_ROOT}offers/#op-${o.no}">Открыть досье →</a><span class="stamp${o.st === 'В работе' ? ' navy' : ''}">${o.st}</span></article>`;
window.plural = plural; window.caseCard = caseCard;

/* ---------- site map ---------- */
const P = {
  home: ['Главная', BS_ROOT], offers: ['Офферы', BS_ROOT + 'offers/'], aff: ['Вебмастерам', BS_ROOT + 'webmasters/'], adv: ['Рекламодателям', BS_ROOT + 'advertisers/'],
  about: ['Об агентстве', BS_ROOT + 'about/'], team: ['Команда', BS_ROOT + 'team/'], careers: ['Вакансии', BS_ROOT + 'careers/'], media: ['Медиа', BS_ROOT + 'media/'],
  faq: ['FAQ', BS_ROOT + 'faq/'], contacts: ['Контакты', BS_ROOT + 'contacts/']
};
const agency = ['about', 'team', 'careers'];
const JOIN = $('#join') ? '#join' : BS_ROOT + '#join';
const A = k => `<a href="${P[k][1]}"${k === page ? ' aria-current="page"' : ''}>${P[k][0]}</a>`;
const ext = (href, text) => `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${text}</a>`;

/* ---------- torn paper edges ---------- */
function torn(seed, amp, steps) {
  let s = seed; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const top = [], bot = [];
  for (let i = 0; i <= steps; i++) { const x = (i / steps * 100).toFixed(2); top.push(`${x}% ${(r() * amp).toFixed(2)}%`); bot.push(`${x}% ${(100 - r() * amp).toFixed(2)}%`); }
  return `polygon(${top.join(',')},${bot.reverse().join(',')})`;
}
document.documentElement.style.setProperty('--torn', torn(7, 6, 60));
document.documentElement.style.setProperty('--torn-s', torn(3, 2.2, 28));

/* ---------- header ---------- */
const hdr = $('#hdr');
if (hdr) {
  hdr.outerHTML = `<a class="skip" href="#main">К содержанию</a><div class="prog" id="prog" aria-hidden="true"></div>
<header class="wrap nav" id="nav">
  <a class="logo-link" href="${BS_ROOT}" aria-label="BidSway — на главную"><img class="logo" src="${BS_ROOT}assets/img/wordmark-dark.svg" alt="BID$WAY" width="110" height="30"></a>
  <ul class="menu">
    <li>${A('offers')}</li><li>${A('aff')}</li><li>${A('adv')}</li>
    <li class="dd${agency.includes(page) ? ' on' : ''}"><button type="button" aria-expanded="false" aria-controls="ddAgency">Агентство <i aria-hidden="true"></i></button>
      <div class="dd-panel" id="ddAgency"><span class="dd-tab">Отдел кадров</span>${agency.map(A).join('')}</div></li>
    <li>${A('media')}</li><li>${A('faq')}</li>
  </ul>
  <a class="login" href="${esc(CFG.cabinet.login)}">Войти</a>
  <a class="btn" href="${JOIN}">Стать агентом</a>
  <button class="burger" type="button" aria-label="Открыть меню" aria-expanded="false" aria-controls="msheet"><span></span><span></span><span></span></button>
</header>
<div class="msheet" id="msheet" hidden>
  <div class="msheet-top"><img src="${BS_ROOT}assets/img/wordmark-dark.svg" alt="BID$WAY"><button class="msheet-x" type="button" aria-label="Закрыть меню">×</button></div>
  <nav aria-label="Все разделы"><ol>${Object.keys(P).map(k => `<li>${A(k)}</li>`).join('')}</ol></nav>
  <div class="msheet-bot"><a class="btn btn--red" href="${JOIN}">Стать агентом</a><a class="login" href="${esc(CFG.cabinet.login)}">Войти</a></div>
</div>`;
  document.querySelectorAll('.msheet li').forEach((li, i) => li.style.setProperty('--i', i));
}
const main = $('main'); if (main && !main.id) main.id = 'main';

/* ---------- footer ---------- */
const ftr = $('#ftr');
if (ftr) ftr.outerHTML = `<footer><div class="wrap">
  <div class="cols"><div><a href="${BS_ROOT}"><img src="${BS_ROOT}assets/img/wordmark-dark.svg" alt="BID$WAY"></a><p class="ftr-about">CPA-сеть для iGaming. Агентство, где ваш трафик — главное задание.</p></div>
    <div><h4>Вебмастерам</h4><ul><li>${A('offers')}</li><li>${A('aff')}</li><li>${A('faq')}</li></ul></div>
    <div><h4>Агентство</h4><ul><li>${A('about')}</li><li>${A('team')}</li><li>${A('careers')}</li><li>${A('media')}</li></ul></div>
    <div><h4>Связь</h4><ul><li>${A('adv')}</li><li>${A('contacts')}</li><li>${ext(CFG.links.telegramChannel, 'Telegram-канал')}</li></ul></div></div>
  <div class="fine"><span>© ${new Date().getFullYear()} BidSway. Все операции засекречены, кроме выплат.</span>
    <span class="legal"><a href="${BS_ROOT}privacy/">Политика конфиденциальности</a><a href="${BS_ROOT}terms/">Условия</a><a href="${BS_ROOT}cookies/">Cookies</a></span></div>
</div></footer>`;

/* ---------- toast ---------- */
let toastT;
function toast(msg) {
  let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = msg; t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3200);
}

/* ---------- links from config: data-link="telegramChannel", data-press="logos" ---------- */
document.querySelectorAll('[data-link]').forEach(a => { const v = CFG.links[a.dataset.link]; if (typeof v === 'string') { a.href = v; if (/^https?:/.test(v)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } } });
document.querySelectorAll('[data-press]').forEach(a => { const v = CFG.links.pressKit[a.dataset.press]; if (v) a.href = v; });
document.querySelectorAll('[data-mail]').forEach(a => { a.href = 'mailto:' + CFG.links.pressEmail; if (!a.textContent.trim()) a.textContent = CFG.links.pressEmail; });

/* ---------- dropdown ---------- */
const dd = $('.dd'), ddBtn = dd && dd.querySelector('button');
if (dd) {
  const set = v => { dd.classList.toggle('open', v); ddBtn.setAttribute('aria-expanded', v); };
  ddBtn.addEventListener('click', () => set(!dd.classList.contains('open')));
  dd.addEventListener('mouseenter', () => matchMedia('(hover: hover)').matches && set(true));
  dd.addEventListener('mouseleave', () => matchMedia('(hover: hover)').matches && set(false));
  document.addEventListener('click', e => !dd.contains(e.target) && set(false));
  document.addEventListener('keydown', e => e.key === 'Escape' && dd.classList.contains('open') && (set(false), ddBtn.focus()));
}

/* ---------- burger sheet ---------- */
const sheet = $('#msheet'), burger = $('.burger');
if (sheet) {
  const open = v => { sheet.hidden = !v; void sheet.offsetWidth; sheet.classList.toggle('open', v); burger.setAttribute('aria-expanded', v); document.documentElement.classList.toggle('lock', v); (v ? sheet.querySelector('.msheet-x') : burger).focus(); };
  burger.addEventListener('click', () => open(true));
  sheet.querySelector('.msheet-x').addEventListener('click', () => open(false));
  sheet.addEventListener('click', e => e.target.closest('a') && open(false));
  document.addEventListener('keydown', e => e.key === 'Escape' && !sheet.hidden && open(false));
}

/* ---------- sticky nav and reading line ---------- */
const nav = $('#nav'); let lastY = scrollY;
const onScroll = () => {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  $('#prog').style.setProperty('--p', max > 0 ? y / max : 0);
  nav.classList.toggle('stuck', y > 4);
  if (y > 400 && y > lastY + 4 && !(dd && dd.classList.contains('open'))) nav.classList.add('away'); else if (y < lastY - 4 || y <= 400) nav.classList.remove('away');
  lastY = y;
};
if (nav) { addEventListener('scroll', onScroll, { passive: true }); onScroll(); }

/* ---------- reveal on scroll ---------- */
const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), seen.unobserve(e.target))), { threshold: .15 });
const observeReveal = root => (root || document).querySelectorAll('.reveal:not(.in)').forEach(n => seen.observe(n));
observeReveal();
// Headings never run past the screen: on narrow screens a heading that does not fit is set smaller until it does.
function fitHeads(root) {
  if (innerWidth > 760 || !root || !root.querySelectorAll) return;
  const list = root.matches && root.matches('h1, h2, h3') ? [root] : root.querySelectorAll('h1, h2, h3');
  list.forEach(h => {
    h.style.fontSize = '';
    if (!h.clientWidth) return;
    let fs = parseFloat(getComputedStyle(h).fontSize), n = 0;
    while (h.scrollWidth > h.clientWidth + 1 && fs > 18 && n++ < 40) { fs -= 1.5; h.style.fontSize = fs + 'px'; }
  });
}
let fitT; addEventListener('resize', () => { clearTimeout(fitT); fitT = setTimeout(() => fitHeads(document.body), 150); });
document.fonts && document.fonts.ready.then(() => fitHeads(document.body));
typeset(document.body); fitHeads(document.body);
new MutationObserver(ms => { ms.forEach(m => m.addedNodes.forEach(n => { typeset(n); fitHeads(n.nodeType === 1 ? n : n.parentElement); })); observeReveal(); }).observe(document.body, { childList: true, subtree: true });

/* ---------- accordion: smooth, one open at a time ---------- */
document.querySelectorAll('.faq details').forEach(d => {
  const sum = d.querySelector('summary'), ans = d.querySelector('.ans');
  sum.addEventListener('click', e => {
    if (!MOTION) return; e.preventDefault();
    if (d.open) { ans.animate([{ height: ans.offsetHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 260, easing: 'ease-in' }).onfinish = () => d.open = false; }
    else { d.closest('.faq').querySelectorAll('details[open]').forEach(o => o !== d && o.querySelector('summary').click()); d.open = true; ans.animate([{ height: '0px', opacity: 0 }, { height: ans.offsetHeight + 'px', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.9,.25,1)' }); }
  });
});

/* ---------- tap to declassify ---------- */
document.querySelectorAll('main .redact').forEach(r => {
  r.tabIndex = 0; r.setAttribute('role', 'button'); r.title = 'Рассекретить';
  const open = () => r.classList.add('open'); r.addEventListener('click', open); r.addEventListener('keydown', e => e.key === 'Enter' && open());
});

/* ---------- forms ---------- */
const loadedAt = Date.now();
// Adds a hidden trap field: bots fill it, people never see it.
document.querySelectorAll('form[data-form]').forEach(f => f.insertAdjacentHTML('beforeend', '<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">'));
const isBot = form => (form.querySelector('.hp') || {}).value || Date.now() - loadedAt < 2500;

async function send(kind, payload, form) {
  if (form && isBot(form)) return true;
  const btn = form && form.querySelector('[type=submit]');
  if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), CFG.timeoutMs);
  try {
    const r = await fetch(CFG.api[kind], {
      method: 'POST', credentials: 'same-origin', signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...payload, page: location.pathname, sentAt: new Date().toISOString() })
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return true;
  } catch (e) {
    toast('Не получилось отправить. Попробуйте ещё раз или напишите нам в Telegram.');
    throw e;
  } finally {
    clearTimeout(timer);
    if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); }
  }
}
const shake = (form, field, msg, out) => { form.classList.remove('bad'); void form.offsetWidth; form.classList.add('bad'); if (out) out.textContent = msg; if (field) field.focus(); };

// forms that only drive the page (calculators, pickers) never submit
document.querySelectorAll('form[data-local]').forEach(f => f.addEventListener('submit', e => e.preventDefault()));

/* join form (home, webmasters) */
const apply = $('#apply');
if (apply) apply.addEventListener('submit', e => {
  e.preventDefault(); const v = $('#tg').value.trim().replace(/^@?/, '@');
  if (!/^@[A-Za-z0-9_]{5,32}$/.test(v)) return shake(apply, $('#tg'), 'Нужен ник в Telegram: от 5 символов, латиница, цифры и подчёркивание.', $('#err'));
  $('#err').textContent = '';
  send('apply', { telegram: v }, apply).then(() => {
    $('#done').textContent = `Добро пожаловать в агентство, ${v}. Агент напишет в Telegram в течение рабочего дня.`;
    $('#final').classList.add('ok');
  }).catch(() => {});
});

// readable department slugs for links: /team/#finance
const DEPT_SLUG = { lead: 'leadership', aff: 'webmasters', biz: 'business', fin: 'finance', tech: 'tech', sup: 'support' };

window.BS = { DEPT_SLUG, typeset, $, esc, clean, nb, hash, setHash, onRoute, toast, send, shake, observeReveal, P, CFG };
window.toast = toast; window.observeReveal = observeReveal;
})();
