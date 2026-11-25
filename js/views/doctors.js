/* Doctor hub views. Routes: #/doctors, #/doctors/flyer */
window.IMMY = window.IMMY || {};
IMMY.routes = IMMY.routes || {};

/* "Reviewed by" badge used on Learn and Treatment pages. */
IMMY.reviewBadge = function (pageId) {
  const esc = IMMY.safety.escape;
  const r = IMMY.doctors.reviews[pageId];
  const doc = r && IMMY.doctors.advisors.find((a) => a.id === r.by);
  if (doc) {
    const d = new Date(r.date + 'T12:00').toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
    return `<p class="review-badge ok">✅ Medically reviewed by <b>${esc(doc.name)}</b>, ${esc(doc.role)} · ${esc(d)}</p>`;
  }
  return `<p class="review-badge">🩺 Medical review in progress. <a href="#/partner/doctors">Are you a dermatologist? Help review this page.</a></p>`;
};

(function () {
  function loadQr(cb) {
    if (window.QRCode) return cb(true);
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
    s.onload = () => cb(true);
    s.onerror = () => cb(false);
    document.head.appendChild(s);
  }

  function hub(query) {
    const { render, esc, footer, back, store, stateName } = IMMY.ui;
    const D = IMMY.doctors;
    const st = query.has('state') ? query.get('state') : store.get('immy.state', '');
    const dir = D.directory.filter((d) => !st || d.state === st);
    render(`
      ${back('#/home', 'Home')}
      <section class="hero" style="background:linear-gradient(135deg,#2bb59a,#3b9bf0)">
        <p style="margin:0;font-weight:800">Doctors & experts</p>
        <h1>Ask a Dermatologist 🩺</h1>
        <p>Answers to the questions families ask most, plus doctors who care for kids with alopecia.</p>
        <div class="row"><a class="btn" href="#/partner/doctors">I'm a doctor, I want to help</a><a class="btn ghost" href="#/doctors/flyer">Clinic flyer</a></div>
      </section>

      <h2>❓ Common questions</h2>
      ${IMMY.reviewBadge('ask')}
      ${D.ask.map((x) => `<details class="acc"><summary>${esc(x.q)}</summary><div class="acc-body"><p>${esc(x.a)}</p></div></details>`).join('')}
      <div class="callout warn"><p>These answers are general education, not medical advice for your child. Your own dermatologist knows your child's situation best.</p></div>

      <h2>🎤 Live Q&A sessions</h2>
      <div class="card tint-sky"><p style="margin:0">Monthly "Ask a Dermatologist" video sessions are coming soon. Questions are collected ahead of time and answered by a verified dermatologist. Sessions will appear in <a href="#/community/meetups">Meetups</a> as virtual events.</p></div>

      <h2>🧑‍⚕️ Medical advisory board</h2>
      ${D.advisors.length ? `<div class="grid grid-3">${D.advisors.map((a) => `
        <div class="card center"><div class="avatar" style="width:64px;height:64px;font-size:2rem;margin:0 auto 8px">${a.photo ? `<img src="${esc(a.photo)}" alt="" style="border-radius:50%">` : '🩺'}</div>
        <h3 style="margin:0">${esc(a.name)}</h3><p class="small muted" style="margin:0">${esc(a.role)}<br>${esc(a.org)}</p>${a.npiVerified ? '<span class="pill mint">✓ License verified</span>' : ''}</div>`).join('')}</div>`
        : `<div class="card"><p style="margin:0">We're inviting pediatric dermatologists and child psychologists to review AloCrew's content. <a href="#/partner/doctors">Learn how to join</a>.</p></div>`}

      <h2>📍 Find a doctor</h2>
      <label for="dState">State</label>
      <select id="dState"><option value="">All states</option>${IMMY.states.map((s) => `<option value="${s.code}" ${s.code === st ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>
      <div class="stack" style="margin-top:12px">
      ${dir.length ? dir.map((d) => `<div class="card"><h3 style="margin:0">${esc(d.name)}</h3><p class="small muted" style="margin:2px 0 6px">${esc(d.clinic)} · ${esc(d.city)}, ${esc(stateName(d.state))}</p>
          <div class="chips">${d.medicaid ? '<span class="pill mint">Accepts Medicaid</span>' : ''}${d.telehealth ? '<span class="pill sky">Telehealth</span>' : ''}${(d.offers || []).map((o) => `<span class="pill">${esc(o)}</span>`).join('')}</div>
          ${d.link ? IMMY.ui.ext(d.link, 'Clinic website') : ''}</div>`).join('')
        : `<div class="card"><p>No doctors listed ${st ? 'in ' + esc(stateName(st)) + ' ' : ''}yet. Meanwhile, you can:</p>
          <ul class="checks">
            <li>${IMMY.ui.ext('https://pedsderm.net/for-patients-families/find-a-pediatric-dermatologist/', 'Find a pediatric dermatologist (Society for Pediatric Dermatology)')}</li>
            <li>${IMMY.ui.ext('https://find-a-derm.aad.org/', 'Find a dermatologist (American Academy of Dermatology)')}</li>
            <li>Ask your pediatrician for a referral, or check the dermatology department at your nearest children's hospital.</li>
          </ul></div>`}
      </div>
      ${footer}
    `, 'learn');
    document.getElementById('dState').onchange = (e) => IMMY.ui.go('#/doctors?state=' + e.target.value);
  }

  function flyer() {
    const { render, esc, back } = IMMY.ui;
    const url = IMMY.appUrl();
    render(`
      <div class="no-print">${back('#/doctors', 'Doctors')}
        <div class="callout"><p>Print this flyer for waiting rooms, school nurse offices, or support groups. ${IMMY.config.appUrl ? '' : '<span class="notr"><b>Tip:</b> set <code>appUrl</code> in <code>js/config.js</code> to your public web address so the QR code points to it.</span>'}</p></div>
        <button class="btn" onclick="window.print()" style="margin-bottom:16px">🖨️ Print flyer</button>
      </div>
      <div class="flyer">
        <img src="assets/icon.svg" alt="" width="84" height="84">
        <p class="flyer-tag"><span class="notr">AloCrew</span> · ${esc(IMMY.config.tagline)}</p>
        <h1>Is your child living with alopecia?</h1>
        <p class="flyer-sub">You're not alone. <b>AloCrew</b> is a free app for kids, teens, and families.</p>
        <div class="flyer-grid">
          <div>📚 Kid-friendly learning about alopecia &amp; treatments</div>
          <div>📍 Support groups &amp; programs in your state</div>
          <div>💰 Free wigs, grants &amp; insurance help</div>
          <div>💬 Safe, moderated community &amp; local meetups</div>
          <div>🏫 Free toolkit for your child's school</div>
          <div>📈 Hair &amp; mood tracker for doctor visits</div>
        </div>
        <div class="flyer-qr"><div id="qr"></div><p><b>Scan to open AloCrew</b><br><span class="small">${esc(url)}</span></p></div>
        <p class="small muted">AloCrew provides general information, not medical advice. Free and private. No ads.</p>
      </div>
    `, 'learn');
    loadQr((ok) => {
      const el = document.getElementById('qr');
      if (!el) return;
      if (ok && window.QRCode) new QRCode(el, { text: url, width: 160, height: 160 });
      else el.innerHTML = '<p class="small">(QR code needs an internet connection)</p>';
    });
  }

  IMMY.routes.doctors = function (parts, query) {
    if (parts[0] === 'flyer') return flyer();
    return hub(query);
  };
})();
