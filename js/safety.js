/* Community safety engine.
 *
 * Every post (chat message, topic, reply, meetup, nickname) goes through analyze().
 * Each rule has a category and an action:
 *   block – not posted; the writer sees why. Serious attempts are logged for moderators.
 *   hold  – saved but hidden from everyone except the writer until a moderator approves it.
 *   flag  – posted, but added to the moderator queue for a second look.
 * In kid rooms, anything that would be flagged is held instead (pre-moderation).
 *
 * IMPORTANT: in production these same checks must run on the server, together with
 * human moderators and an AI moderation service. Client-side checks can be bypassed.
 */
window.IMMY = window.IMMY || {};

IMMY.safety = (function () {
  const RANK = { allow: 0, flag: 1, hold: 2, block: 3 };

  // Sites families can safely share. Everything else is treated as an outside link.
  const TRUSTED = ['naaf.org', 'childrensalopeciaproject.org', 'aad.org', 'pedsderm.net', 'nih.gov', 'cdc.gov',
    'insurekidsnow.gov', 'healthcare.gov', 'cuidadodesalud.gov', '988lifeline.org', 'healthychildren.org'];

  const TLDS = 'com|net|org|io|co|me|ly|gg|xyz|shop|store|info|biz|app|site|online|link|club|live|tv|us|ru|cn|tk|top|click';

  /* Lowercase, undo common tricks (l33t speak, s.p.a.c.i.n.g, looooong letters). */
  function normalize(t) {
    let s = String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    s = s.replace(/[0134578@$!|]/g, (c) => ({ 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', 8: 'b', '@': 'a', $: 's', '!': 'i', '|': 'i' }[c]));
    s = s.replace(/\b(?:[a-z][\s._*-]){2,}[a-z]\b/g, (m) => m.replace(/[\s._*-]/g, ''));
    s = s.replace(/([a-z])\1{2,}/g, '$1$1');
    return s;
  }

  // Always blocked (slurs, threats, appearance insults).
  const SEVERE = ['kill yourself', 'kys', 'nobody likes you', 'hate you', 'shut up', 'baldy', 'cue ?ball', 'egghead', 'chemo kid', 'retard',
    'te odio', 'callate', 'matate', 'pelon', 'bola de billar'];
  // Note: text is normalized (lowercase, accents removed, l33t undone) before matching.
  // Blocked when aimed at someone ("you're ugly"), flagged otherwise ("I feel ugly today").
  const UNKIND = ['stupid', 'stoopid', 'stupd', 'ugly', 'ugy', 'idoit', 'loser', 'freak', 'idiot', 'dumb', 'weirdo', 'disgusting', 'gross', 'fatty', 'moron', 'creepy',
    'estupido', 'estupida', 'feo', 'fea', 'idiota', 'tonto', 'tonta', 'raro', 'rara', 'asqueroso', 'asquerosa'];

  const RULES = [
    // ---- Personal information (block) ----
    { id: 'phone', cat: 'personal', act: 'block', test: (t) => /(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/.test(t), what: 'phone number' },
    { id: 'email', cat: 'personal', act: 'block', test: (t) => /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(t), what: 'email address' },
    { id: 'address', cat: 'personal', act: 'block', test: (t) => /\b\d{1,5}\s+([A-Za-z]+\s){1,3}(st|street|ave|avenue|rd|road|blvd|lane|ln|dr|drive|ct|court|way|calle|avenida)\b/i.test(t), what: 'street address' },
    { id: 'offapp', cat: 'personal', act: 'block', test: (t, n) => /\b(snap(chat)?|insta(gram)?|tiktok|discord|whats ?app|telegram|kik|wechat|facebook|fb|signal app|roblox username|xbox gamertag|psn)\b/.test(n), what: 'off-app contact' },
    { id: 'handle', cat: 'personal', act: 'block', test: (t) => /(^|\s)@[a-z0-9_.]{3,}/i.test(t), what: 'social media handle' },

    // ---- Links (block, except trusted sites) ----
    { id: 'link', cat: 'link', act: 'block', what: 'outside link', test: (t) => {
      const urls = t.match(new RegExp(`(https?:\\/\\/\\S+|www\\.\\S+|\\b[a-z0-9-]+\\.(${TLDS})\\b(\\/\\S*)?)`, 'gi')) || [];
      return urls.some((u) => !TRUSTED.some((d) => u.toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0].endsWith(d)));
    }},
    { id: 'link-hidden', cat: 'link', act: 'block', what: 'hidden link', test: (t, n) =>
      new RegExp(`\\b[a-z0-9-]+\\s*[([]?\\s*(dot|punto)\\s*[)\\]]?\\s*(${TLDS})\\b`).test(n)
      || /\[\.\]|\(\.\)|\bhxxps?\b/.test(n)
      || /\b(bit\.ly|tinyurl|goo\.gl|is\.gd|cutt\.ly|linktr\.ee)\b/.test(t.toLowerCase()) },
    { id: 'link-kids', cat: 'link', act: 'block', what: 'link in a kids room', test: (t, n, ctx) => ctx.kidRoom && /(https?:\/\/|www\.)/i.test(t) },

    // ---- Grooming / predatory behavior (block + alert moderators) ----
    { id: 'grooming', cat: 'grooming', act: 'block', alert: true, what: 'unsafe question', test: (t, n) =>
      /\b(what|which) school\b|\bwhere do you live\b|\bwhere u live\b|\bhome alone\b|\bare you alone\b|\bparents (home|around|awake)\b|\bsend (me )?(a )?(pic|photo|picture|selfie)s?\b|\bdm me\b|\bprivate (chat|message)\b|\b(our|a) (little )?secret\b|\bdon'?t tell (your|ur) (mom|dad|parents)\b|\bhow old (are|r) (you|u)\b|\bmeet (up )?(alone|just us|just the two)\b|\bcome over\b|\bi'?ll pick you up\b|\bdonde vives\b|\bque escuela\b|\bmanda(me)? (una )?foto\b|\bno le digas a tus papas\b|\bnuestro secreto\b|\bcuantos anos tienes\b/.test(n) },

    // ---- Abuse: insults aimed at someone or slurs are blocked; mild words alone are flagged ----
    { id: 'abuse', cat: 'abuse', act: 'block', what: 'unkind words', test: (t, n) =>
      SEVERE.some((w) => new RegExp(`\\b${w}\\b`).test(n))
      || UNKIND.some((w) => new RegExp(`\\b(you|u|ur|you'?re|youre|your|eres|tu|te ves)\\b[^.!?]{0,20}\\b${w}\\b`).test(n)) },
    { id: 'abuse-mild', cat: 'abuse', act: 'flag', what: 'possibly unkind words', test: (t, n) => UNKIND.some((w) => new RegExp(`\\b${w}\\b`).test(n)) },

    // ---- Deceptive / scams (hold for review) ----
    { id: 'miracle', cat: 'deceptive', act: 'hold', what: 'miracle cure claim', test: (t, n) =>
      /\b(cure[sd]? (your |my |for )?alopecia|alopecia cure|miracle|guarantee[sd]?|100 ?% (regrowth|results|works)|regrow (it )?(fast|in days|overnight)|doctors (hate|don'?t want)|secret (remedy|oil|formula)|instant(ly)? regrow|cura (la |para la )?alopecia|milagro|garantizad[oa])\b/.test(n) },
    { id: 'money', cat: 'deceptive', act: 'hold', what: 'money request', test: (t, n) =>
      /\b(cash ?app|venmo|zelle|paypal|gift ?cards?|bitcoin|crypto|wire (me|money)|send (me )?money|donate to me|gofundme|bank (account|details)|tarjeta de regalo|enviame dinero)\b/.test(n) },
    { id: 'fake-authority', cat: 'deceptive', act: 'hold', what: 'unverified expert claim', test: (t, n, ctx) =>
      ctx.user && ctx.user.group !== 'mod' && /\b(i'?m|i am|as) (a |an )?(doctor|dermatologist|physician|nurse|moderator|admin|alocrew (staff|team))\b|\bsoy (doctor|doctora|medico|medica|dermatologo|moderador)\b/.test(n) },

    // ---- Spam (hold / flag) ----
    { id: 'promo', cat: 'spam', act: 'hold', what: 'advertising', test: (t, n) =>
      /\b(buy now|discount|promo ?code|coupon|use my code|limited offer|free trial|click here|check out my (page|shop|store|channel)|follow (me|my)|subscribe|for sale|dm for price|order now|affiliate|earn \$?\d+|make money|giveaway|compra ya|descuento|codigo promocional|sigueme)\b/.test(n) },
    { id: 'shouting', cat: 'spam', act: 'flag', what: 'all caps', test: (t) => { const L = t.replace(/[^A-Za-z]/g, ''); return L.length >= 15 && L.replace(/[^A-Z]/g, '').length / L.length > 0.75; } },
    { id: 'flood', cat: 'spam', act: 'flag', what: 'repeated characters or emoji', test: (t) =>
      /(.)\1{9,}/u.test(t) || (t.match(/\p{Extended_Pictographic}/gu) || []).length > 15 },
    { id: 'repeat-words', cat: 'spam', act: 'flag', what: 'repeated words', test: (t, n) => {
      const w = n.split(/\s+/).filter((x) => x.length > 2);
      if (w.length < 8) return false;
      return new Set(w).size / w.length < 0.35;
    }}
  ];

  const CRISIS = /\b(kill myself|want to die|wanna die|end my life|suicid|hurt myself|self[- ]?harm|cut myself|no reason to live|better off without me|don'?t want to (be here|live)|quiero morir|matarme|hacerme dano|no quiero vivir|suicidarme)\b/;

  const MESSAGES = {
    personal: (w) => `To keep everyone safe, AloCrew doesn't allow sharing a ${w}. Never share your real name, school, address, phone, or social media here.`,
    link: () => 'Links to outside websites aren\'t allowed, to protect everyone from scams. You can share links to trusted sites like naaf.org.',
    grooming: () => 'That message wasn\'t sent. For safety, AloCrew doesn\'t allow questions about where someone lives, their school, age, photos, or meeting privately. A moderator has been notified.',
    abuse: () => 'AloCrew is a kindness zone. Try saying that in a way that lifts people up. 💜',
    hold: () => 'Thanks! A moderator will check your post before others can see it.',
    duplicate: () => 'You already posted that. Try saying something new!',
    rate: () => 'Whoa, slow down! Wait a minute before posting again.',
    muted: () => 'You\'ve been paused from posting for a little while because of too many blocked messages. Take a breather and come back soon. 💜',
    long: () => 'That message is a bit long. Try keeping it under 1,000 characters.'
  };

  /* ctx: { user, kidRoom, recent: [{text, at}] (this user's recent posts) } */
  function analyze(text, ctx) {
    ctx = ctx || {};
    const t = String(text || '').trim();
    if (!t) return { ok: false, action: 'block', flags: [], reason: 'empty' };
    const n = normalize(t);
    const crisis = CRISIS.test(n);
    if (t.length > 1000) return { ok: false, action: 'block', flags: [{ cat: 'spam', id: 'long', what: 'too long' }], message: MESSAGES.long(), crisis };

    const flags = [];
    // Behaviour-based spam checks
    const recent = ctx.recent || [];
    const now = Date.now();
    if (recent.some((r) => normalize(r.text) === n && now - r.at < 10 * 60e3)) flags.push({ id: 'duplicate', cat: 'spam', act: 'block', what: 'duplicate post' });
    if (recent.filter((r) => now - r.at < 60e3).length >= 5) flags.push({ id: 'rate', cat: 'spam', act: 'block', what: 'posting too fast' });

    RULES.forEach((r) => { try { if (r.test(t, n, ctx)) flags.push({ id: r.id, cat: r.cat, act: r.act, what: r.what, alert: !!r.alert }); } catch (e) { /* ignore rule errors */ } });

    let action = 'allow';
    flags.forEach((f) => { if (RANK[f.act] > RANK[action]) action = f.act; });
    if (ctx.kidRoom && action === 'flag') action = 'hold';

    let message = null;
    if (action === 'block') {
      const f = flags.find((x) => x.act === 'block');
      message = f.id === 'duplicate' ? MESSAGES.duplicate() : f.id === 'rate' ? MESSAGES.rate()
        : f.cat === 'personal' ? MESSAGES.personal(f.what) : MESSAGES[f.cat] ? MESSAGES[f.cat](f.what) : MESSAGES.abuse();
    } else if (action === 'hold') message = MESSAGES.hold();

    return { ok: action !== 'block', action, flags, message, crisis, alert: flags.some((f) => f.alert) };
  }

  /* Nicknames: no real-looking names, no pretending to be staff or doctors. */
  function checkNickname(name) {
    const n = normalize(name).replace(/[\s_]/g, '');
    if (/(^mod(?!ern|el|e)|mod$|moderat|admin|alocrew|aiocrew|alowcrew|staff|official|oficial|support|doctor|doctora|^dr|nurse)/.test(n)) return 'That nickname sounds like staff, a doctor, or a moderator. Please pick a different one.';
    if ([...SEVERE, ...UNKIND].some((w) => n.includes(w.replace(/\s|\?/g, '')))) return 'Please pick a kinder nickname.';
    if (RULES.find((r) => r.cat === 'personal' && r.test(name, normalize(name), {}))) return 'Nicknames can\'t include contact info or social media.';
    return null;
  }

  /* Backwards-compatible simple check. */
  function check(text, ctx) {
    const r = analyze(text, ctx);
    return { ...r, ok: r.action !== 'block' };
  }

  function escape(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  const CATEGORY_LABELS = { personal: 'Personal info', link: 'Link', grooming: 'Unsafe contact', abuse: 'Abuse', deceptive: 'Deceptive', spam: 'Spam', report: 'User report' };

  return { analyze, check, checkNickname, normalize, escape, TRUSTED, CATEGORY_LABELS, MESSAGES };
})();
