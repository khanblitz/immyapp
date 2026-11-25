/* "Read my Story" – Emaad's story, with an editor so Emaad can update it himself.
 *
 * Where the story comes from (first match wins):
 *   1. Changes saved on this device in the editor (localStorage) – what Emaad sees while editing.
 *   2. The published file data/story.json – what everyone sees.
 *   3. The built-in story in js/data/content.js (English) / js/i18n/es-data.js (Spanish).
 *
 * Publishing (until the online server exists): the editor's "Publish" button downloads story.json.
 * Put it in the app's data/ folder and re-deploy. With a server, Publish would save it directly.
 * Updates (short dated posts) are shared by both languages; chapters are per language.
 */
window.IMMY = window.IMMY || {};
IMMY.routes = IMMY.routes || {};

(function () {
  const KEY = (k) => 'immy.story.' + k;
  let published = null;

  const read = (k) => { try { return JSON.parse(localStorage.getItem(KEY(k))); } catch (e) { return null; } };
  const write = (k, v) => { try { if (v === null) localStorage.removeItem(KEY(k)); else localStorage.setItem(KEY(k), JSON.stringify(v)); } catch (e) { /* ignore */ } };
  const clone = (o) => JSON.parse(JSON.stringify(o));

  // Load the published story file, if there is one.
  if (location.protocol.startsWith('http')) {
    fetch('data/story.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).then((j) => {
      if (j && typeof j === 'object') { published = j; if (/^#\/story/.test(location.hash)) window.dispatchEvent(new HashChangeEvent('hashchange')); }
    }).catch(() => {});
  }

  IMMY.getStory = function () {
    const lang = IMMY.lang || 'en';
    const base = clone(IMMY.story);
    const pub = published && published[lang];
    const local = read(lang);
    const story = { ...base, ...(pub || {}), ...(local || {}) };
    story.updates = read('updates') || (published && published.updates) || base.updates || [];
    story.hasLocalChanges = !!(local || read('updates'));
    return story;
  };

  function unlocked() { try { return sessionStorage.getItem('immy.storyUnlocked') === '1'; } catch (e) { return false; } }

  function gate() {
    const { render, back, toast } = IMMY.ui;
    render(`
      ${back('#/story', 'Read my Story')}
      <div class="card center" style="max-width:420px;margin:20px auto;padding:28px">
        <span class="emoji">✏️</span><h1 style="font-size:1.6rem">Update my story</h1>
        <p class="muted">This page is for the story's author and family.</p>
        <form id="pinForm"><input id="pin" type="password" inputmode="numeric" maxlength="12" placeholder="Editor PIN" autocomplete="off" style="text-align:center">
        <button class="btn" style="margin-top:12px;width:100%">Unlock</button></form>
      </div>`, 'home');
    document.getElementById('pinForm').onsubmit = (e) => {
      e.preventDefault();
      if (IMMY.config.storyEditPin && document.getElementById('pin').value === IMMY.config.storyEditPin) {
        try { sessionStorage.setItem('immy.storyUnlocked', '1'); } catch (err) { /* ignore */ }
        editor();
      } else toast('That PIN isn\'t right.');
    };
  }

  const MOODS = ['😄', '🙂', '😐', '😕', '😢', '💪', '🎉', '💜'];

  function editor() {
    const { render, esc, back, toast } = IMMY.ui;
    if (!unlocked()) return gate();
    const lang = IMMY.lang || 'en';
    const s = IMMY.getStory();
    let chapters = clone(s.chapters);
    let updates = clone(s.updates || []);
    let mood = '🙂';

    function chapterCard(c, i) {
      return `<div class="card chapter-edit" data-i="${i}">
        <div class="row"><b>Chapter ${i + 1}</b><span class="spacer"></span>
          <button type="button" class="iconbtn" data-up="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Move up">⬆️</button>
          <button type="button" class="iconbtn" data-down="${i}" ${i === chapters.length - 1 ? 'disabled' : ''} aria-label="Move down">⬇️</button>
          <button type="button" class="iconbtn" data-del="${i}">🗑️ Delete</button></div>
        <div class="grid" style="grid-template-columns:80px 1fr;gap:0 12px">
          <div><label>Emoji</label><input type="text" data-f="icon" value="${esc(c.icon)}" maxlength="4" class="ugc"></div>
          <div><label>Small label</label><input type="text" data-f="age" value="${esc(c.age)}" maxlength="60" class="ugc" placeholder="e.g. Age 9"></div>
        </div>
        <label>Title</label><input type="text" data-f="title" value="${esc(c.title)}" maxlength="80" class="ugc">
        <label>What happened</label><textarea data-f="text" rows="5" class="ugc">${esc(c.text)}</textarea>
        <label>How I felt</label><textarea data-f="feeling" rows="2" class="ugc">${esc(c.feeling)}</textarea>
      </div>`;
    }

    function draw() {
      render(`
        ${back('#/story', 'Read my Story')}
        <div class="row"><h1 style="margin:0">✏️ Update my story</h1><span class="spacer"></span>
          <a class="btn soft small" href="#/story">👀 Preview</a></div>
        <p class="muted">You're editing the <b>${lang === 'es' ? 'Spanish' : 'English'}</b> version. ${lang === 'es' ? '' : 'Switch the language at the top to edit the Spanish one.'}</p>
        <div class="callout"><p>💾 Changes save on <b>this device</b> right away. To share them with everyone, tap <b>Publish</b> at the bottom.</p></div>

        <h2>📣 Post an update</h2>
        <div class="card">
          <p class="small muted" style="margin-top:0">A short note about how things are going. It shows at the top of your story, in both languages.</p>
          <div class="chips" id="moods">${MOODS.map((m) => `<button type="button" class="chip ${m === mood ? 'active' : ''}" data-m="${m}">${m}</button>`).join('')}</div>
          <textarea id="upText" rows="3" maxlength="600" class="ugc" placeholder="e.g. Hair started coming back on the left side! Also I made the soccer team ⚽"></textarea>
          <button type="button" class="btn" id="addUp" style="margin-top:10px">Post update</button>
          <div class="stack" style="margin-top:14px">${updates.map((u, i) => `<div class="card update-item" style="box-shadow:none">
            <div class="row"><span style="font-size:1.4rem">${esc(u.mood || '')}</span><b>${esc(new Date(u.date + 'T12:00').toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }))}</b><span class="spacer"></span>
            <button type="button" class="iconbtn" data-updel="${i}">🗑️ Delete</button></div>
            <p class="ugc" style="margin:6px 0 0;white-space:pre-wrap">${esc(u.text)}</p></div>`).join('')}</div>
        </div>

        <h2>📖 My story</h2>
        <form id="storyForm">
          <div class="card">
            <label style="margin-top:0">Tagline</label><input id="sTagline" type="text" maxlength="80" value="${esc(s.tagline)}" class="ugc">
            <label>Introduction</label><textarea id="sIntro" rows="4" class="ugc">${esc(s.intro)}</textarea>
          </div>
          <h3 style="margin-top:18px">Chapters</h3>
          <div class="stack" id="chapters">${chapters.map(chapterCard).join('')}</div>
          <button type="button" class="btn soft" id="addCh" style="margin-top:12px">➕ Add a chapter</button>
          <div class="card" style="margin-top:18px">
            <label style="margin-top:0">What I want you to know (one per line)</label>
            <textarea id="sLessons" rows="5" class="ugc">${esc((s.lessons || []).join('\n'))}</textarea>
            <label>My message to other kids</label>
            <textarea id="sMessage" rows="3" class="ugc">${esc(s.message)}</textarea>
          </div>
          <div class="row" style="margin-top:16px">
            <button class="btn">💾 Save changes</button>
            <button type="button" class="btn ghost" id="discard">↩️ Undo all my changes</button>
          </div>
        </form>

        <h2>🌍 Publish</h2>
        <div class="card tint-mint">
          <p style="margin-top:0">Publishing makes your story and updates visible to <b>everyone</b>. A parent should read it first.</p>
          <ul class="checks small">
            <li>Tap <b>Download story file</b>. It saves a file called <code>story.json</code>.</li>
            <li>Put that file in the app's <code>data</code> folder (replace the old one) and publish the app again.</li>
            <li>When the app has its online server, this button will publish instantly instead.</li>
          </ul>
          <div class="row"><button type="button" class="btn" id="publish">⬇️ Download story file</button>
          <label class="btn soft" style="margin:0;cursor:pointer">📂 Open a story file<input type="file" id="importFile" accept=".json,application/json" hidden></label></div>
        </div>
      `, 'home');
      wire();
    }

    function collectChapters() {
      document.querySelectorAll('.chapter-edit').forEach((card) => {
        const i = +card.dataset.i;
        card.querySelectorAll('[data-f]').forEach((el) => { chapters[i][el.dataset.f] = el.value; });
      });
    }

    function personalInfoWarning(text) {
      const r = IMMY.safety.analyze(text, {});
      const p = r.flags.filter((f) => ['personal', 'link', 'abuse'].includes(f.cat));
      return p.length ? [...new Set(p.map((f) => f.what))].join(', ') : null;
    }

    function wire() {
      document.querySelectorAll('#moods [data-m]').forEach((b) => b.onclick = () => {
        mood = b.dataset.m;
        document.querySelectorAll('#moods [data-m]').forEach((x) => x.classList.toggle('active', x === b));
      });
      document.getElementById('addUp').onclick = () => {
        const text = document.getElementById('upText').value.trim();
        if (!text) return toast('Write something first!');
        const warn = personalInfoWarning(text);
        if (warn && !confirm(`Heads up: this looks like it includes a ${warn}. Everyone will be able to see it. Post anyway?`)) return;
        collectChapters();
        updates.unshift({ date: new Date().toISOString().slice(0, 10), mood, text });
        write('updates', updates);
        toast('Update posted on this device! Publish to share it. 📣');
        draw();
      };
      document.querySelectorAll('[data-updel]').forEach((b) => b.onclick = () => {
        if (!confirm('Delete this update?')) return;
        collectChapters();
        updates.splice(+b.dataset.updel, 1); write('updates', updates); draw();
      });
      document.querySelectorAll('[data-up]').forEach((b) => b.onclick = () => { collectChapters(); const i = +b.dataset.up; [chapters[i - 1], chapters[i]] = [chapters[i], chapters[i - 1]]; draw(); });
      document.querySelectorAll('[data-down]').forEach((b) => b.onclick = () => { collectChapters(); const i = +b.dataset.down; [chapters[i + 1], chapters[i]] = [chapters[i], chapters[i + 1]]; draw(); });
      document.querySelectorAll('[data-del]').forEach((b) => b.onclick = () => {
        if (!confirm('Delete this chapter?')) return;
        collectChapters(); chapters.splice(+b.dataset.del, 1); draw();
      });
      document.getElementById('addCh').onclick = () => {
        collectChapters();
        chapters.push({ icon: '✨', age: '', title: '', text: '', feeling: '' });
        draw();
        const cards = document.querySelectorAll('.chapter-edit');
        cards[cards.length - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
      document.getElementById('storyForm').onsubmit = (e) => {
        e.preventDefault();
        collectChapters();
        const data = {
          tagline: document.getElementById('sTagline').value.trim(),
          intro: document.getElementById('sIntro').value.trim(),
          chapters: chapters.filter((c) => c.title.trim() || c.text.trim()),
          lessons: document.getElementById('sLessons').value.split('\n').map((x) => x.trim()).filter(Boolean),
          message: document.getElementById('sMessage').value.trim()
        };
        const all = [data.tagline, data.intro, data.message, ...data.lessons, ...data.chapters.flatMap((c) => [c.title, c.text, c.feeling])].join('\n');
        const warn = personalInfoWarning(all);
        if (warn && !confirm(`Heads up: your story looks like it includes a ${warn}. Everyone will be able to see it. Save anyway?`)) return;
        write(lang, data);
        chapters = clone(data.chapters);
        toast('Saved on this device! 💾 Publish to share with everyone.');
      };
      document.getElementById('discard').onclick = () => {
        if (!confirm('Undo all changes saved on this device and go back to the published story?')) return;
        write(lang, null); write('updates', null);
        toast('Changes undone.'); editor();
      };
      document.getElementById('publish').onclick = () => {
        const out = { updatedAt: new Date().toISOString(), updates: read('updates') || (published && published.updates) || [] };
        ['en', 'es'].forEach((l) => { const v = read(l) || (published && published[l]); if (v) out[l] = v; });
        const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = 'story.json';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
        toast('story.json downloaded. Put it in the data folder to publish.');
      };
      document.getElementById('importFile').onchange = (e) => {
        const f = e.target.files[0]; if (!f) return;
        f.text().then((txt) => {
          const j = JSON.parse(txt);
          if (j.updates) write('updates', j.updates);
          ['en', 'es'].forEach((l) => { if (j[l]) write(l, j[l]); });
          toast('Story file opened.'); editor();
        }).catch(() => toast('That file couldn\'t be opened.'));
      };
    }

    draw();
  }

  IMMY.routes.storyEdit = editor;
})();
