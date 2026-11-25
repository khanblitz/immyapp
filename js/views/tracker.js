/* Hair & mood tracker views. Routes: #/tracker, #/tracker/summary */
window.IMMY = window.IMMY || {};
IMMY.routes = IMMY.routes || {};

(function () {
  const MOODS = ['😢', '😕', '😐', '🙂', '😄'];
  const MOOD_WORDS = ['Really hard', 'Not great', 'Okay', 'Good', 'Great'];
  const AREAS = [['brows', 'Eyebrows'], ['lashes', 'Eyelashes'], ['body', 'Body hair'], ['nails', 'Nail changes']];
  const TRENDS = { more: '🌱 More hair', same: '➖ About the same', less: '🍂 Less hair' };

  function chart(entries) {
    const pts = entries.filter((e) => typeof e.bare === 'number').slice().sort((a, b) => a.date.localeCompare(b.date));
    if (pts.length < 2) return `<p class="muted small" style="margin:0">Add at least 2 check-ins to see your chart.</p>`;
    const W = 640, H = 220, P = { l: 44, r: 14, t: 14, b: 34 };
    const t0 = new Date(pts[0].date).getTime(), t1 = new Date(pts[pts.length - 1].date).getTime() || t0 + 1;
    const x = (d) => P.l + ((new Date(d).getTime() - t0) / Math.max(1, t1 - t0)) * (W - P.l - P.r);
    const y = (v) => P.t + (v / 100) * (H - P.t - P.b);
    const path = pts.map((p, i) => `${i ? 'L' : 'M'}${x(p.date).toFixed(1)},${y(p.bare).toFixed(1)}`).join(' ');
    const fmt = (d) => new Date(d + 'T12:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    return `<svg viewBox="0 0 ${W} ${H}" class="tchart" role="img" aria-label="Chart of scalp hair loss over time">
      ${[0, 25, 50, 75, 100].map((v) => `<line x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}" class="grid-line"/><text x="${P.l - 8}" y="${y(v) + 4}" text-anchor="end" class="axis">${v}%</text>`).join('')}
      <path d="${path}" class="line"/>
      ${pts.map((p) => `<circle cx="${x(p.date)}" cy="${y(p.bare)}" r="5" class="dot"><title>${fmt(p.date)}: ${p.bare}% bare</title></circle>`).join('')}
      <text x="${P.l}" y="${H - 8}" class="axis">${fmt(pts[0].date)}</text>
      <text x="${W - P.r}" y="${H - 8}" text-anchor="end" class="axis">${fmt(pts[pts.length - 1].date)}</text>
    </svg>
    <p class="small muted" style="margin:6px 0 0">Line shows about how much of the scalp has <b>no hair</b>. Going up means more hair. 🌱</p>`;
  }

  function entryRow(e, opts) {
    const esc = IMMY.ui.esc;
    const d = new Date(e.date + 'T12:00').toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    const areas = AREAS.filter(([k]) => e.areas && e.areas[k]).map(([, l]) => l);
    return `<div class="card tentry">
      ${e.photo && opts.photos ? `<img src="${e.photo}" alt="Scalp photo from ${esc(d)}" class="tphoto">` : ''}
      <div>
        <div class="row" style="gap:6px"><b>${esc(d)}</b><span style="font-size:1.4rem" title="${MOOD_WORDS[e.mood - 1] || ''}">${MOODS[e.mood - 1] || ''}</span>
          ${e.trend ? `<span class="pill">${TRENDS[e.trend]}</span>` : ''}${typeof e.bare === 'number' ? `<span class="pill brand">${e.bare}% bare</span>` : ''}</div>
        ${areas.length ? `<p class="small" style="margin:4px 0">Also affected: ${areas.map(esc).join(', ')}</p>` : ''}
        ${e.treatment ? `<p class="small" style="margin:4px 0">💊 ${esc(e.treatment)}</p>` : ''}
        ${e.note ? `<p class="small muted" style="margin:4px 0;white-space:pre-wrap">${esc(e.note)}</p>` : ''}
        ${opts.actions ? `<button class="iconbtn no-print" data-del="${e.id}">🗑️ Delete</button>` : ''}
      </div></div>`;
  }

  async function main() {
    const { render, esc, footer, back, toast, getMode } = IMMY.ui;
    let entries = [];
    try { entries = await IMMY.tracker.all(); }
    catch (e) { return render(`${back('#/home', 'Home')}<div class="callout danger"><p>The tracker needs browser storage, which is blocked here (for example, in a private window).</p></div>`, 'journey'); }
    const kid = getMode() === 'kid';
    const today = new Date().toISOString().slice(0, 10);
    const last = entries[0];

    render(`
      ${back('#/journey', 'Journey')}
      <h1>My hair & mood tracker 📈</h1>
      <p class="muted">${kid ? 'Check in every week or two. It helps you and your doctor see how things are changing.' : 'Log check-ins every 1–4 weeks. Your doctor can use the summary to track progress and treatment response.'}</p>
      <div class="callout mint"><p>🔒 <b>Private:</b> your check-ins and photos stay on this device. They're never uploaded or shared unless you print or send the summary yourself.</p></div>

      <details class="acc" ${entries.length ? '' : 'open'} id="addBox"><summary>➕ New check-in</summary><div class="acc-body">
        <form id="tf">
          <label for="tDate">Date</label><input id="tDate" type="date" value="${today}" max="${today}">
          <label>${kid ? 'How are you feeling today?' : 'Mood'}</label>
          <div class="mood-pick" role="radiogroup">${MOODS.map((m, i) => `<button type="button" role="radio" aria-checked="${i === 2}" data-m="${i + 1}" title="${MOOD_WORDS[i]}">${m}<span>${MOOD_WORDS[i]}</span></button>`).join('')}</div>
          <label>${kid ? 'Is your hair…' : 'Since last check-in'}</label>
          <div class="chips" id="trend">${Object.entries(TRENDS).map(([k, v]) => `<button type="button" class="chip" data-t="${k}">${v}</button>`).join('')}</div>
          <label for="tBare">${kid ? 'About how much of your head has no hair?' : 'Estimated scalp hair loss'}: <span id="bareVal">${last && typeof last.bare === 'number' ? last.bare : 10}%</span></label>
          <input id="tBare" type="range" min="0" max="100" step="5" value="${last && typeof last.bare === 'number' ? last.bare : 10}" style="width:100%;accent-color:var(--brand)">
          <p class="small muted" style="margin:2px 0 0">0% = full head of hair · 50% = half · 100% = no scalp hair. A guess is fine!</p>
          <label>${kid ? 'Anything else changing?' : 'Other areas'}</label>
          <div class="chips">${AREAS.map(([k, l]) => `<label class="chip"><input type="checkbox" data-a="${k}" ${last && last.areas && last.areas[k] ? 'checked' : ''} style="accent-color:var(--brand)"> ${l}</label>`).join('')}</div>
          <label for="tTx">${kid ? 'Medicine or treatment' : 'Current treatment(s)'}</label>
          <input id="tTx" type="text" maxlength="120" value="${esc(last ? last.treatment || '' : '')}" placeholder="e.g. steroid cream nightly">
          <label for="tNote">${kid ? 'Anything you want to remember?' : 'Notes (side effects, triggers, wins)'}</label>
          <textarea id="tNote" maxlength="600" placeholder="${kid ? 'I wore my new hat to school!' : 'New patch above left ear; mild acne'}"></textarea>
          <label for="tPhoto">Photo (optional)</label>
          <input id="tPhoto" type="file" accept="image/*" capture="environment">
          <p class="small muted" style="margin:4px 0 0">Tip: same spot, same lighting each time makes changes easier to see.</p>
          <button class="btn" style="margin-top:14px;width:100%">Save check-in</button>
        </form></div></details>

      ${entries.length ? `
        <h2>📊 Over time</h2><div class="card">${chart(entries)}</div>
        <div class="row" style="margin-top:14px"><a class="btn" href="#/tracker/summary">🩺 Make a summary for my doctor</a></div>
        <h2>🗓️ Check-ins (${entries.length})</h2>
        <div class="stack" id="tlist">${entries.map((e) => entryRow(e, { photos: true, actions: true })).join('')}</div>
        <button class="btn ghost small" id="tClear" style="margin-top:16px">Delete all check-ins</button>` : ''}
      ${footer}
    `, 'journey');

    let mood = 3, trend = null;
    document.querySelectorAll('.mood-pick button').forEach((b) => b.onclick = () => {
      document.querySelectorAll('.mood-pick button').forEach((x) => x.setAttribute('aria-checked', 'false'));
      b.setAttribute('aria-checked', 'true'); mood = +b.dataset.m;
    });
    document.querySelectorAll('#trend [data-t]').forEach((b) => b.onclick = () => {
      document.querySelectorAll('#trend [data-t]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active'); trend = b.dataset.t;
    });
    const bare = document.getElementById('tBare');
    bare.oninput = () => { document.getElementById('bareVal').textContent = bare.value + '%'; };

    document.getElementById('tf').onsubmit = async (e) => {
      e.preventDefault();
      const date = document.getElementById('tDate').value;
      if (!date) return toast('Pick a date.');
      const file = document.getElementById('tPhoto').files[0];
      let photo = null;
      if (file) { try { photo = await IMMY.tracker.compress(file); } catch (err) { return toast('That photo couldn\'t be read. Try another.'); } }
      const areas = {};
      document.querySelectorAll('[data-a]').forEach((c) => { areas[c.dataset.a] = c.checked; });
      const note = document.getElementById('tNote').value.trim();
      await IMMY.tracker.put({
        id: 't' + Date.now().toString(36), created: Date.now(), date, mood, trend, bare: +bare.value, areas,
        treatment: document.getElementById('tTx').value.trim(), note, photo
      });
      if (note && IMMY.safety.check(note).crisis) IMMY.ui.showCrisis();
      if (mood === 1) toast('Sorry today is hard 💜 Talking to someone you trust can help.');
      else toast(kid ? 'Saved! Great job checking in 🌟' : 'Check-in saved.');
      main();
    };
    document.querySelectorAll('[data-del]').forEach((b) => b.onclick = async () => {
      if (!confirm('Delete this check-in?')) return;
      await IMMY.tracker.remove(b.dataset.del); main();
    });
    const clr = document.getElementById('tClear');
    if (clr) clr.onclick = async () => {
      if (!confirm('Delete ALL check-ins and photos on this device? This can\'t be undone.')) return;
      await IMMY.tracker.clear(); toast('All check-ins deleted.'); main();
    };
  }

  async function summary(query) {
    const { render, esc, back } = IMMY.ui;
    let entries = [];
    try { entries = await IMMY.tracker.all(); } catch (e) { /* handled below */ }
    if (!entries.length) return render(`${back('#/tracker', 'Tracker')}<div class="card">No check-ins yet. <a href="#/tracker">Add your first one</a>.</div>`, 'journey');
    const months = +(query.get('months') || 6);
    const photos = query.get('photos') === '1';
    const cutoff = new Date(); cutoff.setMonth(cutoff.getMonth() - months);
    const inRange = entries.filter((e) => new Date(e.date) >= cutoff);
    const withBare = inRange.filter((e) => typeof e.bare === 'number').slice().sort((a, b) => a.date.localeCompare(b.date));
    const first = withBare[0], latest = withBare[withBare.length - 1];
    const avgMood = inRange.length ? (inRange.reduce((s, e) => s + (e.mood || 3), 0) / inRange.length) : 0;
    const txs = [...new Set(inRange.map((e) => e.treatment).filter(Boolean))];
    const fmt = (d) => new Date(d + 'T12:00').toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    const name = IMMY.community.getProfile();

    render(`
      <div class="no-print">${back('#/tracker', 'Tracker')}
        <div class="card">
          <div class="row">
            <label for="sm" style="margin:0">Time period</label>
            <select id="sm" style="width:auto">${[1, 3, 6, 12, 24].map((m) => `<option value="${m}" ${m === months ? 'selected' : ''}>Last ${m} month${m > 1 ? 's' : ''}</option>`).join('')}</select>
            <label class="check" style="margin:0"><input type="checkbox" id="sp" ${photos ? 'checked' : ''}> Include photos</label>
            <span class="spacer"></span><button class="btn" onclick="window.print()">🖨️ Print / save PDF</button>
          </div>
        </div>
      </div>
      <div class="summary">
        <h1>Alopecia check-in summary</h1>
        <p class="muted">${name ? esc(name.name) + ' · ' : ''}${fmt(cutoff.toISOString().slice(0, 10))} – ${fmt(new Date().toISOString().slice(0, 10))} · ${inRange.length} check-ins · Made with AloCrew</p>
        <div class="grid grid-3">
          <div class="card center"><p class="small muted" style="margin:0">Scalp hair loss</p><h2 style="margin:4px 0">${first ? `${first.bare}% → ${latest.bare}%` : '–'}</h2><p class="small muted" style="margin:0">${first ? fmt(first.date) + ' → ' + fmt(latest.date) : ''}</p></div>
          <div class="card center"><p class="small muted" style="margin:0">Average mood</p><h2 style="margin:4px 0">${MOODS[Math.round(avgMood) - 1] || '–'} ${avgMood ? avgMood.toFixed(1) + '/5' : ''}</h2><p class="small muted" style="margin:0">${MOOD_WORDS[Math.round(avgMood) - 1] || ''}</p></div>
          <div class="card center"><p class="small muted" style="margin:0">Treatments logged</p><p style="margin:6px 0 0;font-weight:700">${txs.length ? txs.map(esc).join('<br>') : 'None'}</p></div>
        </div>
        <h2>Scalp hair loss over time</h2><div class="card">${chart(inRange)}</div>
        <h2>Check-ins</h2>
        <div class="stack">${inRange.map((e) => entryRow(e, { photos, actions: false })).join('') || '<p class="muted">No check-ins in this period.</p>'}</div>
        <h2>Questions for today's visit</h2>
        <div class="card"><div class="lines"></div><div class="lines"></div><div class="lines"></div></div>
        <p class="small muted">Self-reported by the patient/family using the AloCrew app. Hair-loss percentages are estimates, not clinical SALT scores.</p>
      </div>
    `, 'journey');
    const go = () => IMMY.ui.go(`#/tracker/summary?months=${document.getElementById('sm').value}&photos=${document.getElementById('sp').checked ? 1 : 0}`);
    document.getElementById('sm').onchange = go;
    document.getElementById('sp').onchange = go;
  }

  IMMY.routes.tracker = function (parts, query) { return parts[0] === 'summary' ? summary(query) : main(); };
})();
