{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const motion = window.MOTION, nb = BS.nb;
$('#jN').textContent = JOBS.length;

// 01 jobs: filter + accordion
const used = [...new Set(JOBS.map(j => j.d))];
$('#jf').innerHTML = `<button type="button" data-f="all" aria-pressed="true">Все<sup>${JOBS.length}</sup></button>` + used.map(k => `<button type="button" data-f="${k}" aria-pressed="false">${DEPTS[k]}<sup>${JOBS.filter(j => j.d === k).length}</sup></button>`).join('');
$('#jobList').innerHTML = JOBS.map((j, i) => `<details class="job" data-d="${j.d}" id="job-${j.id}"${i === 0 ? ' open' : ''}>
  <summary><span class="jn">${String(i + 1).padStart(2, '0')}</span><b>${j.t}</b><span class="jt"><i>${DEPTS[j.d]}</i><i>${j.f}</i><i>${j.lvl}</i></span><span class="jp">${nb(j.pay)}</span></summary>
  <div class="jb"><div><h4>Чем займётесь</h4><ul>${j.do.map(x => `<li>${nb(x)}</li>`).join('')}</ul></div><div><h4>Что нужно</h4><ul>${j.need.map(x => `<li>${nb(x)}</li>`).join('')}</ul></div>
    <div class="ja"><button class="btn btn--red" type="button" data-apply="${j.id}">Откликнуться</button><span class="small">Ответ за&nbsp;2&nbsp;рабочих дня</span></div></div></details>`).join('');
$('#jf').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const f = b.dataset.f;
  $$('#jf button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $$('.job').forEach((j, i) => { j.hidden = f !== 'all' && j.dataset.d !== f; if (!j.hidden && motion) j.animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], { duration: 260, delay: i * 30, fill: 'backwards' }); }); });
$$('.job').forEach(d => { const s = d.querySelector('summary'), b = d.querySelector('.jb');
  s.addEventListener('click', e => { if (!motion) return; e.preventDefault();
    if (d.open) b.animate([{ height: b.offsetHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 240, easing: 'ease-in' }).onfinish = () => d.open = false;
    else { d.open = true; b.animate([{ height: '0px', opacity: 0 }, { height: b.offsetHeight + 'px', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.9,.25,1)' }); } }); });

// form
$('#jJob').innerHTML = JOBS.map(j => `<option value="${j.id}">${j.t}</option>`).join('') + '<option value="other">Другое — расскажу сам</option>';
$('#jobList').addEventListener('click', e => { const b = e.target.closest('[data-apply]'); if (!b) return;
  $('#jJob').value = b.dataset.apply; $('#apply-job').scrollIntoView({ behavior: motion ? 'smooth' : 'auto' }); setTimeout(() => $('#jTg').focus({ preventScroll: true }), motion ? 600 : 0);
  if (motion) $('#jJob').animate([{ background: 'var(--red)', color: 'var(--cream)' }, { background: 'var(--white)', color: 'var(--ink)' }], { duration: 900, delay: 500 }); });
$('#jobForm').addEventListener('submit', e => { e.preventDefault(); const f = e.target, tg = $('#jTg').value.trim().replace(/^@?/, '@');
  if (!/^@[A-Za-z0-9_]{5,32}$/.test(tg)) return BS.shake(f, $('#jTg'), 'Нужен ник в Telegram: от 5 символов, латиница, цифры и подчёркивание.', $('#jErr'));
  const job = $('#jJob').selectedOptions[0].textContent;
  $('#jErr').textContent = '';
  BS.send('job', { vacancy: $('#jJob').value, telegram: tg, link: $('#jLink').value.trim(), about: $('#jAbout').value.trim() }, f).then(() => {
    $('#jDone').textContent = `Отклик на «${job}» принят. Леди Икс напишет вам: ${tg}.`; $('#briefBox').classList.add('ok');
  }).catch(() => {}); });

// 03 process line fills on scroll
const line = $('#launchLine'), steps = $$('#launchLine li');
function fillLine() { const r = line.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .75 - r.top) / r.height));
  line.style.setProperty('--fill', p); steps.forEach((s, i) => s.classList.toggle('on', p >= i / steps.length + .02)); }
if (motion) { addEventListener('scroll', fillLine, { passive: true }); fillLine(); } else { line.style.setProperty('--fill', 1); steps.forEach(s => s.classList.add('on')); }
}
