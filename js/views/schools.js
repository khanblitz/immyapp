/* School toolkit, lessons and pledge views. Routes: #/schools, #/schools/guide/:id, #/schools/lesson/:id */
window.IMMY = window.IMMY || {};
IMMY.routes = IMMY.routes || {};

(function () {
  const PLEDGE_KEY = 'immy.schoolPledges.v1';

  function printBar(label) {
    return `<div class="row no-print" style="margin:10px 0 16px"><button class="btn soft small" onclick="window.print()">🖨️ ${label || 'Print or save as PDF'}</button></div>`;
  }

  function hub() {
    const { render, esc, footer, back, store } = IMMY.ui;
    const S = IMMY.schools;
    const pledges = store.get(PLEDGE_KEY, []);
    render(`
      ${back('#/home', 'Home')}
      <section class="hero" style="background:linear-gradient(135deg,#3b9bf0,#6c4ee3 60%,#a35cf0)">
        <p style="margin:0;font-weight:800">For teachers, nurses & counselors</p>
        <h1>AloCrew for Schools 🏫</h1>
        <p>${esc(S.intro)}</p>
        <div class="row"><a class="btn" href="#/schools/lesson/35">See a sample lesson</a><a class="btn ghost" href="#/partner/schools">Why partner with AloCrew</a></div>
      </section>

      <h2>📚 Staff toolkit</h2>
      <div class="grid grid-2">
        ${S.toolkit.map((t) => `<a class="card" href="#/schools/guide/${t.id}"><span class="emoji">${t.icon}</span><h3>${esc(t.title)}</h3><p class="muted small">${esc(t.summary)}</p></a>`).join('')}
        <a class="card tint-sun" href="#/letters"><span class="emoji">✉️</span><h3>Letter templates</h3><p class="muted small">504 request, head-covering exception, and a "meet my child" letter for teachers.</p></a>
      </div>

      <h2>🍎 Classroom lessons (SEL)</h2>
      <p class="muted">Ready-to-teach lessons for each grade band, mapped to CASEL social-emotional learning competencies.</p>
      <div class="grid grid-2">
        ${S.lessons.map((l) => `<a class="card tint-brand" href="#/schools/lesson/${l.id}"><span class="emoji">${l.icon}</span><span class="pill">Grades ${esc(l.grades)} · ${l.minutes} min</span><h3 style="margin-top:6px">${esc(l.title)}</h3><p class="muted small">${l.casel.map(esc).join(' · ')}</p></a>`).join('')}
      </div>
      <div class="callout warn"><p>${esc(S.teacherNote)}</p></div>

      <h2>🏅 Become an AloCrew-Friendly School</h2>
      <div class="card">
        <p>Schools that take the pledge commit to:</p>
        <ul class="checks">${S.pledge.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        <form id="pledgeForm" class="no-print">
          <div class="grid grid-2" style="gap:0 14px">
            <div><label for="pSchool">School name</label><input id="pSchool" type="text" maxlength="80"></div>
            <div><label for="pState">State</label><select id="pState"><option value="">Choose</option>${IMMY.states.map((s) => `<option value="${s.code}">${esc(s.name)}</option>`).join('')}</select></div>
          </div>
          <label for="pRole">Your role</label>
          <select id="pRole"><option>Principal / administrator</option><option>Teacher</option><option>School nurse</option><option>School counselor</option><option>Parent / PTA</option></select>
          <label class="check" style="margin-top:12px"><input type="checkbox" id="pAgree"> <span>I'm authorized to make this commitment for our school.</span></label>
          <button class="btn" style="margin-top:12px">Take the pledge</button>
        </form>
        ${pledges.length ? `<h3 style="margin-top:18px">Pledged schools</h3><div class="chips">${pledges.map((p) => `<span class="chip">🏅 ${esc(p.school)}, ${esc(p.state)}</span>`).join('')}</div>` : ''}
      </div>
      ${footer}
    `, 'help');

    document.getElementById('pledgeForm').onsubmit = (e) => {
      e.preventDefault();
      const school = document.getElementById('pSchool').value.trim();
      const state = document.getElementById('pState').value;
      if (!school || !state) return IMMY.ui.toast('Please add your school name and state.');
      if (!document.getElementById('pAgree').checked) return IMMY.ui.toast('Please confirm you can make this commitment.');
      const list = store.get(PLEDGE_KEY, []);
      list.push({ school, state, role: document.getElementById('pRole').value, at: Date.now() });
      store.set(PLEDGE_KEY, list);
      IMMY.ui.toast('Thank you! Your school is now AloCrew-Friendly 🏅');
      const email = IMMY.config.contactEmail;
      if (email) location.href = `mailto:${email}?subject=${encodeURIComponent('AloCrew-Friendly School pledge: ' + school)}&body=${encodeURIComponent(`School: ${school}\nState: ${state}\nRole: ${document.getElementById('pRole').value}\n\nPlease send us our AloCrew-Friendly School badge.`)}`;
      hub();
    };
  }

  function guide(id) {
    const { render, esc, footer, back } = IMMY.ui;
    const t = IMMY.schools.toolkit.find((x) => x.id === id);
    if (!t) return IMMY.ui.go('#/schools');
    render(`
      <div class="no-print">${back('#/schools', 'AloCrew for Schools')}</div>
      <div class="card tint-sky"><span class="emoji">${t.icon}</span><h1 style="margin:0">${esc(t.title)}</h1><p class="muted" style="margin:4px 0 0">${esc(t.summary)}</p></div>
      ${printBar()}
      ${t.sections.map((s) => `<h2>${esc(s.h)}</h2><div class="card"><ul class="checks">${s.list.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></div>`).join('')}
      <p class="small muted print-only">From AloCrew for Schools · ${esc(IMMY.appUrl())}</p>
      ${footer}
    `, 'help');
  }

  function lesson(id) {
    const { render, esc, footer, back } = IMMY.ui;
    const l = IMMY.schools.lessons.find((x) => x.id === id);
    if (!l) return IMMY.ui.go('#/schools');
    render(`
      <div class="no-print">${back('#/schools', 'AloCrew for Schools')}</div>
      <div class="card tint-brand"><span class="emoji">${l.icon}</span>
        <span class="pill">Grades ${esc(l.grades)} · ${l.minutes} minutes</span>
        <h1 style="margin:6px 0">${esc(l.title)}</h1>
        <p class="small" style="margin:0"><b>SEL competencies:</b> ${l.casel.map(esc).join(', ')}</p></div>
      ${printBar('Print lesson plan')}
      <div class="grid grid-2">
        <div class="card"><h3>🎯 Learning goals</h3><ul class="checks">${l.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul></div>
        <div class="card"><h3>🧰 Materials</h3><ul class="checks">${l.materials.map((g) => `<li>${esc(g)}</li>`).join('')}</ul></div>
      </div>
      <h2>📝 Lesson steps</h2>
      <div class="card"><ol class="steps">${l.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>
      <h2>🎬 Closing</h2>
      <p class="quote">${esc(l.closing)}</p>
      <div class="callout warn"><p>${esc(IMMY.schools.teacherNote)}</p></div>
      <p class="small muted print-only">From AloCrew for Schools · ${esc(IMMY.appUrl())}</p>
      ${footer}
    `, 'help');
  }

  IMMY.routes.schools = function (parts) {
    if (parts[0] === 'guide' && parts[1]) return guide(parts[1]);
    if (parts[0] === 'lesson' && parts[1]) return lesson(parts[1]);
    return hub();
  };
})();
