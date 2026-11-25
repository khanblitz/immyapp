/* Language support (English / Español).
 *
 * How it works:
 *  1. CONTENT (story, learn, treatments, etc.) is swapped at load time with the
 *     Spanish data in js/i18n/es-data.js.
 *  2. INTERFACE TEXT (buttons, headings, labels, toasts) is translated in the page
 *     using the dictionary in js/i18n/es-ui.js. A MutationObserver translates anything
 *     the app renders, so view code can stay in English.
 *  3. User-written text (chat, posts, letters) is marked with class "ugc" and never translated.
 *
 * Developers: in Spanish mode, run IMMY.i18n.missing() in the console to list any
 * interface text that still has no translation.
 */
window.IMMY = window.IMMY || {};

(function () {
  const KEY = 'immy.lang';
  let lang = 'en';
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved === 'en' || saved === 'es') lang = saved;
    else if ((navigator.language || '').toLowerCase().startsWith('es')) lang = 'es';
  } catch (e) { /* ignore */ }

  IMMY.lang = lang;
  document.documentElement.lang = lang;
  const missing = new Set();

  IMMY.i18n = {
    lang,
    setLang(l) {
      try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) { /* ignore */ }
      location.reload();
    },
    missing() { return [...missing].sort(); }
  };

  if (lang !== 'es' || !IMMY.es) return;
  const ES = IMMY.es;

  // ---------- 1. swap content ----------
  ['story', 'learn', 'quiz', 'treatments', 'phases', 'life', 'money', 'schools', 'wigLaws', 'stateResources'].forEach((k) => {
    if (ES[k]) IMMY[k] = ES[k];
  });
  if (ES.doctors) Object.assign(IMMY.doctors, ES.doctors);

  // Letters: interface in Spanish, but the letter itself can be sent in English or Spanish.
  IMMY.letterFieldsEn = JSON.parse(JSON.stringify(IMMY.letterFields));
  Object.entries(ES.letterFields || {}).forEach(([k, label]) => { if (IMMY.letterFields[k]) IMMY.letterFields[k].label = label; });
  if (ES.diagnosisOptions) IMMY.letterFields.diagnosisLabels = ES.diagnosisOptions;
  IMMY.letters.forEach((l) => {
    const es = (ES.letters || []).find((x) => x.id === l.id);
    l.bodyEn = l.body;
    if (es) { l.title = es.title; l.for = es.for; l.why = es.why; l.bodyEs = es.body; }
  });

  // Community labels
  if (IMMY.community) {
    Object.entries(ES.ageGroups || {}).forEach(([k, v]) => Object.assign(IMMY.community.AGE_GROUPS[k], v));
    IMMY.community.ROOMS.forEach((r) => { const t = (ES.rooms || {})[r.id]; if (t) Object.assign(r, t); });
  }

  // Dates & times default to Spanish formatting
  const dOpts = Date.prototype.toLocaleDateString, tOpts = Date.prototype.toLocaleTimeString;
  Date.prototype.toLocaleDateString = function (loc, o) { return dOpts.call(this, loc || 'es-US', o); };
  Date.prototype.toLocaleTimeString = function (loc, o) { return tOpts.call(this, loc || 'es-US', o); };

  // ---------- 2. translate interface text ----------
  const UI = IMMY.esUI || { exact: {}, patterns: [] };

  function tr(s) {
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s);
    const core = m[2];
    if (!core || !/[A-Za-z]/.test(core)) return s;
    let out = UI.exact[core];
    if (out === undefined) {
      for (const [re, rep] of UI.patterns) {
        if (re.test(core)) { out = core.replace(re, rep); break; }
      }
    }
    if (out === undefined) { missing.add(core); return s; }
    return m[1] + out + m[3];
  }
  IMMY.i18n.t = tr;

  const SKIP = 'script, style, pre.letter, .ugc, .notr, code, input, textarea, select option[data-raw]';
  const ATTRS = ['placeholder', 'aria-label', 'title'];

  function translate(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      const p = root.parentElement;
      if (p && !p.closest(SKIP)) { const v = tr(root.data); if (v !== root.data) root.data = v; }
      return;
    }
    if (root.nodeType !== 1 || root.closest(SKIP)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement && n.parentElement.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => { const v = tr(n.data); if (v !== n.data) n.data = v; });
    const els = [root, ...root.querySelectorAll('[placeholder],[aria-label],[title]')];
    els.forEach((el) => {
      if (el.closest && el.closest('.ugc, .notr')) return;
      ATTRS.forEach((a) => { if (el.hasAttribute && el.hasAttribute(a)) { const v = el.getAttribute(a); const t = tr(v); if (t !== v) el.setAttribute(a, t); } });
    });
  }
  IMMY.i18n.translate = translate;

  const nativeConfirm = window.confirm.bind(window);
  window.confirm = (msg) => nativeConfirm(tr(String(msg)));

  function start() {
    translate(document.body);
    document.title = tr(document.title);
    new MutationObserver((muts) => {
      muts.forEach((m) => m.addedNodes.forEach(translate));
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
