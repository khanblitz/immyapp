/* Letter templates. Routes: #/letters, #/letters/:id
 * Everything typed here stays on this device. Nothing is uploaded.
 */
window.IMMY = window.IMMY || {};
IMMY.routes = IMMY.routes || {};

(function () {
  const KEY = 'immy.letterInfo.v1';

  function list() {
    const { render, esc, footer, back } = IMMY.ui;
    render(`
      ${back('#/money', 'Money help')}
      <h1>Letter templates ✉️</h1>
      <p class="muted">Fill in a few blanks and get a ready-to-send letter. Everything you type stays on this device.</p>
      <div class="grid grid-2">
        ${IMMY.letters.map((l) => `<a class="card" href="#/letters/${l.id}"><span class="emoji">${l.icon}</span><h3>${esc(l.title)}</h3><span class="pill brand">${esc(l.for)}</span><p class="muted small" style="margin-top:8px">${esc(l.why)}</p></a>`).join('')}
      </div>
      <div class="callout warn"><p>These templates are a starting point, not legal or medical advice. Have your doctor review medical letters, and read your insurer's appeal instructions.</p></div>
      ${footer}
    `, 'help');
  }

  /* out = language of the letter itself ('en' or 'es'), independent of the app language. */
  function fill(text, vals, out) {
    const loc = out === 'es' ? 'es-US' : 'en-US';
    const fields = out === 'es' ? IMMY.letterFields : (IMMY.letterFieldsEn || IMMY.letterFields);
    const dfmt = { year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString(loc, dfmt);
    return text.replace(/\{\{(\w+)\}\}/g, (_, k) => {
      if (k === 'today') return today;
      let v = (vals[k] || '').trim();
      if (v && fields[k] && fields[k].type === 'date') v = new Date(v + 'T12:00').toLocaleDateString(loc, dfmt);
      if (v && k === 'diagnosis' && out === 'es' && IMMY.letterFields.diagnosisLabels) {
        const i = IMMY.letterFields.diagnosis.options.indexOf(v);
        if (i >= 0) v = IMMY.letterFields.diagnosisLabels[i];
      }
      return v || `[${fields[k] ? fields[k].label : k}]`;
    });
  }

  function letter(id) {
    const { render, esc, footer, back, store, toast } = IMMY.ui;
    const l = IMMY.letters.find((x) => x.id === id);
    if (!l) return list();
    const saved = store.get(KEY, {});
    let outLang = l.bodyEs ? store.get('immy.letterLang', 'en') : 'en';
    const vals = { ...saved };
    if (!vals.diagnosis) vals.diagnosis = IMMY.letterFields.diagnosis.options[0];

    render(`
      <div class="no-print">
        ${back('#/letters', 'Letter templates')}
        <h1>${l.icon} ${esc(l.title)}</h1>
        <p class="muted">${esc(l.why)}</p>
      </div>
      <div class="letter-layout">
        <form id="lf" class="card no-print">
          <h3 style="margin-top:0">Fill in the blanks</h3>
          ${l.fields.map((k) => {
            const f = IMMY.letterFields[k];
            const v = esc(vals[k] || '');
            if (f.type === 'select') {
              const labels = (k === 'diagnosis' && IMMY.letterFields.diagnosisLabels) || f.options;
              return `<label for="f_${k}">${esc(f.label)}</label><select id="f_${k}" data-k="${k}" class="notr">${f.options.map((o, i) => `<option value="${esc(o)}" ${o === vals[k] ? 'selected' : ''}>${esc(labels[i])}</option>`).join('')}</select>`;
            }
            return `<label for="f_${k}">${esc(f.label)}</label><input id="f_${k}" data-k="${k}" type="${f.type === 'date' ? 'date' : 'text'}" value="${v}" autocomplete="off">`;
          }).join('')}
          <label class="check" style="margin-top:14px"><input type="checkbox" id="remember" ${Object.keys(saved).length ? 'checked' : ''}> <span>Remember names and school on this device</span></label>
        </form>
        <div>
          ${l.bodyEs ? `<div class="card tint-sun no-print" style="margin-bottom:10px;box-shadow:none">
            <p class="small" style="margin:0 0 8px"><b>Letter language:</b> Most insurance companies and U.S. schools need letters in English. Choose Spanish if the person receiving it reads Spanish.</p>
            <div class="chips" style="margin:0"><button type="button" class="chip notr ${outLang === 'en' ? 'active' : ''}" data-out="en">English</button><button type="button" class="chip notr ${outLang === 'es' ? 'active' : ''}" data-out="es">Español</button></div>
          </div>` : ''}
          <div class="row no-print" style="margin-bottom:10px">
            <button class="btn small" id="copy">📋 Copy</button>
            <button class="btn soft small" onclick="window.print()">🖨️ Print / PDF</button>
            <button class="btn ghost small" id="mail">✉️ Email</button>
          </div>
          <pre class="letter" id="preview"></pre>
        </div>
      </div>
      <div class="no-print">${footer}</div>
    `, 'help');

    const preview = document.getElementById('preview');
    const draw = () => {
      preview.textContent = fill(outLang === 'es' && l.bodyEs ? l.bodyEs : (l.bodyEn || l.body), vals, outLang);
      preview.lang = outLang;
    };
    document.querySelectorAll('[data-out]').forEach((b) => b.onclick = () => {
      outLang = b.dataset.out; store.set('immy.letterLang', outLang);
      document.querySelectorAll('[data-out]').forEach((x) => x.classList.toggle('active', x === b));
      draw();
    });
    const persist = () => {
      if (!document.getElementById('remember').checked) { store.set(KEY, {}); return; }
      const keep = {};
      Object.keys(IMMY.letterFields).forEach((k) => { if (IMMY.letterFields[k].shared && vals[k]) keep[k] = vals[k]; });
      store.set(KEY, keep);
    };
    document.querySelectorAll('#lf [data-k]').forEach((el) => {
      el.addEventListener('input', () => { vals[el.dataset.k] = el.value; draw(); persist(); });
      el.addEventListener('change', () => { vals[el.dataset.k] = el.value; draw(); persist(); });
    });
    document.getElementById('remember').onchange = persist;
    document.getElementById('copy').onclick = async () => {
      try { await navigator.clipboard.writeText(preview.textContent); toast('Letter copied!'); }
      catch (e) { toast('Couldn\'t copy. Try Print instead.'); }
    };
    document.getElementById('mail').onclick = () => {
      location.href = `mailto:?subject=${encodeURIComponent(l.title.replace(/[^\w\s-]/g, '') + ' – ' + (vals.child || ''))}&body=${encodeURIComponent(preview.textContent)}`;
    };
    draw();
  }

  IMMY.routes.letters = function (parts) { return parts[0] ? letter(parts[0]) : list(); };
})();
