{
// Login and signup. Endpoints live in BS_CONFIG.auth (null until the cabinet backend is connected).
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const CFG = BS.CFG, form = $('#authForm'), kind = form.dataset.auth;
const err = $('#aErr'), note = $('#aNote'), btn = form.querySelector('[type=submit]');
const isMail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), isTg = v => /^@[A-Za-z0-9_]{5,32}$/.test(v);

// show / hide password
form.addEventListener('click', e => { const b = e.target.closest('.pw-eye'); if (!b) return;
  const i = b.previousElementSibling, show = i.type === 'password';
  i.type = show ? 'text' : 'password'; b.setAttribute('aria-pressed', show); b.setAttribute('aria-label', show ? 'Скрыть пароль' : 'Показать пароль'); i.focus(); });

// role switch (signup)
const role = $('#aRole');
if (role) role.addEventListener('click', e => { const b = e.target.closest('button'); if (b) $$('#aRole button').forEach(x => x.setAttribute('aria-pressed', x === b)); });

// "forgot password"
const reset = $('[data-hook=reset]');
if (reset) {
  if (CFG.auth.reset) reset.href = CFG.auth.reset;
  else reset.addEventListener('click', e => { e.preventDefault(); BS.toast(`Восстановление пароля скоро появится. Пока напишите в саппорт: ${CFG.links.tgSupport.replace('https://t.me/', '@')}.`); });
}

// returns [field id, message] on an error, or [null, payload]
function check() {
  if (kind === 'login') {
    const l = $('#aLogin').value.trim(), p = $('#aPass').value;
    if (!isMail(l) && !isTg(l)) return ['aLogin', 'Нужна почта или ник в Telegram (@username).'];
    if (!p) return ['aPass', 'Введите пароль.'];
    return [null, { login: l, password: p, remember: $('#aRemember').checked }];
  }
  const m = $('#aEmail').value.trim(), t = $('#aTg').value.trim(), p = $('#aPass').value, p2 = $('#aPass2').value;
  if (!isMail(m)) return ['aEmail', 'Нужна почта вида mail@example.com.'];
  if (!isTg(t)) return ['aTg', 'Нужен ник в Telegram: @ и от 5 до 32 латинских букв, цифр или _.'];
  if (p.length < 8) return ['aPass', 'Пароль не короче 8 символов.'];
  if (p !== p2) return ['aPass2', 'Пароли не совпадают.'];
  if (!$('#aAgree').checked) return ['aAgree', 'Нужно согласие с условиями и политикой.'];
  return [null, { role: $('#aRole [aria-pressed=true]').dataset.role, email: m, telegram: t, password: p }];
}

form.addEventListener('submit', async e => {
  e.preventDefault(); note.textContent = '';
  const [bad, res] = check();
  if (bad) return BS.shake(form, $('#' + bad), res, err);
  err.textContent = '';
  const url = CFG.auth[kind];
  if (!url) {   // backend not connected yet
    note.textContent = kind === 'login'
      ? 'Кабинет откроется совсем скоро. Пока офферы и ссылки выдаёт менеджер в Telegram.'
      : 'Регистрация откроется совсем скоро. Пока оставьте Telegram на главной, и менеджер напишет первым.';
    return;
  }
  btn.disabled = true; btn.setAttribute('aria-busy', 'true');
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), CFG.timeoutMs);
  try {
    const r = await fetch(url, { method: 'POST', credentials: 'same-origin', signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(res) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(typeof j.message === 'string' ? j.message : '');
    const to = typeof j.redirect === 'string' && j.redirect.startsWith('/') && !j.redirect.startsWith('//') ? j.redirect : CFG.cabinet.home;
    location.assign(to);
  } catch (x) {
    BS.shake(form, null, x.message || 'Не получилось. Проверьте данные или попробуйте ещё раз.', err);
  } finally {
    clearTimeout(timer); btn.disabled = false; btn.removeAttribute('aria-busy');
  }
});
}
