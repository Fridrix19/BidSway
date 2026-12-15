{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const motion = window.MOTION;

// copy handles
document.addEventListener('click', e => { const b = e.target.closest('[data-copy]'); if (!b) return;
  const done = () => { b.textContent = 'Скопировано'; b.classList.add('ok'); toast(`${b.dataset.copy} скопирован.`); setTimeout(() => { b.textContent = 'Копировать'; b.classList.remove('ok'); }, 1800); };
  navigator.clipboard ? navigator.clipboard.writeText(b.dataset.copy).then(done, done) : done(); });

// who is on duty, by Moscow time
const DESKS = [['Саппорт', 'Связь', BS_ROOT + 'assets/img/cast/07-support-f-01.webp', 0, 24], ['Вебмастера', 'Рыжая, Тихий, Кремень', BS_ROOT + 'assets/img/cast/02-affiliate-f-01.webp', 10, 22], ['Бизнес', 'Улыбка, Графиня', BS_ROOT + 'assets/img/cast/04-bizdev-m-01.webp', 10, 19], ['Финансы', 'Сейф, Счёты', BS_ROOT + 'assets/img/cast/05-finance-m-01.webp', 10, 18], ['Техника', 'Пиксель', BS_ROOT + 'assets/img/cast/06-tech-m-01.webp', 11, 20]];
const msk = () => { const d = new Date(), u = d.getTime() + d.getTimezoneOffset() * 6e4; return new Date(u + 3 * 36e5); };
function duty() {
  const t = msk(), h = t.getHours() + t.getMinutes() / 60, wd = t.getDay(), weekend = wd === 0 || wd === 6;
  const on = DESKS.map(([n, w, img, a, b]) => ({ n, w, img, on: b === 24 || (!weekend && h >= a && h < b), a, b }));
  $('#desks').innerHTML = on.map(d => `<div class="dk${d.on ? ' on' : ''}"><img src="${d.img}" alt=""><div><b>${d.n}</b><span>${d.w}</span></div><em>${d.on ? 'На посту' : d.b === 24 ? '' : `С ${d.a}:00${weekend ? ' в пн' : ''}`}</em></div>`).join('');
  const n = on.filter(d => d.on).length, hh = String(t.getHours()).padStart(2, '0'), mm = String(t.getMinutes()).padStart(2, '0');
  $('#status').innerHTML = `<i class="${n > 1 ? 'g' : ''}"></i><div><b>${hh}:${mm} МСК</b><span>${n > 1 ? `На посту ${n} отдела из 5` : 'Ночная смена: саппорт на связи'}</span></div>`;
  const s = t.getSeconds(), m = t.getMinutes() + s / 60, hr = (t.getHours() % 12) + m / 60;
  $('#hS').style.rotate = s * 6 + 'deg'; $('#hM').style.rotate = m * 6 + 'deg'; $('#hH').style.rotate = hr * 30 + 'deg';
}
duty(); setInterval(duty, 1000);

// topic
$('#cTopic').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#cTopic button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
// form
$('#cForm').addEventListener('submit', e => { e.preventDefault(); const f = e.target, n = $('#cName').value.trim(), ct = $('#cCt').value.trim(), m = $('#cMsg').value.trim();
  const ok = /^@[A-Za-z0-9_]{5,32}$/.test(ct) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ct);
  const err = !n ? ['cName', 'Как к вам обращаться?'] : !ok ? ['cCt', 'Нужен ник в Telegram (@username) или почта.'] : m.length < 5 ? ['cMsg', 'Напишите пару слов о деле.'] : null;
  if (err) return BS.shake(f, $('#' + err[0]), err[1], $('#cErr'));
  const topic = $('#cTopic [aria-pressed=true]').textContent;
  $('#cErr').textContent = '';
  BS.send('contact', { topic, name: n, contact: ct, message: m }, f).then(() => {
    $('#cDone').textContent = `Шифровка «${topic}» от ${n} доставлена. Ответ придёт: ${ct}.`; $('#briefBox').classList.add('ok');
  }).catch(() => {}); });
}
