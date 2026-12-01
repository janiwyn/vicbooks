/* ===========================================================
   VICBOOKS: put your real links here (one place for the whole site).
   =========================================================== */
const CONFIG = {
  email:    'nankumbavictoria220@gmail.com',
  formsubmitId: '0af4467b818e34d1e52718cee8bc420b', // FormSubmit alias for the email above (keeps it hidden)
  web3formsKey: '9f626922-fd8b-4dd4-9fdc-3b85068b1f61', // paste the Web3Forms access key here (contact form sends to the email it was created with)
  calendly: '',   // e.g. 'https://calendly.com/your-name/15min'
  linkedin: 'https://www.linkedin.com/in/nankumba-victoria-144388234',
  fiverr:   'https://lnkd.in/d-jg2wX3',
  whatsapp: '256756693911', // number the form's "Send on WhatsApp" button messages (country code, no + or 0)
};

(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const rand = (a, b) => a + Math.random() * (b - a);
  const money = v => v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  /* ---------- links ---------- */
  const strip = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const linkMap = {
    email: CONFIG.email && { href: 'mailto:' + CONFIG.email, text: CONFIG.email },
    calendly: CONFIG.calendly && { href: CONFIG.calendly },
    linkedin: CONFIG.linkedin && { href: CONFIG.linkedin, text: 'Nankumba Victoria' },
    fiverr: CONFIG.fiverr && { href: CONFIG.fiverr, text: 'Hire me on Fiverr' },
  };
  $$('[data-link]').forEach(a => {
    const v = linkMap[a.dataset.link];
    if (v) { a.href = v.href; if (v.text && !a.classList.contains('btn-gold')) a.textContent = v.text; }
    else if (a.dataset.link === 'calendly') a.href = '#contactForm';
  });
  $('#yr').textContent = new Date().getFullYear();

  /* ---------- headline word split ---------- */
  $$('.split').forEach(el => {
    let i = 0;
    const wrap = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.textContent = part;
          s.style.transitionDelay = (0.1 + i++ * 0.08) + 's';
          w.append(s); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) wrap(n);
    });
    wrap(el);
    setTimeout(() => el.classList.add('in'), 120);
  });

  /* ---------- reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- counters ---------- */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.to, dec = +(el.dataset.dec || 0);
    if (reduce) { el.textContent = to.toFixed(dec); return; }
    // the $0.00 counter counts DOWN from a messy number, like a reconciliation
    const from = to === 0 ? 2847.36 : 0, t0 = performance.now(), dur = to === 0 ? 2200 : 1500;
    const step = t => {
      const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 3);
      const v = from + (to - from) * k;
      el.textContent = dec ? money(v) : Math.round(v);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.5 });
  $$('.count').forEach(el => cio.observe(el));

  /* ---------- scrolling ledger columns in hero ---------- */
  $$('.ledger-cols .col').forEach(col => {
    let s = '';
    for (let i = 0; i < 80; i++) s += money(rand(10, 9999)).padStart(10, ' ') + (Math.random() < .3 ? '  Dr' : Math.random() < .5 ? '  Cr' : '    ') + '\n';
    col.textContent = s + s;
  });

  /* ---------- ticker tape ---------- */
  const tickerItems = [
    ['Accounts receivable', 12480.00, 1], ['Accounts payable', 4215.60, -1], ['Cash at bank', 28930.15, 1],
    ['Revenue (MTD)', 48200.00, 1], ['Operating expenses', 31750.00, -1], ['Net profit', 16450.00, 1],
    ['Payroll liabilities', 6120.00, -1], ['Sales tax payable', 1385.40, -1], ['Retained earnings', 72310.90, 1],
    ['Unreconciled items', 0, 0],
  ];
  const tickerHTML = tickerItems.map(([n, v, d]) =>
    `<span>${n}<b class="${d > 0 ? 'up' : d < 0 ? 'dn' : ''}">${d > 0 ? '▲' : d < 0 ? '▼' : '●'} ${money(v)}</b></span>`).join('');
  $('#ticker').innerHTML = tickerHTML + tickerHTML;

  /* ---------- spreadsheet background ---------- */
  $$('.sheet-bg').forEach(bg => {
    const cols = Math.ceil(innerWidth / 120) + 1, rows = 30, letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let html = '<span class="h"></span>';
    for (let c = 0; c < cols; c++) html += `<span class="h">${letters[c % 26]}</span>`;
    for (let r = 1; r <= rows; r++) {
      html += `<span class="h">${r}</span>`;
      for (let c = 0; c < cols; c++) html += `<span>${Math.random() < .78 ? money(rand(5, 99999)) : ''}</span>`;
    }
    bg.innerHTML = html;
    if (!reduce) {
      const cells = $$('span:not(.h)', bg);
      setInterval(() => {
        const c = cells[(Math.random() * cells.length) | 0];
        c.textContent = money(rand(5, 99999));
        c.classList.add('flash'); setTimeout(() => c.classList.remove('flash'), 1200);
      }, 260);
    }
  });

  /* ---------- floating figures canvas ---------- */
  const glyphs = ['$', '%', 'Σ', '+', '−', '=', '€', '£', '¢', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'Dr', 'Cr', '✓', '÷', '×'];
  $$('canvas.figures').forEach(cv => {
    if (reduce) return;
    const ctx = cv.getContext('2d'), host = cv.parentElement;
    let W, H, dpr, parts = [], running = false, mx = -999, my = -999;
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = host.clientWidth; H = host.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(40, W * H / 34000));
      parts = Array.from({ length: n }, () => mk(true));
    };
    const mk = init => ({
      x: rand(0, W), y: init ? rand(0, H) : H + 30, vy: rand(.15, .55), vx: rand(-.12, .12),
      s: rand(11, 26), g: glyphs[(Math.random() * glyphs.length) | 0], a: 0, ta: rand(.06, .22),
      gold: Math.random() < .25, rot: rand(-.3, .3),
    });
    host.addEventListener('pointermove', e => { const r = host.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    host.addEventListener('pointerleave', () => { mx = my = -999; });
    const frame = () => {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 14000) { const f = (14000 - d2) / 14000 * 1.6; p.x += dx / Math.sqrt(d2 + 1) * f; p.y += dy / Math.sqrt(d2 + 1) * f; }
        p.y -= p.vy; p.x += p.vx;
        p.a += (p.ta - p.a) * .02;
        if (p.y < -30) parts[i] = mk(false);
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.globalAlpha = p.a * Math.min(1, p.y / (H * .25));
        ctx.fillStyle = p.gold ? '#E2B14A' : '#9FD9B8';
        ctx.font = `500 ${p.s}px "IBM Plex Mono", monospace`;
        ctx.fillText(p.g, 0, 0); ctx.restore();
      }
      requestAnimationFrame(frame);
    };
    resize(); addEventListener('resize', resize);
    new IntersectionObserver(([e]) => { const was = running; running = e.isIntersecting; if (running && !was) frame(); }).observe(host);
  });

  /* ---------- scroll handling ---------- */
  const bar = $('.progress span'), toTop = $('.to-top'), hero = $('.hero'), topbar = $('.topbar'), portrait = $('.portrait');
  const prImgs = $$('.pr img');
  const stepsEl = $('#steps'), stepsLine = $('.steps-line span'), steps = $$('.step');
  const navLinks = $$('.navpill a[href^="#"]:not(.nav-cta-mobile)');
  const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  let ticking = false, isScrolled = false;
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    toTop.classList.toggle('show', y > innerHeight);

    const want = y > 160;
    if (want !== isScrolled) {
      isScrolled = want;
      hero.style.paddingTop = want ? (parseFloat(getComputedStyle(hero).paddingTop) + topbar.offsetHeight) + 'px' : '';
      document.body.classList.toggle('scrolled', want);
    }
    if (!reduce && portrait && y < innerHeight) portrait.style.transform = `translateY(${y * 0.12}px)`;
    if (!reduce) prImgs.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) img.style.setProperty('--py', (-(r.top + r.height / 2 - innerHeight / 2) * 0.08 - r.height * 0.09) + 'px');
    });

    if (stepsEl) {
      const r = stepsEl.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (innerHeight * .7 - r.top) / (r.height + innerHeight * .2)));
      stepsLine.style.setProperty('--tl', p);
      const narrow = innerWidth <= 900;
      steps.forEach((s, i) => s.classList.toggle('lit', narrow ? s.getBoundingClientRect().top < innerHeight * .7 : p >= i / (steps.length - 1) - .02));
    }

    let cur = null;
    sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = s.id; });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ---------- mobile menu ---------- */
  const toggle = $('.menu-toggle'), nav = $('#nav');
  const setMenu = open => { toggle.setAttribute('aria-expanded', open); nav.classList.toggle('open', open); toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- magnetic buttons ---------- */
  if (finePointer && !reduce) {
    $$('.magnetic').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * .22) + 'px');
        b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * .32) + 'px');
      });
      b.addEventListener('pointerleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
    });
  }

  /* ---------- hero glass card: live reconciliation loop ---------- */
  const reconVal = $('#reconVal'), reconBar = $('#reconBar'), badge = $('#reconBadge');
  const prev = new Date(); prev.setDate(1); prev.setMonth(prev.getMonth() - 1);
  $('#dashMonth').textContent = prev.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function reconLoop() {
    const start = rand(600, 2400);
    badge.textContent = 'Reconciling…'; badge.classList.remove('ok');
    reconVal.textContent = '$' + money(start); reconBar.style.width = '0%';
    await wait(1400);
    await new Promise(res => {
      const t0 = performance.now(), dur = 2600;
      const step = t => {
        const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 2.4);
        reconVal.textContent = '$' + money(start * (1 - k));
        reconBar.style.width = (k * 100) + '%';
        p < 1 ? requestAnimationFrame(step) : res();
      };
      requestAnimationFrame(step);
    });
    badge.textContent = 'Balanced ✓'; badge.classList.add('ok');
    await wait(5000);
    reconLoop();
  }
  if (reduce) { reconVal.textContent = '$0.00'; reconBar.style.width = '100%'; badge.textContent = 'Balanced ✓'; badge.classList.add('ok'); }
  else reconLoop();

  /* ---------- services carousel ---------- */
  const car = $('#carousel'), track = $('#track'), cards = $$('.svc', track), dotsNav = $('#dotsNav');
  const prevBtn = $('.services .prev'), nextBtn = $('.services .next'), cursor = $('.drag-cursor', car);
  $$('.viz-months i').forEach((m, i) => m.style.setProperty('--i', i));
  dotsNav.innerHTML = cards.map(() => '<i></i>').join('');
  const dots = $$('i', dotsNav);
  let x = 0, tx = 0, maxX = 0, stepW = 320, dragging = false, startX = 0, startTx = 0, moved = 0, lastX = 0, vel = 0;
  const measure = () => {
    const pad = parseFloat(getComputedStyle(car).paddingLeft);
    stepW = cards[0].offsetWidth + parseFloat(getComputedStyle(track).gap || 20);
    maxX = Math.max(0, track.scrollWidth - (car.clientWidth - pad * 2));
    tx = Math.max(-maxX, Math.min(0, tx));
  };
  const setActive = () => {
    const idx = Math.min(cards.length - 1, Math.round(-tx / stepW));
    cards.forEach((c, i) => c.classList.toggle('is-active', i === idx));
    dots.forEach((d, i) => d.classList.toggle('on', i === idx));
    prevBtn.disabled = tx >= -1; nextBtn.disabled = tx <= -maxX + 1;
    const typed = $('.typed', cards[idx]); if (typed) typeIt(typed);
  };
  const go = dir => { tx = Math.max(-maxX, Math.min(0, Math.round(tx / stepW - dir) * stepW)); if (dir > 0 && tx < -maxX) tx = -maxX; setActive(); };
  prevBtn.addEventListener('click', () => go(-1));
  nextBtn.addEventListener('click', () => go(1));
  const loop = () => {
    x += (tx - x) * (reduce ? 1 : .12);
    track.style.transform = `translate3d(${x}px,0,0)`;
    requestAnimationFrame(loop);
  };
  car.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    dragging = true; moved = 0; startX = lastX = e.clientX; startTx = tx; vel = 0;
    car.classList.add('dragging'); car.setPointerCapture(e.pointerId);
  });
  car.addEventListener('pointermove', e => {
    const r = car.getBoundingClientRect();
    cursor.style.left = (e.clientX - r.left) + 'px'; cursor.style.top = (e.clientY - r.top) + 'px';
    if (!dragging) return;
    const dx = e.clientX - startX; moved = Math.max(moved, Math.abs(dx));
    vel = e.clientX - lastX; lastX = e.clientX;
    let n = startTx + dx;
    if (n > 0) n *= .35; if (n < -maxX) n = -maxX + (n + maxX) * .35; // rubber band
    tx = n;
  });
  const end = () => {
    if (!dragging) return;
    dragging = false; car.classList.remove('dragging');
    tx = Math.max(-maxX, Math.min(0, Math.round((tx + vel * 8) / stepW) * stepW));
    if (tx < -maxX) tx = -maxX;
    setActive();
  };
  car.addEventListener('pointerup', end);
  car.addEventListener('pointercancel', end);
  car.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
  if (finePointer) {
    car.addEventListener('pointerenter', () => car.classList.add('hovering'));
    car.addEventListener('pointerleave', () => car.classList.remove('hovering'));
  }
  car.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
  addEventListener('resize', () => { measure(); setActive(); });
  measure(); loop();

  // typed formula
  const typing = new WeakMap();
  function typeIt(el) {
    if (typing.get(el)) return;
    const txt = el.dataset.text; typing.set(el, true);
    if (reduce) { el.textContent = txt; return; }
    let i = 0; el.textContent = '';
    const t = setInterval(() => {
      el.textContent = txt.slice(0, ++i);
      if (i >= txt.length) { clearInterval(t); setTimeout(() => typing.set(el, false), 1500); }
    }, 90);
  }
  $$('.typed').forEach(el => { el.textContent = el.dataset.text; el.closest('.svc').addEventListener('pointerenter', () => typeIt(el)); });
  setActive();

  /* ---------- pricing calculator ---------- */
  const range = $('#txn'), out = $('#txnOut'), planEl = $('#calcPlan'), priceEl = $('#calcPrice'), note = $('#calcNote');
  const plans = [
    { key: 'starter', name: 'Starter books', limit: 50, price: 150 },
    { key: 'growth', name: 'Growth books', limit: 150, price: 300 },
    { key: 'complete', name: 'Complete books', limit: 300, price: 500 },
  ];
  let shown = 150, raf;
  const animPrice = to => {
    cancelAnimationFrame(raf);
    const from = shown, t0 = performance.now();
    const step = t => {
      const p = Math.min(1, (t - t0) / 450);
      shown = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)));
      priceEl.textContent = '$' + shown;
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  const calc = () => {
    const n = +range.value;
    out.textContent = n >= 500 ? '500+' : n;
    range.style.setProperty('--p', ((n - range.min) / (range.max - range.min) * 100) + '%');
    const plan = plans.find(p => n <= p.limit) || plans[2];
    const extra = Math.max(0, Math.ceil((n - plan.limit) / 25));
    planEl.textContent = plan.name;
    animPrice(plan.price + extra * 25);
    note.textContent = extra
      ? `Founding rate. 300 transactions included + ${extra} × $25 for extra volume.${n >= 500 ? ' For very high volume, let’s talk.' : ''}`
      : `Founding rate. Includes up to ${plan.limit} transactions.`;
    $$('.plan').forEach(c => c.classList.toggle('match', c.dataset.plan === plan.key));
  };
  range.addEventListener('input', calc);
  calc();
  $$('[data-pick]').forEach(b => b.addEventListener('click', () => { $('#f-plan').value = b.dataset.pick; }));

  /* ---------- FAQ: one open at a time ---------- */
  const faqs = $$('.faq details');
  faqs.forEach(d => d.addEventListener('toggle', () => { if (d.open) faqs.forEach(o => { if (o !== d) o.open = false; }); }));

  /* ---------- Kampala clock ---------- */
  const kla = $('#kla'), klaState = $('#klaState');
  const tick = () => {
    const now = new Date();
    kla.textContent = now.toLocaleTimeString('en-GB', { timeZone: 'Africa/Kampala', hour: '2-digit', minute: '2-digit' });
    const h = +now.toLocaleString('en-GB', { timeZone: 'Africa/Kampala', hour: '2-digit', hour12: false });
    const day = now.toLocaleString('en-US', { timeZone: 'Africa/Kampala', weekday: 'short' });
    klaState.textContent = h >= 8 && h < 18 && !['Sat', 'Sun'].includes(day) ? '· usually at my desk' : '· I’ll reply next business day';
  };
  tick(); setInterval(tick, 30000);

  /* ---------- contact form ---------- */
  const form = $('#contactForm'), status = $('.form-status', form);
  const btn = $('button[type="submit"]', form), lbl = $('.btn-label', form);
  let sending = false;
  const setStatus = (msg, kind) => {
    status.textContent = msg;
    status.style.color = kind === 'error' ? '#F2A99C' : kind === 'ok' ? 'var(--mint)' : '';
  };
  const validate = needEmail => {
    let ok = true;
    $$('[required]', form).forEach(f => {
      const field = f.closest('.field');
      const isEmail = f.type === 'email';
      const bad = isEmail
        ? (needEmail || f.value.trim()) && !/^\S+@\S+\.\S+$/.test(f.value)
        : !f.value.trim();
      field.classList.remove('invalid'); void field.offsetWidth;
      if (bad) { field.classList.add('invalid'); ok = false; }
    });
    return ok;
  };

  // WhatsApp: opens a chat with the message typed in, the visitor just taps Send.
  $('#sendWa').addEventListener('click', () => {
    if (!validate(false)) { setStatus('Please add your name and a message.', 'error'); return; }
    const d = Object.fromEntries(new FormData(form));
    const text = `Hello Victoria, I'm ${d.name.trim()}.\n\n${d.message.trim()}\n\nSoftware: ${d.software}` +
      (d.plan ? `\nPackage: ${d.plan}` : '') + (d.email ? `\nEmail: ${d.email}` : '');
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setStatus('Opening WhatsApp… just tap Send there.', 'ok');
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (sending) return;
    if (!validate(true)) { setStatus('Please add your name, a valid email and a message.', 'error'); return; }
    const d = Object.fromEntries(new FormData(form));
    if (d._honey) return; // spam bot filled the hidden field
    const subject = 'VICBOOKS enquiry from ' + d.name;
    const body = `Name: ${d.name}\nEmail: ${d.email}\nSoftware: ${d.software}\nPackage: ${d.plan || '-'}\n\n${d.message}`;

    sending = true; btn.disabled = true; form.classList.add('is-sending');
    lbl.textContent = 'Sending…'; setStatus('');
    try {
      // Delivers the message to Victoria's inbox. FormSubmit first, Web3Forms as backup (no backend needed).
      const fields = { name: d.name, email: d.email, software: d.software, package: d.plan || '-', message: d.message };
      const post = async (url, payload, isOk) => {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !isOk(json)) throw new Error(json.message || 'Send failed');
      };
      try {
        await post('https://formsubmit.co/ajax/' + (CONFIG.formsubmitId || CONFIG.email),
          { ...fields, _subject: subject, _replyto: d.email, _template: 'table', _captcha: 'false' },
          j => String(j.success) === 'true');
      } catch (e1) {
        console.warn('FormSubmit failed, trying Web3Forms:', e1.message);
        if (!CONFIG.web3formsKey) throw e1;
        await post('https://api.web3forms.com/submit',
          { access_key: CONFIG.web3formsKey, subject, from_name: 'VICBOOKS website', replyto: d.email, ...fields },
          j => j.success === true);
      }
      form.reset();
      $$('.field', form).forEach(f => f.classList.remove('invalid'));
      lbl.textContent = 'Sent ✓';
      setStatus(`Thank you, ${d.name.split(' ')[0]}! Your message is on its way. I'll reply within one business day.`, 'ok');
    } catch (err) {
      lbl.textContent = 'Send message';
      setStatus('', 'error');
      console.warn('Contact form error:', err && err.message);
      status.append('Sorry, the message could not be sent right now. ');
      const a = document.createElement('a');
      a.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      a.textContent = 'Email me directly instead';
      a.style.color = 'var(--gold)';
      status.append(a, '.');
    } finally {
      sending = false; btn.disabled = false; form.classList.remove('is-sending');
      setTimeout(() => { if (!sending) lbl.textContent = 'Send message'; }, 4000);
    }
  });
})();
