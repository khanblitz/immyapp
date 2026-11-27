/* AloCrew – app shell, router and views (no framework, no build step). */
(function () {
  const $main = document.getElementById('main');
  const C = IMMY.community;
  const esc = IMMY.safety.escape;

  // ---------- small helpers ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };
  let mode = store.get('immy.mode', 'kid'); // 'kid' | 'teen'

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.classList.remove('show'), 2600);
  }
  function timeAgo(t) {
    const es = IMMY.lang === 'es';
    const s = Math.round((Date.now() - t) / 1000);
    if (s < 60) return es ? 'ahora' : 'just now';
    const m = Math.round(s / 60); if (m < 60) return es ? `hace ${m} min` : m + 'm ago';
    const h = Math.round(m / 60); if (h < 24) return es ? `hace ${h} h` : h + 'h ago';
    const d = Math.round(h / 24); if (d < 30) return es ? `hace ${d} d` : d + 'd ago';
    return new Date(t).toLocaleDateString();
  }
  function fmtDate(iso, time) {
    const d = new Date(iso + 'T' + (time || '12:00'));
    return {
      m: d.toLocaleDateString(undefined, { month: 'short' }),
      d: d.getDate(),
      full: d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }) +
        (time ? (IMMY.lang === 'es' ? ' a las ' : ' at ') + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }) : '')
    };
  }
  // Navigate, re-rendering even when the hash is unchanged.
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }
  function stateName(code) { return code === 'ALL' ? 'Online' : (IMMY.states.find((s) => s.code === code) || {}).name || code; }
  function ext(url, text) { return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)} ↗</a>`; }
  function back(href, label) { return `<a class="back" href="${href}">← ${esc(label)}</a>`; }
  function groupPill(g) {
    if (g === 'mod') return '<span class="pill brand">🛡️ Moderator</span>';
    const a = C.AGE_GROUPS[g];
    return a ? `<span class="pill ${a.pill}">${a.short}</span>` : '';
  }
  function render(html, tab) {
    $main.innerHTML = `<div class="view">${html}</div>`;
    if (IMMY.iconify) IMMY.iconify($main);
    document.querySelectorAll('.tabbar a').forEach((a) => a.classList.toggle('active', a.dataset.tab === tab));
    window.scrollTo(0, 0);
  }
  const footer = `<p class="footer-note">AloCrew shares general information, not medical advice. Always talk with your doctor about your health. In an emergency call 911. If you're struggling, call or text <b>988</b>.</p><p class="footer-links"><a href="#/privacy">Privacy</a> · <a href="#/contact">Contact</a></p>`;

  // ---------- reading-level toggle ----------
  const $mode = document.getElementById('modeToggle');
  function paintMode() {
    $mode.innerHTML = mode === 'kid' ? '🧒<span class="long"> Kid mode</span>' : '🧑<span class="long"> Teen mode</span>';
    $mode.setAttribute('aria-label', mode === 'kid' ? 'Kid mode' : 'Teen mode');
  }
  $mode.addEventListener('click', () => {
    mode = mode === 'kid' ? 'teen' : 'kid';
    store.set('immy.mode', mode);
    paintMode();
    toast(mode === 'kid' ? 'Switched to Kid mode: simpler words' : 'Switched to Teen mode: more detail');
    route();
  });
  paintMode();

  const $lang = document.getElementById('langToggle');
  $lang.innerHTML = IMMY.lang === 'es' ? '🌐 <span class="long">English</span><span class="short">EN</span>' : '🌐 <span class="long">Español</span><span class="short">ES</span>';
  $lang.setAttribute('aria-label', IMMY.lang === 'es' ? 'Switch to English' : 'Cambiar a español');
  $lang.addEventListener('click', () => IMMY.i18n.setLang(IMMY.lang === 'es' ? 'en' : 'es'));

  // ---------- crisis support ----------
  function showCrisis() {
    const dlg = document.createElement('dialog');
    dlg.innerHTML = `<div class="dlg">
      <h2 style="margin-top:0">You matter 💜</h2>
      <p>It sounds like you might be going through something really hard. You don't have to handle it alone.</p>
      <ul class="clean">
        <li><b>Call or text 988</b>: Suicide & Crisis Lifeline, free, 24/7</li>
        <li><b>Text HOME to 741741</b>: Crisis Text Line</li>
        <li>Tell a parent, teacher, school counselor, or another grown-up you trust <b>today</b>.</li>
        <li>If you are in danger right now, call <b>911</b>.</li>
      </ul>
      <div class="row" style="margin-top:14px">
        <a class="btn" href="tel:988">Call 988</a>
        <a class="btn soft" href="sms:988">Text 988</a>
        <span class="spacer"></span>
        <button class="btn ghost" data-close>Close</button>
      </div></div>`;
    document.body.appendChild(dlg);
    dlg.querySelector('[data-close]').onclick = () => { dlg.close(); dlg.remove(); };
    dlg.showModal();
  }

  // ======================================================
  // VIEWS
  // ======================================================
  function viewHome() {
    const p = C.getProfile();
    const greet = p ? `Hey ${esc(p.name)} ${p.avatar}` : 'Hey there 👋';
    render(`
      <section class="hero">
        <p class="hero-tag">🕊️ AloCrew · ${esc(IMMY.config.tagline)}</p>
        <p style="margin:0 0 6px;font-weight:800">${greet}</p>
        <h1>You're more than your hair.</h1>
        <p>AloCrew is a safe place for kids and teens with alopecia to learn, find help nearby, and meet others who totally get it.</p>
        <div class="row">
          <a class="btn" href="#/story">📖 Read my Story</a>
          <a class="btn ghost" href="#/community">${IMMY.config.communityOpen ? 'Join the community' : 'Community: coming soon'}</a>
        </div>
      </section>

      <h2>Where do you want to go?</h2>
      <div class="grid grid-feature">
        <a class="card featured tint-brand" href="#/learn"><span class="emoji">📚</span><h3>Learn about alopecia</h3><p class="muted">What it is, myths vs. facts, and a fun quiz.</p></a>
        <a class="card featured tint-sun" href="#/treatments"><span class="emoji">💊</span><h3>Treatments</h3><p class="muted">Creams, shots, new pills, wigs, and what's approved for your age.</p></a>
        <a class="card tint-pink" href="#/journey"><span class="emoji">🧭</span><h3>Your journey</h3><p class="muted">Tips for each phase, from the first spot to living proud.</p></a>
        <a class="card tint-mint" href="#/help"><span class="emoji">📍</span><h3>Help in your state</h3><p class="muted">Support groups, government programs, and school rights.</p></a>
        <a class="card tint-sky" href="#/money"><span class="emoji">💰</span><h3>Money help & grants</h3><p class="muted">Medicaid, tax savings, free wigs, and medicine assistance.</p></a>
        <a class="card" href="#/community/meetups"><span class="emoji">🎉</span><h3>Local meetups</h3><p class="muted">${IMMY.config.communityOpen ? 'Park days, bowling, and virtual chats near you.' : 'Coming soon: family meetups near you, checked by moderators.'}</p></a>
      </div>

      <h2>Handy tools</h2>
      <div class="grid grid-3">
        <a class="card" href="#/tracker"><span class="emoji">📈</span><h3>Hair & mood tracker</h3><p class="muted small">Private check-ins and a summary for doctor visits.</p></a>
        <a class="card" href="#/letters"><span class="emoji">✉️</span><h3>Letter templates</h3><p class="muted small">Wig prescriptions, insurance appeals, school letters.</p></a>
        <a class="card" href="#/doctors"><span class="emoji">🩺</span><h3>Ask a Dermatologist</h3><p class="muted small">Answers to common questions and finding a doctor.</p></a>
      </div>

      <h2>For schools & doctors</h2>
      <div class="grid grid-2">
        <a class="card tint-sky" href="#/schools"><span class="emoji">🏫</span><h3>AloCrew for Schools</h3><p class="muted small">Teacher and nurse guides, 504 ideas, SEL lessons for every grade, and the AloCrew-Friendly School pledge.</p></a>
        <a class="card tint-mint" href="#/partner/doctors"><span class="emoji">🧑‍⚕️</span><h3>Doctors: get involved</h3><p class="muted small">Review content, host a Q&A, or share AloCrew with your patients.</p></a>
      </div>

      <h2>Did you know?</h2>
      <div class="grid grid-3">
        <div class="card center"><span class="emoji">🌎</span><h3>Millions</h3><p class="muted small">About 2 in every 100 people get alopecia areata at some point.</p></div>
        <div class="card center"><span class="emoji">🚫🦠</span><h3>Not contagious</h3><p class="muted small">You can't catch it and you can't give it to anyone.</p></div>
        <div class="card center"><span class="emoji">🌱</span><h3>Roots stay alive</h3><p class="muted small">That's why hair can grow back, sometimes on its own.</p></div>
      </div>

      <div class="callout mint" style="margin-top:22px">
        <p><b>Feeling down today?</b> That's okay. Visit <a href="#/learn/feelings">Big feelings are normal</a>, or talk to a trusted grown-up. If you ever feel unsafe, call or text <b>988</b>.</p>
      </div>
      ${footer}
    `, 'home');
  }

  function viewStory() {
    const s = IMMY.getStory();
    const fmtUp = (d) => new Date(d + 'T12:00').toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
    render(`
      ${back('#/home', 'Home')}
      <section class="hero hero-sage">
        <p style="margin:0;font-weight:800">A real story</p>
        <h1>Read my Story</h1>
        <p class="ugc" style="font-size:1.3rem;font-family:var(--font-head);font-style:italic">"${esc(s.tagline)}"</p>
      </section>
      ${s.hasLocalChanges ? `<div class="callout warn"><p>👀 You're seeing changes saved on this device. <a href="#/story/edit">Publish them</a> so everyone can see them.</p></div>` : ''}
      <p class="ugc" style="margin-top:20px;font-size:1.1rem">${esc(s.intro)}</p>
      ${s.updates && s.updates.length ? `
        <h2>📣 My latest updates</h2>
        <div class="stack">${s.updates.slice(0, 3).map((u) => `<div class="card tint-sun update-card">
          <div class="row" style="gap:8px"><span style="font-size:1.6rem">${esc(u.mood || '📣')}</span><b class="small">${esc(fmtUp(u.date))}</b></div>
          <p class="ugc" style="margin:6px 0 0;white-space:pre-wrap">${esc(u.text)}</p></div>`).join('')}</div>
        ${s.updates.length > 3 ? `<details class="acc"><summary>Older updates (${s.updates.length - 3})</summary><div class="acc-body stack">${s.updates.slice(3).map((u) => `<div><b class="small">${esc(u.mood || '')} ${esc(fmtUp(u.date))}</b><p class="ugc" style="margin:2px 0 0;white-space:pre-wrap">${esc(u.text)}</p></div>`).join('')}</div></details>` : ''}
        <h2>📖 My story so far</h2>` : ''}

      ${s.chapters.map((c, i) => `
        <div class="story-chapter">
          <div class="story-dot" aria-hidden="true">${c.icon}</div>
          <div class="card">
            <span class="pill brand">Chapter ${i + 1}${c.age ? ' · ' + esc(c.age) : ''}</span>
            <h3 class="ugc" style="margin-top:8px">${esc(c.title)}</h3>
            <p class="ugc" style="white-space:pre-wrap">${esc(c.text)}</p>
            ${c.feeling ? `<p class="quote ugc">${esc(c.feeling)}</p>` : ''}
          </div>
        </div>`).join('')}

      <div class="card tint-sun">
        <h2 style="margin-top:0">What I want you to know</h2>
        <ul class="checks ugc">${s.lessons.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
      </div>
      <p class="quote ugc" style="margin-top:22px">${esc(s.message)}</p>
      <div class="row" style="margin-top:18px">
        <a class="btn" href="#/journey">Find tips for where you are</a>
        <a class="btn soft" href="#/community">Meet kids like me</a>
      </div>
      <p class="small" style="margin-top:22px;text-align:right"><a href="#/story/edit">✏️ Update my story</a></p>
      ${footer}
    `, 'home');
  }

  function viewLearn() {
    render(`
      <h1>Learn 📚</h1>
      <p class="muted">You're reading in <b>${mode === 'kid' ? 'Kid mode (simple words)' : 'Teen mode (more detail)'}</b>. Switch anytime with the button at the top.</p>
      <div class="grid grid-2">
        ${IMMY.learn.map((t) => `
          <a class="card tint-${t.tint}" href="#/learn/${t.id}"><span class="emoji">${t.icon}</span><h3>${esc(t.title)}</h3>
          <p class="muted small">${esc((mode === 'kid' ? t.kid : t.teen)[0].slice(0, 90))}…</p></a>`).join('')}
        <a class="card tint-sun" href="#/treatments"><span class="emoji">💊</span><h3>Treatments</h3><p class="muted small">What doctors can do, and what's approved for your age.</p></a>
        <a class="card tint-brand" href="#/quiz"><span class="emoji">🧠</span><h3>Take the quiz!</h3><p class="muted small">5 quick questions. How much do you know?</p></a>
      </div>
      ${footer}
    `, 'learn');
  }

  function viewLearnTopic(id) {
    const t = IMMY.learn.find((x) => x.id === id);
    if (!t) return viewNotFound();
    const idx = IMMY.learn.indexOf(t);
    const next = IMMY.learn[idx + 1];
    const paras = mode === 'kid' ? t.kid : t.teen;
    const isMyth = t.id === 'myths';
    render(`
      ${back('#/learn', 'Learn')}
      <div class="card tint-${t.tint}"><span class="emoji">${t.icon}</span><h1 style="margin:0">${esc(t.title)}</h1>
        <span class="pill">${mode === 'kid' ? '🧒 Kid mode' : '🧑 Teen mode'}</span></div>
      ${IMMY.reviewBadge(t.id)}
      <div class="stack" style="margin-top:18px">
        ${paras.map((p) => {
          if (isMyth) {
            const m = p.match(/^MYTH: (.*?) FACT: (.*)$/);
            if (m) return `<div class="card"><p style="margin:0 0 6px"><span class="pill pink">MYTH</span> <s class="muted">${esc(m[1])}</s></p><p style="margin:0"><span class="pill mint">FACT</span> <b>${esc(m[2])}</b></p></div>`;
          }
          return `<p style="font-size:1.06rem">${esc(p)}</p>`;
        }).join('')}
      </div>
      ${t.id === 'feelings' ? `<div class="callout danger"><p><b>Need to talk now?</b> Call or text <a href="tel:988">988</a>, or text HOME to 741741. Free, private, 24/7.</p></div>` : ''}
      <div class="row" style="margin-top:20px">
        ${next ? `<a class="btn" href="#/learn/${next.id}">Next: ${esc(next.title)} →</a>` : `<a class="btn" href="#/quiz">Take the quiz →</a>`}
        <button class="btn soft" id="flip">Read in ${mode === 'kid' ? 'Teen' : 'Kid'} mode</button>
      </div>
      ${footer}
    `, 'learn');
    document.getElementById('flip').onclick = () => $mode.click();
  }

  function viewQuiz() {
    let i = 0, score = 0;
    const draw = () => {
      if (i >= IMMY.quiz.length) {
        const great = score === IMMY.quiz.length;
        render(`
          ${back('#/learn', 'Learn')}
          <div class="card center tint-brand" style="padding:30px">
            <span class="emoji" style="font-size:3rem">${great ? '🏆' : '🌟'}</span>
            <h1>${score} / ${IMMY.quiz.length}</h1>
            <p>${great ? 'Perfect score! You\'re an alopecia expert. Go teach your friends!' : 'Nice work! Every question makes you smarter about alopecia.'}</p>
            <div class="row" style="justify-content:center"><button class="btn" id="again">Try again</button><a class="btn soft" href="#/learn">Back to Learn</a></div>
          </div>`, 'learn');
        document.getElementById('again').onclick = viewQuiz;
        return;
      }
      const q = IMMY.quiz[i];
      render(`
        ${back('#/learn', 'Learn')}
        <p class="muted"><b>Question ${i + 1} of ${IMMY.quiz.length}</b> · Score: ${score}</p>
        <div class="card"><h2 style="margin-top:0">${esc(q.q)}</h2>
          <div id="opts">${q.a.map((a, j) => `<button class="quiz-opt" data-j="${j}">${esc(a)}</button>`).join('')}</div>
          <div id="why"></div>
        </div>`, 'learn');
      document.querySelectorAll('.quiz-opt').forEach((b) => b.onclick = () => {
        const j = +b.dataset.j;
        document.querySelectorAll('.quiz-opt').forEach((x) => { x.disabled = true; if (+x.dataset.j === q.correct) x.classList.add('right'); });
        if (j === q.correct) score++; else b.classList.add('wrong');
        document.getElementById('why').innerHTML = `<div class="callout ${j === q.correct ? 'mint' : 'warn'}"><p><b>${j === q.correct ? 'Yes! 🎉' : 'Not quite!'}</b> ${esc(q.why)}</p></div>
          <button class="btn" id="next">${i + 1 < IMMY.quiz.length ? 'Next question →' : 'See my score'}</button>`;
        document.getElementById('next').onclick = () => { i++; draw(); };
      });
    };
    draw();
  }

  function viewTreatments() {
    const T = IMMY.treatments;
    render(`
      ${back('#/learn', 'Learn')}
      <h1>Treatments 💊</h1>
      <p style="font-size:1.06rem">${esc(T.intro)}</p>
      ${IMMY.reviewBadge('treatments')}
      <div class="callout warn"><p>${esc(T.disclaimer)}</p></div>
      ${T.groups.map((g) => `
        <h2>${g.icon} ${esc(g.title)}</h2>
        <div class="tx">
          ${g.items.map((it) => `
            <div class="card">
              <h3>${esc(it.name)}</h3>
              <div class="tx-meta"><span class="pill brand">${esc(it.ages)}</span><span class="pill">${esc(it.kind)}</span></div>
              <p>${esc(it.desc)}</p>
              <p class="small muted">💡 ${esc(it.note)}</p>
            </div>`).join('')}
        </div>`).join('')}
      <div class="callout mint"><p>📈 Track how a treatment is going with the <a href="#/tracker">hair & mood tracker</a>, and bring the summary to your next visit. More answers are in <a href="#/doctors">Ask a Dermatologist</a>.</p></div>
      <h2>📝 Questions to ask your doctor</h2>
      <div class="card"><ul class="checks">${T.questions.map((q) => `<li>${esc(q)}</li>`).join('')}</ul>
        <button class="btn soft small" id="copyQ">Copy questions</button></div>
      <p class="small muted" style="margin-top:14px">Sources: FDA prescribing information for Litfulo (ritlecitinib), Olumiant (baricitinib), and Leqselvi (deuruxolitinib); National Alopecia Areata Foundation; American Academy of Dermatology. Approvals current as of November 2026.</p>
      ${footer}
    `, 'learn');
    document.getElementById('copyQ').onclick = async () => {
      try { await navigator.clipboard.writeText(T.questions.map((q) => '• ' + q).join('\n')); toast('Copied! Paste it into your notes.'); }
      catch (e) { toast('Couldn\'t copy. Try taking a screenshot.'); }
    };
  }

  function viewJourney() {
    render(`
      <h1>Your journey 🧭</h1>
      <p class="muted">Everyone's alopecia journey is different, and you might move back and forth between phases. Tap the one that feels most like right now.</p>
      <a class="card tint-brand row" href="#/tracker" style="margin-bottom:14px"><span class="emoji" style="margin:0">📈</span><div><b>My hair & mood tracker</b><div class="small muted">Check in every week or two and see how things change.</div></div></a>
      <div class="phases">
        ${IMMY.phases.map((p) => `
          <a class="card phase" href="#/journey/${p.id}">
            <div class="phase-num tint-${p.tint}" style="background:var(--${p.tint === 'brand' ? 'brand' : p.tint}-soft)">${p.icon}</div>
            <div><span class="pill">Phase ${p.num}</span><h3 style="margin:4px 0 2px">${esc(p.title)}</h3><p class="muted small" style="margin:0">${esc(p.short)}</p></div>
          </a>`).join('')}
      </div>
      <h2>Everyday life</h2>
      ${IMMY.life.map((l) => `
        <details class="acc"><summary>${l.icon} ${esc(l.title)}</summary>
          <div class="acc-body"><ul class="checks">${l.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
        </details>`).join('')}
      ${footer}
    `, 'journey');
  }

  function viewPhase(id) {
    const p = IMMY.phases.find((x) => x.id === id);
    if (!p) return viewNotFound();
    const tips = mode === 'kid' ? p.kidTips : p.teenTips;
    const next = IMMY.phases[p.num];
    render(`
      ${back('#/journey', 'Journey')}
      <div class="card" style="background:var(--${p.tint}-soft);border:0">
        <span class="emoji">${p.icon}</span><span class="pill">Phase ${p.num} of ${IMMY.phases.length}</span>
        <h1 style="margin:6px 0 4px">${esc(p.title)}</h1>
        <p style="margin:0"><b>How it might feel:</b> ${esc(p.feels)}</p>
      </div>
      <h2>${mode === 'kid' ? '🧒 Things that help' : '🧑 Things that help'}</h2>
      <div class="card"><ul class="checks">${tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
      <h2>💬 What you can say</h2>
      <p class="quote">${esc(p.script)}</p>
      <details class="acc"><summary>👨‍👩‍👧 For parents & caregivers</summary>
        <div class="acc-body"><ul class="checks">${p.parents.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
      </details>
      <div class="row" style="margin-top:18px">
        ${next ? `<a class="btn" href="#/journey/${next.id}">Next phase: ${esc(next.title)} →</a>` : ''}
        <a class="btn soft" href="#/community">Talk to others in this phase</a>
      </div>
      ${footer}
    `, 'journey');
  }

  function viewHelp() {
    const p = C.getProfile();
    const saved = store.get('immy.state', p ? p.state : '');
    render(`
      <h1>Help near you 📍</h1>
      <p class="muted">Pick your state to see support groups, government programs, school-rights help, and local families in the AloCrew community.</p>
      ${saved ? `<a class="card tint-brand row" href="#/help/${saved}" style="margin-bottom:14px"><span class="emoji" style="margin:0">⭐</span><div><b>Your state: ${esc(stateName(saved))}</b><div class="small muted">Tap to see resources</div></div></a>` : ''}
      <label for="stateSearch">Search for your state</label>
      <input id="stateSearch" type="search" placeholder="Type a state name…" autocomplete="off">
      <div class="state-grid" id="stateGrid" style="margin-top:12px"></div>
      <h2>More help</h2>
      <div class="grid grid-2">
        <a class="card tint-sun" href="#/money"><span class="emoji">💰</span><h3>Money help & grants</h3><p class="muted small">Government programs, tax savings, free wigs.</p></a>
        <a class="card tint-sky" href="#/schools"><span class="emoji">🏫</span><h3>Help at school</h3><p class="muted small">Toolkit and lessons to share with your child's school.</p></a>
        <a class="card tint-mint" href="#/doctors"><span class="emoji">🩺</span><h3>Find a doctor</h3><p class="muted small">Pediatric dermatologists and common questions.</p></a>
        <a class="card" href="#/letters"><span class="emoji">✉️</span><h3>Letter templates</h3><p class="muted small">Insurance appeals, wig prescriptions, 504 requests.</p></a>
        <div class="card tint-pink"><span class="emoji">🆘</span><h3>Need to talk now?</h3><p class="small">Call or text <a href="tel:988">988</a> anytime. Text HOME to 741741.</p></div>
      </div>
      ${footer}
    `, 'help');
    const grid = document.getElementById('stateGrid');
    const draw = (q) => {
      const list = IMMY.states.filter((s) => !q || s.name.toLowerCase().includes(q) || s.code.toLowerCase() === q);
      grid.innerHTML = list.map((s) => `<a href="#/help/${s.code}"><b>${s.code}</b>${esc(s.name)}</a>`).join('') || '<p class="muted">No state found.</p>';
    };
    draw('');
    document.getElementById('stateSearch').oninput = (e) => draw(e.target.value.trim().toLowerCase());
  }

  function viewState(code) {
    const st = IMMY.states.find((s) => s.code === code);
    if (!st) return viewNotFound();
    store.set('immy.state', code);
    const res = IMMY.stateResources(st.code, st.name);
    const cats = [...new Set(res.map((r) => r.cat))];
    const local = IMMY.stateLocalGroups[code] || [];
    const wig = IMMY.wigLaws[code];
    const ups = C.meetups(code).slice(0, 3);
    render(`
      ${back('#/help', 'All states')}
      <h1>${esc(st.name)}</h1>
      ${wig ? `<div class="callout mint"><p><b>💇 Wig coverage law:</b> ${esc(wig)}</p></div>` :
        `<div class="callout"><p><b>💇 Wig coverage:</b> ${esc(st.name)} isn't on our list of states that require insurers to cover wigs, but your plan might still cover a "cranial prosthesis." It's worth asking. You can also <a href="#/money">see free wig programs</a>.</p></div>`}

      ${!IMMY.config.communityOpen ? `<div class="callout"><p>Local family chats and meetups on AloCrew are coming soon. For now, the support groups and programs below are the best places to start.</p></div>` : `
      <h2>💬 ${esc(st.name)} on AloCrew</h2>
      <div class="grid grid-2">
        <a class="card tint-brand" href="#/community/room/state-${code}"><span class="emoji">📍</span><h3>${esc(st.name)} Families chat</h3><p class="muted small">Connect with local parents and plan meetups. (Parents & adults)</p></a>
        <a class="card tint-pink" href="#/community/meetups?state=${code}"><span class="emoji">🎉</span><h3>Meetups (${ups.length})</h3><p class="muted small">${ups.length ? esc(ups[0].title) + ' · ' + esc(fmtDate(ups[0].date).m + ' ' + fmtDate(ups[0].date).d) : 'No meetups yet. Be the first to host one!'}</p></a>
      </div>`}

      ${local.length ? `<h2>🏡 Local groups</h2><div class="card">${local.map((g) => `
        <div class="resource"><div class="ricon">🤝</div><div><h4>${esc(g.name)}</h4><p>${esc(g.city)} · ${esc(g.type)}${g.meets ? ' · ' + esc(g.meets) : ''}</p>${g.link ? ext(g.link, 'Learn more') : ''}</div></div>`).join('')}</div>` : ''}

      ${cats.map((cat) => `
        <h2>${esc(cat)}</h2>
        <div class="card">
          ${res.filter((r) => r.cat === cat).map((r) => `
            <div class="resource"><div class="ricon">${r.icon}</div><div>
              <h4>${esc(r.title)}</h4><p>${esc(r.desc)}</p>${ext(r.link, r.linkText)}
            </div></div>`).join('')}
        </div>`).join('')}
      <p class="small muted" style="margin-top:14px">Links open trusted national directories filtered for your state. Group schedules change, so contact a group leader before you go. Know a group we're missing? Tell a moderator in the community.</p>
      ${footer}
    `, 'help');
  }

  function viewMoney() {
    const M = IMMY.money;
    render(`
      ${back('#/help', 'Help')}
      <h1>Money help & grants 💰</h1>
      <p style="font-size:1.06rem">${esc(M.intro)}</p>
      <div class="chips">${M.sections.map((s, i) => `<a class="chip" href="#sec${i}" data-jump="sec${i}">${s.icon} ${esc(s.title)}</a>`).join('')}</div>
      ${M.sections.map((s, i) => `
        <h2 id="sec${i}">${s.icon} ${esc(s.title)}</h2>
        <div class="grid grid-2">
          ${s.items.map((it) => `
            <div class="card">
              <h3>${esc(it.name)}</h3>
              <p class="small"><span class="pill ${s.tint === 'brand' ? 'brand' : s.tint}">Who</span> ${esc(it.who)}</p>
              <p>${esc(it.what)}</p>
              <p class="small muted"><b>How:</b> ${esc(it.how)}</p>
              ${ext(it.link, 'Visit website')}
            </div>`).join('')}
        </div>`).join('')}
      <a class="card tint-brand row" href="#/letters" style="margin-top:22px"><span class="emoji" style="margin:0">✉️</span><div><b>Need a wig prescription or insurance appeal?</b><div class="small muted">Use our fill-in letter templates →</div></div></a>
      <h2>💡 Money tips from families</h2>
      <div class="card tint-sun"><ul class="checks">${M.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
      <p class="small muted" style="margin-top:14px">Programs and eligibility change. Check each website for the latest details. AloCrew isn't affiliated with these organizations.</p>
      ${footer}
    `, 'help');
    document.querySelectorAll('[data-jump]').forEach((a) => a.onclick = (e) => {
      e.preventDefault();
      document.getElementById(a.dataset.jump).scrollIntoView({ behavior: 'smooth' });
    });
  }

  // ---------- Community ----------
  // Shown instead of the community until it has a real server, moderators and parental consent.
  function viewCommunitySoon() {
    render(`
      <section class="hero">
        <p class="hero-tag">Coming soon</p>
        <h1>The AloCrew community</h1>
        <p>We're building a safe place to talk with other kids, teens and families who get it. It isn't open yet.</p>
      </section>

      <h2>What's coming</h2>
      <div class="grid grid-2">
        <div class="card tint-sun"><span class="emoji">🧸</span><h3>Rooms for your age</h3><p class="muted small">Kids, teens and grown-ups will each have their own rooms.</p></div>
        <div class="card tint-sky"><span class="emoji">🛡️</span><h3>Real moderators</h3><p class="muted small">Trained people will check posts, and personal info will be blocked.</p></div>
        <div class="card tint-mint"><span class="emoji">🎉</span><h3>Local meetups</h3><p class="muted small">Family meetups in public places, checked by moderators before anyone sees them.</p></div>
        <div class="card tint-brand"><span class="emoji">🔒</span><h3>Parents in charge</h3><p class="muted small">Kids under 13 will need a parent's permission before they can join.</p></div>
      </div>

      <h2>Until then</h2>
      <div class="grid grid-3">
        <a class="card" href="#/help"><span class="emoji">📍</span><h3>Help in your state</h3><p class="muted small">Support groups, government programs, and school rights.</p></a>
        <a class="card" href="#/story"><span class="emoji">📚</span><h3>Read my Story</h3><p class="muted small">How one kid with alopecia got through it, chapter by chapter.</p></a>
        <a class="card" href="#/learn"><span class="emoji">🌱</span><h3>Learn about alopecia</h3><p class="muted small">What it is, myths vs. facts, and a fun quiz.</p></a>
      </div>

      <div class="callout mint" style="margin-top:22px">
        <p><b>Feeling down today?</b> That's okay. Visit <a href="#/learn/feelings">Big feelings are normal</a>, or talk to a trusted grown-up. If you ever feel unsafe, call or text <b>988</b>.</p>
      </div>
      ${footer}
    `, 'community');
  }

  function viewJoin() {
    let avatar = C.AVATARS[0];
    render(`
      <h1>Join the AloCrew community 💬</h1>
      <p class="muted">Chat with others who get it, join topic forums, and find meetups near you.</p>
      <div class="callout"><p>🛡️ <b>Safety first:</b> Kids, teens, and grown-ups each have their own rooms. There are no private messages. Moderators watch every room, and personal info is blocked automatically. <a href="#/safety">Read the guidelines</a></p></div>
      <form id="join" class="card" novalidate>
        <label for="nick">Pick a nickname <span class="muted small">(NOT your real name)</span></label>
        <input id="nick" type="text" maxlength="20" placeholder="e.g. RocketRider" required autocomplete="off">
        <label>Choose an avatar</label>
        <div class="avatar-pick" id="avatars">${C.AVATARS.map((a, i) => `<button type="button" aria-pressed="${i === 0}" data-a="${a}" aria-label="Avatar ${a}">${a}</button>`).join('')}</div>
        <label for="group">I am a…</label>
        <select id="group" required>
          <option value="">Choose one</option>
          ${Object.entries(C.AGE_GROUPS).map(([k, v]) => `<option value="${k}">${esc(v.label)}</option>`).join('')}
        </select>
        <label for="state">My state</label>
        <select id="state" required><option value="">Choose your state</option>${IMMY.states.map((s) => `<option value="${s.code}">${esc(s.name)}</option>`).join('')}</select>
        <div id="parentBox" hidden>
          <div class="callout warn" style="margin-top:16px"><p><b>Grown-up needed!</b> Kids under 13 need a parent's permission to join. We'll send them an email to confirm.</p></div>
          <label for="pemail">Parent or guardian email</label>
          <input id="pemail" type="email" placeholder="parent@example.com" autocomplete="off">
          <label class="check" style="margin-top:12px"><input type="checkbox" id="pconsent"> <span>I'm the parent or guardian, and I agree to let my child use the AloCrew community under the safety guidelines.</span></label>
        </div>
        <label class="check" style="margin-top:16px"><input type="checkbox" id="rules"> <span>I promise to be kind, keep personal info private, and follow the <a href="#/safety">community guidelines</a>.</span></label>
        <p id="joinErr" class="callout danger" hidden></p>
        <button class="btn" type="submit" style="margin-top:14px;width:100%">Join AloCrew 🎉</button>
      </form>
    `, 'community');
    const g = document.getElementById('group');
    g.onchange = () => { document.getElementById('parentBox').hidden = g.value !== 'kid'; };
    const saved = store.get('immy.state', '');
    if (saved) document.getElementById('state').value = saved;
    document.querySelectorAll('#avatars button').forEach((b) => b.onclick = () => {
      document.querySelectorAll('#avatars button').forEach((x) => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      avatar = b.dataset.a;
    });
    document.getElementById('join').onsubmit = (e) => {
      e.preventDefault();
      const err = document.getElementById('joinErr');
      const fail = (m) => { err.textContent = m; err.hidden = false; };
      const name = document.getElementById('nick').value.trim();
      const group = g.value;
      const state = document.getElementById('state').value;
      if (name.length < 3) return fail('Nickname needs at least 3 characters.');
      if (!/^[A-Za-z0-9_ ]+$/.test(name)) return fail('Use only letters, numbers, spaces, or underscores.');
      if (/\s[A-Z][a-z]+$/.test(name) && /^[A-Z][a-z]+\s/.test(name)) return fail('That looks like a real first and last name. Pick a fun nickname instead!');
      const nickProblem = IMMY.safety.checkNickname(name);
      if (nickProblem) return fail(nickProblem);
      if (!group) return fail('Tell us if you\'re a kid, teen, parent, or adult.');
      if (!state) return fail('Choose your state so we can show local groups.');
      let consent = null;
      if (group === 'kid') {
        const pe = document.getElementById('pemail').value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(pe)) return fail('Please enter a parent or guardian email.');
        if (!document.getElementById('pconsent').checked) return fail('A parent or guardian needs to check the permission box.');
        consent = { status: 'pending-verification', requestedAt: Date.now() }; // parent email is sent to the server only, never shown in the app
      }
      if (!document.getElementById('rules').checked) return fail('Please agree to the community guidelines.');
      const profile = C.saveProfile({ name, avatar, group, state, consent });
      store.set('immy.state', state);
      toast(`Welcome, ${profile.name}! 🎉`);
      go('#/community');
    };
  }

  function viewCommunity() {
    const p = C.getProfile();
    if (!p) return viewJoin();
    const rooms = C.roomsFor(p);
    const ups = C.meetups(p.state).slice(0, 2);
    render(`
      <div class="row"><h1 style="margin:0">Community 💬</h1><span class="spacer"></span><a class="btn soft small" href="#/community/profile">${p.avatar} ${esc(p.name)}</a></div>
      <p class="muted">You're in the <b>${esc(C.AGE_GROUPS[p.group].label)}</b> rooms. ${p.group === 'kid' || p.group === 'teen' ? 'These rooms are only for people your age, plus moderators.' : ''}</p>
      ${p.consent && p.consent.status === 'pending-verification' ? `<div class="callout warn"><p><b>Waiting for your grown-up:</b> once your parent confirms by email, you'll be fully set up. (Demo mode lets you look around now.)</p></div>` : ''}
      ${C.isMod(p) ? `<a class="card tint-brand row" href="#/moderation" style="margin-bottom:12px"><span class="emoji" style="margin:0">🛡️</span><div><b>Review queue</b><div class="small muted">${C.queueCount()} items need a moderator</div></div></a>` : ''}
      ${p.mutedUntil > Date.now() ? `<div class="callout warn"><p>⏸️ You've been paused from posting for a little while because of too many blocked messages. You can still read everything.</p></div>` : ''}
      <span class="pill sun">Demo mode: messages are saved on this device only</span>

      <h2>Group chats & forums</h2>
      <div class="room-list">
        ${rooms.map((r) => {
          const last = C.lastMessage(r.id);
          return `<a class="card room" href="#/community/room/${r.id}">
            <div class="ricon">${r.icon}</div>
            <div><h3 style="margin:0">${esc(r.name)}</h3><p class="muted small" style="margin:0">${last ? `<b>${esc(last.user.name)}:</b> ${esc(last.text.slice(0, 60))}` : esc(r.desc)}</p></div>
            <span class="small muted">${last ? timeAgo(last.at) : ''}</span>
          </a>`;
        }).join('')}
      </div>

      <div class="row" style="margin-top:22px"><h2 style="margin:0">🎉 Meetups near you</h2><span class="spacer"></span><a href="#/community/meetups">See all →</a></div>
      <div class="stack" style="margin-top:12px">${ups.length ? ups.map(meetupCard).join('') : `<div class="card muted">No meetups in ${esc(stateName(p.state))} yet. ${C.canHostMeetup(p) ? '<a href="#/community/meetups">Host the first one!</a>' : 'Ask a parent to host one!'}</div>`}</div>
      ${footer}
    `, 'community');
    wireMeetups();
  }

  function pendingPill(item) {
    return item.status === 'pending' ? '<span class="pill sun pending-pill">⏳ Waiting for a moderator</span>' : '';
  }

  function msgHtml(m, me) {
    const mine = me && m.user.id === me.id;
    const hearted = me && (m.hearts || []).includes(me.id);
    return `<div class="msg ${mine ? 'me' : ''}" data-id="${m.id}">
      <div class="avatar" aria-hidden="true">${m.user.avatar}</div>
      <div><div class="bubble"><div class="who notr">${esc(m.user.name)} ${m.user.group === 'mod' ? '🛡️' : ''} · ${timeAgo(m.at)}</div><p class="ugc">${esc(m.text)}</p>${pendingPill(m)}</div>
        <div class="msg-actions">
          <button class="iconbtn" data-heart="${m.id}" aria-label="Heart this message">${hearted ? '💜' : '🤍'} ${(m.hearts || []).length || ''}</button>
          ${!mine && m.user.group !== 'mod' ? `<button class="iconbtn" data-report="${m.id}">🚩 Report</button>` : ''}
        </div></div></div>`;
  }

  function wireActions(container, rerender) {
    const me = C.getProfile();
    container.querySelectorAll('[data-heart]').forEach((b) => b.onclick = () => { C.toggleHeart(b.dataset.heart, me); rerender(); });
    container.querySelectorAll('[data-report]').forEach((b) => b.onclick = () => openReport(b.dataset.report, rerender));
  }

  function openReport(id, after) {
    const me = C.getProfile();
    const dlg = document.createElement('dialog');
    dlg.innerHTML = `<form class="dlg" method="dialog">
      <h2 style="margin-top:0">Report this post 🚩</h2>
      <p class="muted">Thanks for looking out for the community. A moderator will review it. It will be hidden for you right away.</p>
      ${['Mean or bullying', 'Sharing personal info', 'Asking to chat somewhere else', 'Seems like an adult in a kids/teen room', 'Someone might be in danger', 'Something else'].map((r, i) =>
        `<label class="check"><input type="radio" name="r" value="${esc(r)}" ${i === 0 ? 'checked' : ''}> ${esc(r)}</label>`).join('')}
      <div class="row" style="margin-top:16px"><button class="btn danger" value="ok">Report</button><button class="btn ghost" value="cancel">Cancel</button></div>
    </form>`;
    document.body.appendChild(dlg);
    dlg.addEventListener('close', () => {
      if (dlg.returnValue === 'ok') {
        const reason = dlg.querySelector('input[name=r]:checked').value;
        C.report(id, me, reason);
        toast('Reported. Thank you for keeping AloCrew safe. 💜');
        if (reason === 'Someone might be in danger') showCrisis();
        after();
      }
      dlg.remove();
    });
    dlg.showModal();
  }

  function handlePostResult(res) {
    if (res.crisis) showCrisis();
    if (!res.ok) { if (res.message) toast(res.message); return false; }
    if (res.action === 'hold' && res.message) setTimeout(() => toast(res.message), 50);
    return true;
  }

  function viewRoom(id, tab) {
    const p = C.getProfile();
    if (!p) return viewJoin();
    const room = C.getRoom(id);
    if (!room) return viewNotFound();
    if (!C.canAccess(room, p)) {
      return render(`${back('#/community', 'Community')}<div class="card center" style="padding:30px"><span class="emoji">🔒</span><h2>This room is for ${room.audience.map((a) => IMMY.lang === 'es' ? C.AGE_GROUPS[a].label : C.AGE_GROUPS[a].short + 's').join(' & ')}</h2>
        <p class="muted">To keep everyone safe, rooms are split by age group. ${p.group === 'kid' || p.group === 'teen' ? 'Ask your parent to check out this room for your family!' : ''}</p><a class="btn" href="#/community">Back to my rooms</a></div>`, 'community');
    }
    tab = tab || 'chat';
    const isState = !!room.state;
    render(`
      ${back('#/community', 'Community')}
      <div class="row"><div class="ricon" style="font-size:2rem">${room.icon}</div><div><h1 style="margin:0">${esc(room.name)}</h1><p class="muted small" style="margin:0">${esc(room.desc)}</p></div></div>
      ${room.moderated ? '<p class="small" style="margin-top:8px"><span class="pill brand">🛡️ Extra-safe room: moderators review every message</span></p>' : ''}
      <div class="tabs" role="tablist">
        <button role="tab" class="${tab === 'chat' ? 'active' : ''}" data-tab="chat">💬 Group chat</button>
        <button role="tab" class="${tab === 'topics' ? 'active' : ''}" data-tab="topics">📌 Forum topics</button>
        ${isState ? `<button role="tab" class="${tab === 'meetups' ? 'active' : ''}" data-tab="meetups">🎉 Meetups</button>` : ''}
      </div>
      <div id="roomBody"></div>
    `, 'community');
    document.querySelectorAll('.tabs button').forEach((b) => b.onclick = () => { location.hash = `#/community/room/${id}?tab=${b.dataset.tab}`; });
    const body = document.getElementById('roomBody');

    if (tab === 'chat') {
      body.innerHTML = `<div class="chat">
        <div class="chat-log" id="log" aria-live="polite"></div>
        <form class="chat-form" id="chatForm"><input id="chatInput" type="text" maxlength="1000" placeholder="Say something kind…" autocomplete="off" aria-label="Message"><button class="btn" type="submit">Send</button></form>
      </div>
      <p class="small muted" style="margin-top:8px">🔒 Never share your real name, school, address, phone, or social media. 🚩 See something wrong? Tap Report.</p>`;
      const log = document.getElementById('log');
      const draw = () => {
        const list = C.messages(id);
        log.innerHTML = `<div class="system-msg">Welcome to ${esc(room.name)}! Be kind 💜</div>` + list.map((m) => msgHtml(m, p)).join('');
        wireActions(log, draw);
        log.scrollTop = log.scrollHeight;
      };
      draw();
      liveRefresh = draw;
      document.getElementById('chatForm').onsubmit = (e) => {
        e.preventDefault();
        const input = document.getElementById('chatInput');
        const res = C.send(id, p, input.value);
        if (handlePostResult(res)) { input.value = ''; draw(); }
      };
    } else if (tab === 'topics') {
      const draw = () => {
        const list = C.threads(id);
        body.innerHTML = `
          <details class="acc" id="newT"><summary>✏️ Start a new topic</summary><div class="acc-body">
            <form id="threadForm"><label for="tTitle">Title</label><input id="tTitle" type="text" maxlength="120" placeholder="What do you want to talk about?">
            <label for="tBody">Details</label><textarea id="tBody" maxlength="1000" placeholder="Share more (optional)"></textarea>
            <button class="btn" style="margin-top:10px">Post topic</button></form></div></details>
          <div class="card">${list.length ? list.map((t) => `
            <div class="thread"><div class="avatar">${t.user.avatar}</div><div>
              <h4><a class="ugc" href="#/community/thread/${t.id}">${esc(t.title)}</a></h4>
              <div class="thread-meta"><span>${esc(t.user.name)}</span>${groupPill(t.user.group)}<span>${timeAgo(t.at)}</span><span>💬 ${t.replies.length}</span><span>💜 ${t.hearts.length}</span>${pendingPill(t)}</div>
            </div></div>`).join('') : '<p class="muted center" style="margin:0">No topics yet. Start the first one!</p>'}</div>`;
        document.getElementById('threadForm').onsubmit = (e) => {
          e.preventDefault();
          const res = C.createThread(id, p, document.getElementById('tTitle').value, document.getElementById('tBody').value);
          if (handlePostResult(res)) { toast('Topic posted!'); location.hash = '#/community/thread/' + res.thread.id; }
        };
      };
      draw();
      liveRefresh = draw;
    } else if (tab === 'meetups') {
      body.innerHTML = `<div class="stack">${C.meetups(room.state).map(meetupCard).join('') || '<div class="card muted">No meetups yet.</div>'}</div>
        <a class="btn" style="margin-top:14px" href="#/community/meetups?state=${room.state}">Host or browse meetups</a>`;
      wireMeetups();
    }
  }

  function viewThread(id) {
    const p = C.getProfile();
    if (!p) return viewJoin();
    const t = C.getThread(id);
    if (!t) return viewNotFound();
    const room = C.getRoom(t.room);
    if (!C.canAccess(room, p)) return viewRoom(t.room);
    const draw = () => {
      const th = C.getThread(id);
      render(`
        ${back(`#/community/room/${room.id}?tab=topics`, room.name)}
        <div class="card">
          <div class="thread"><div class="avatar">${th.user.avatar}</div><div>
            <h2 class="ugc" style="margin:0 0 4px">${esc(th.title)}</h2>
            <div class="thread-meta"><span>${esc(th.user.name)}</span>${groupPill(th.user.group)}<span>${timeAgo(th.at)}</span></div>
          </div></div>
          ${th.body ? `<p class="ugc" style="margin-top:12px;white-space:pre-wrap">${esc(th.body)}</p>` : ''}
          <div class="msg-actions"><button class="iconbtn" data-heart="${th.id}">${th.hearts.includes(p.id) ? '💜' : '🤍'} ${th.hearts.length || ''}</button>
          ${th.user.id !== p.id && th.user.group !== 'mod' ? `<button class="iconbtn" data-report="${th.id}">🚩 Report</button>` : ''}</div>
        </div>
        <h3 style="margin-top:20px">${th.replies.length} ${th.replies.length === 1 ? 'reply' : 'replies'}</h3>
        <div class="card">${th.replies.map((r) => `
          <div class="thread"><div class="avatar">${r.user.avatar}</div><div>
            <div class="thread-meta"><b>${esc(r.user.name)}</b>${groupPill(r.user.group)}<span>${timeAgo(r.at)}</span></div>
            <p class="ugc" style="margin:4px 0;white-space:pre-wrap">${esc(r.text)}</p>${pendingPill(r)}
            <div class="msg-actions"><button class="iconbtn" data-heart="${r.id}">${(r.hearts || []).includes(p.id) ? '💜' : '🤍'} ${(r.hearts || []).length || ''}</button>
            ${r.user.id !== p.id ? `<button class="iconbtn" data-report="${r.id}">🚩 Report</button>` : ''}</div>
          </div></div>`).join('') || '<p class="muted" style="margin:0">No replies yet. Be the first to help!</p>'}</div>
        <form id="replyForm" class="card" style="margin-top:14px"><label for="rText" style="margin-top:0">Write a reply</label>
          <textarea id="rText" maxlength="1000" placeholder="Be kind and supportive 💜"></textarea>
          <button class="btn" style="margin-top:10px">Reply</button></form>
      `, 'community');
      wireActions($main, draw);
      document.getElementById('replyForm').onsubmit = (e) => {
        e.preventDefault();
        const res = C.reply(id, p, document.getElementById('rText').value);
        if (handlePostResult(res)) { toast('Reply posted!'); draw(); }
      };
    };
    draw();
  }

  function meetupCard(m) {
    const p = C.getProfile();
    const dt = fmtDate(m.date, m.time);
    const going = p && m.going.includes(p.id);
    const canRsvp = p && C.canHostMeetup(p);
    return `<div class="card meetup">
      <div class="datebox"><div class="m">${dt.m}</div><div class="d">${dt.d}</div></div>
      <div>
        <div class="row" style="gap:6px">${m.status === 'pending' ? '<span class="pill sun">⏳ Waiting for moderator review</span>' : ''}<span class="pill brand">${esc(m.type)}</span><span class="pill">${esc(m.city)}, ${esc(stateName(m.state))}</span></div>
        <h3 class="ugc" style="margin:6px 0 2px">${esc(m.title)}</h3>
        <p class="small muted notr" style="margin:0 0 6px">📅 ${esc(dt.full)} · 📍 ${esc(m.place)}</p>
        ${m.desc ? `<p class="small ugc">${esc(m.desc)}</p>` : ''}
        <div class="row"><span class="small muted">${m.host.avatar} Hosted by ${esc(m.host.name)} · ${m.going.length} going</span><span class="spacer"></span>
        ${canRsvp ? `<button class="btn small ${going ? 'soft' : ''}" data-rsvp="${m.id}">${going ? '✓ Going' : 'RSVP'}</button>`
          : p ? `<span class="small"><b>Ask a parent to RSVP!</b></span>` : `<a class="btn small soft" href="#/community">Join to RSVP</a>`}</div>
      </div></div>`;
  }
  function wireMeetups() {
    const p = C.getProfile();
    document.querySelectorAll('[data-rsvp]').forEach((b) => b.onclick = () => {
      const on = C.toggleRsvp(b.dataset.rsvp, p);
      toast(on ? 'You\'re going! Moderators will share exact details closer to the date. 🎉' : 'RSVP removed.');
      route();
    });
  }

  function viewMeetups(query) {
    const p = C.getProfile();
    const filter = query.has('state') ? query.get('state') : (p ? p.state : '');
    const list = C.meetups(filter || null);
    render(`
      ${back('#/community', 'Community')}
      <h1>Meetups 🎉</h1>
      <p class="muted">Local get-togethers for alopecia families. Meetups are always in public places, and kids attend with a parent or guardian.</p>
      <label for="mf">Show meetups in</label>
      <select id="mf"><option value="">All states</option>${IMMY.states.map((s) => `<option value="${s.code}" ${s.code === filter ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select>
      <div class="stack" style="margin-top:14px">${list.map(meetupCard).join('') || `<div class="card muted">No upcoming meetups${filter ? ' in ' + esc(stateName(filter)) : ''}.</div>`}</div>

      ${p && C.canHostMeetup(p) ? `
        <h2>Host a meetup</h2>
        <form id="mForm" class="card">
          <label for="mt">Title *</label><input id="mt" type="text" maxlength="80" placeholder="e.g. Saturday park playdate">
          <label for="mtype">Type</label><select id="mtype"><option>Park / outdoors</option><option>Activity</option><option>Parents only</option><option>Teen hangout (with chaperones)</option><option>Virtual</option></select>
          <div class="grid grid-2" style="gap:0 14px">
            <div><label for="ms">State *</label><select id="ms">${IMMY.states.map((s) => `<option value="${s.code}" ${s.code === (filter || p.state) ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}<option value="ALL">Online (everyone)</option></select></div>
            <div><label for="mc">City *</label><input id="mc" type="text" maxlength="40" placeholder="City or 'Online'"></div>
            <div><label for="md">Date *</label><input id="md" type="date"></div>
            <div><label for="mtime">Time *</label><input id="mtime" type="time"></div>
          </div>
          <label for="mp">Public place *</label><input id="mp" type="text" maxlength="100" placeholder="e.g. Central Park playground (no home addresses)">
          <label for="mdesc">Details</label><textarea id="mdesc" maxlength="500" placeholder="What to bring, who it's for…"></textarea>
          <div class="callout warn"><p>📋 Meetups must be in a <b>public place</b>. Never post a home address. Kids under 18 must come with a parent or guardian. Moderators review every meetup before it's shown to others.</p></div>
          <button class="btn">Post meetup</button>
        </form>` : p ? `<div class="callout" style="margin-top:20px"><p>Want to host a meetup? Ask your parent or guardian to set one up in AloCrew. 💜</p></div>` : `<a class="btn" href="#/community" style="margin-top:18px">Join to RSVP or host</a>`}
      ${footer}
    `, 'community');
    document.getElementById('mf').onchange = (e) => { location.hash = '#/community/meetups' + (e.target.value ? '?state=' + e.target.value : '?state='); };
    wireMeetups();
    const f = document.getElementById('mForm');
    if (f) f.onsubmit = (e) => {
      e.preventDefault();
      const v = (id) => document.getElementById(id).value;
      const res = C.createMeetup(p, { title: v('mt'), type: v('mtype'), state: v('ms'), city: v('mc'), date: v('md'), time: v('mtime'), place: v('mp'), desc: v('mdesc') });
      if (handlePostResult(res)) {
        go('#/community/meetups?state=' + res.meetup.state);
        toast(res.pending ? 'Meetup sent! A moderator will review it before others can see it. 🎉' : 'Meetup posted! 🎉');
      }
    };
  }

  function viewProfile() {
    const p = C.getProfile();
    if (!p) return viewJoin();
    render(`
      ${back('#/community', 'Community')}
      <div class="card center"><div class="avatar" style="width:84px;height:84px;font-size:3rem;margin:0 auto 10px">${p.avatar}</div>
        <h1 style="margin:0">${esc(p.name)}</h1><p>${groupPill(p.group)} <span class="pill">📍 ${esc(stateName(p.state))}</span></p>
        <p class="small muted">Joined ${new Date(p.joinedAt).toLocaleDateString()}</p></div>
      <h2>Moderator tools</h2>
      <div class="card">
        ${C.isMod(p) ? `<p style="margin-top:0">🛡️ Moderator mode is on.</p>
          <div class="row"><a class="btn" href="#/moderation">Open review queue (${C.queueCount()})</a><button class="btn ghost" id="modOff">Turn off moderator mode</button></div>`
        : `<p class="small muted" style="margin-top:0">For trained moderators only. Enter the moderator PIN to review flagged posts.</p>
          <form id="modForm" class="row"><input id="modPin" type="password" inputmode="numeric" maxlength="12" placeholder="Moderator PIN" style="max-width:200px" autocomplete="off"><button class="btn soft">Turn on moderator mode</button></form>`}
      </div>
      <h2>Settings</h2>
      <div class="card stack">
        <a class="btn soft" href="#/safety">🛡️ Community guidelines</a>
        <button class="btn ghost" id="leave">Leave community on this device</button>
        <button class="btn ghost" id="reset">Reset demo messages</button>
      </div>
    `, 'community');
    const modForm = document.getElementById('modForm');
    if (modForm) modForm.onsubmit = (e) => {
      e.preventDefault();
      if (IMMY.config.modPin && document.getElementById('modPin').value === IMMY.config.modPin) {
        C.saveProfile({ ...p, isModerator: true }); toast('Moderator mode on 🛡️'); go('#/moderation');
      } else toast('That PIN isn\'t right.');
    };
    const modOff = document.getElementById('modOff');
    if (modOff) modOff.onclick = () => { C.saveProfile({ ...p, isModerator: false }); toast('Moderator mode off.'); route(); };
    document.getElementById('leave').onclick = () => { if (confirm('Leave the community on this device? You can rejoin anytime.')) { C.leave(); toast('You\'ve left. Come back anytime! 💜'); location.hash = '#/community'; } };
    document.getElementById('reset').onclick = () => { if (confirm('Reset all demo messages and meetups on this device?')) { C.resetDemo(); toast('Demo data reset.'); location.hash = '#/community'; } };
  }

  function viewSafety() {
    render(`
      ${back('#/community', 'Community')}
      <h1>Community guidelines 🛡️</h1>
      <p style="font-size:1.06rem">AloCrew is a kindness zone. These rules keep everyone safe, especially our youngest members.</p>
      <div class="grid grid-2">
        <div class="card tint-mint"><h3>💜 Be kind</h3><p class="small">No teasing, bullying, or mean jokes about anyone's looks. Lift people up.</p></div>
        <div class="card tint-sky"><h3>🔒 Stay private</h3><p class="small">Never share your real name, school, address, phone number, photos, or social media. AloCrew blocks these automatically.</p></div>
        <div class="card tint-pink"><h3>🚫 No private chats</h3><p class="small">AloCrew has no DMs. If anyone asks you to chat on another app or meet alone, report it and tell a grown-up.</p></div>
        <div class="card tint-sun"><h3>🩺 Not medical advice</h3><p class="small">Share experiences, but always check with your own doctor before trying anything.</p></div>
        <div class="card tint-brand"><h3>👥 Age-based rooms</h3><p class="small">Kids, teens, and grown-ups each have their own rooms. Adults can't join kid or teen rooms (except trained moderators).</p></div>
        <div class="card"><h3>🎉 Safe meetups</h3><p class="small">Public places only, hosted by parents or adults, reviewed by moderators. Kids and teens always attend with a parent or guardian.</p></div>
      </div>
      <h2>If something feels wrong</h2>
      <ul class="checks">
        <li>Tap <b>🚩 Report</b> on any message. It's anonymous.</li>
        <li>Tell a parent or trusted adult.</li>
        <li>If you or someone else might be in danger, call <b>911</b>, or call or text <b>988</b>.</li>
      </ul>
      ${footer}
    `, 'community');
  }

  function viewNotFound() {
    render(`<div class="card center" style="padding:30px"><span class="emoji">🧭</span><h2>Oops, we couldn't find that page.</h2><a class="btn" href="#/home">Go home</a></div>`, '');
  }

  // ---------- shared UI for other view modules (js/views/*.js) ----------
  IMMY.ui = { render, esc, toast, back, ext, footer, go, store, timeAgo, fmtDate, stateName, showCrisis, getMode: () => mode };

  // ---------- router ----------
  let liveRefresh = null;
  function route() {
    liveRefresh = null;
    const hash = location.hash.replace(/^#\/?/, '') || 'home';
    const [path, qs] = hash.split('?');
    const query = new URLSearchParams(qs || '');
    const parts = path.split('/').filter(Boolean);
    const [a, b, c] = parts;
    if (!IMMY.config.communityOpen && (a === 'community' || a === 'moderation')) return viewCommunitySoon();
    switch (a) {
      case 'home': return viewHome();
      case 'story': return b === 'edit' ? IMMY.routes.storyEdit() : viewStory();
      case 'learn': return b ? viewLearnTopic(b) : viewLearn();
      case 'quiz': return viewQuiz();
      case 'treatments': return viewTreatments();
      case 'journey': return b ? viewPhase(b) : viewJourney();
      case 'help': return b ? viewState(b.toUpperCase()) : viewHelp();
      case 'money': return viewMoney();
      case 'safety': return viewSafety();
      case 'community':
        if (b === 'room' && c) return viewRoom(c, query.get('tab'));
        if (b === 'thread' && c) return viewThread(c);
        if (b === 'meetups') return viewMeetups(query);
        if (b === 'profile') return viewProfile();
        return viewCommunity();
      default:
        if (IMMY.routes && IMMY.routes[a]) return IMMY.routes[a](parts.slice(1), query);
        return viewNotFound();
    }
  }
  window.addEventListener('hashchange', route);
  // Live updates when another tab posts (demo stand-in for realtime backend)
  window.addEventListener('storage', (e) => { if (e.key === 'immy.community.v1' && liveRefresh) liveRefresh(); });
  route();

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
