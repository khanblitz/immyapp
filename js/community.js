/* Community data layer.
 * DEMO MODE: stores everything in this browser (localStorage) and syncs between tabs,
 * so the app can be tried without a server. Swap these functions for a real backend
 * (see docs/backend-schema.sql) without changing the UI.
 *
 * Audience rules (enforced here AND must be enforced server-side):
 *  - kid   (8–12): kid rooms only. Requires verified parental consent (COPPA).
 *  - teen  (13–17): teen rooms only.
 *  - parent / adult: grown-up rooms, state rooms, can create meetups.
 *  - No private messages. Kids/teens never share rooms with unrelated adults (moderators excepted).
 *
 * Moderation (see js/safety.js):
 *  - Every post is analyzed. Results: blocked, held for review (status 'pending'), or flagged.
 *  - Blocked attempts that matter (unsafe contact, abuse, links, scams) are logged for moderators.
 *  - 3 blocked posts in 24 hours pauses the user from posting for 15 minutes.
 *  - Posts reported by 3 different people are hidden automatically until reviewed.
 *  - New meetups are always reviewed before others can see them.
 */
window.IMMY = window.IMMY || {};

IMMY.community = (function () {
  const KEY = 'immy.community.v1';
  const PROFILE_KEY = 'immy.profile.v1';
  const STRIKE_LIMIT = 3, STRIKE_WINDOW = 24 * 3600e3, MUTE_FOR = 15 * 60e3, AUTO_HIDE_REPORTS = 3;

  const AGE_GROUPS = {
    kid: { label: 'Kid (8–12)', short: 'Kid', pill: 'sun' },
    teen: { label: 'Teen (13–17)', short: 'Teen', pill: 'pink' },
    parent: { label: 'Parent / caregiver', short: 'Parent', pill: 'sky' },
    adult: { label: 'Adult with alopecia (18+)', short: 'Adult', pill: 'mint' }
  };

  const AVATARS = ['🦁', '🐼', '🦊', '🐸', '🐙', '🦄', '🐢', '🦉', '🐬', '🐝', '🦖', '🐧', '🌻', '🚀', '⚽', '🎨', '🎸', '🌈'];

  const ROOMS = [
    { id: 'kids-corner', icon: '🧸', name: 'Kids Corner', desc: 'Hang out, share jokes, and talk with other kids who get it.', audience: ['kid'], moderated: true },
    { id: 'kids-showtell', icon: '🎨', name: 'Show & Tell', desc: 'Share your favorite hat, a drawing, or something awesome you did!', audience: ['kid'], moderated: true },
    { id: 'teen-lounge', icon: '🛋️', name: 'Teen Lounge', desc: 'School, friends, crushes, life. Talk about anything with other teens.', audience: ['teen'] },
    { id: 'teen-style', icon: '🧢', name: 'Wigs, Hats & Style', desc: 'Swap tips on wigs, brows, hats, scarves, and rocking bald.', audience: ['teen'] },
    { id: 'teen-treatment', icon: '💊', name: 'Treatment Talk (Teens)', desc: 'Share experiences with creams, shots, and JAK pills. Not medical advice!', audience: ['teen'] },
    { id: 'teen-bad-days', icon: '🌧️', name: 'Bad Days Club', desc: 'A place to vent and be heard. No fixing required.', audience: ['teen'] },
    { id: 'new-families', icon: '🌱', name: 'Just Diagnosed', desc: 'New to alopecia? Ask anything. Experienced families are here to help.', audience: ['parent', 'adult'] },
    { id: 'parents-lounge', icon: '☕', name: 'Parents Lounge', desc: 'Parenting a child with alopecia: the wins, the worries, the schools.', audience: ['parent'] },
    { id: 'grownup-treatment', icon: '🩺', name: 'Treatments & Insurance', desc: 'Prior auths, appeals, side effects, and what has helped.', audience: ['parent', 'adult'] },
    { id: 'school-advocacy', icon: '🏫', name: 'School & 504 Plans', desc: 'Hat waivers, bullying plans, and talking to teachers.', audience: ['parent', 'adult'] },
    { id: 'wins', icon: '🏆', name: 'Wins Wall', desc: 'Celebrate every win: regrowth, confidence, a great day at school.', audience: ['parent', 'adult'] }
  ];

  function stateRoom(code) {
    const st = IMMY.states.find((s) => s.code === code);
    if (!st) return null;
    return {
      id: 'state-' + code, icon: '📍', name: `${st.name} Families`, state: code,
      desc: `Meet alopecia families in ${st.name}. Plan local meetups and share local doctors and resources.`,
      audience: ['parent', 'adult']
    };
  }
  function getRoom(id) {
    if (id && id.startsWith('state-')) return stateRoom(id.slice(6));
    return ROOMS.find((r) => r.id === id) || null;
  }

  // ---------- storage ----------
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) { const db = JSON.parse(raw); db.reports = db.reports || []; db.modLog = db.modLog || []; db.mutes = db.mutes || {}; return db; }
    } catch (e) { /* ignore */ }
    const seeded = seed();
    save(seeded);
    return seeded;
  }
  function save(db) {
    try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* storage full or blocked */ }
  }
  function uid() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }

  const MOD = { id: 'mod-maya', name: 'Mod Maya', avatar: '🛡️', group: 'mod' };
  function seed() {
    const now = Date.now();
    const h = 3600e3, d = 24 * h;
    const u = {
      leo: { id: 'demo-leo', name: 'SoccerLeo', avatar: '⚽', group: 'kid' },
      zara: { id: 'demo-zara', name: 'ZaraDraws', avatar: '🎨', group: 'kid' },
      jay: { id: 'demo-jay', name: 'JayRocksBald', avatar: '🎸', group: 'teen' },
      priya: { id: 'demo-priya', name: 'PriyaP', avatar: '🦋', group: 'teen' },
      mom: { id: 'demo-mom', name: 'MomOfTwo_TX', avatar: '🌻', group: 'parent' },
      dad: { id: 'demo-dad', name: 'DadInDenver', avatar: '🦉', group: 'parent' },
      sam: { id: 'demo-sam', name: 'SamSinceAge9', avatar: '🐢', group: 'adult' },
      spam: { id: 'demo-spam', name: 'HairGrowFast22', avatar: '🦊', group: 'adult' }
    };
    const m = (room, user, text, ago, extra) => ({ id: uid(), room, user, text, at: now - ago, hearts: [], ...(extra || {}) });
    const messages = [
      m('kids-corner', MOD, 'Welcome to Kids Corner! 🧸 Be kind, keep your real name and school private, and have fun!', 3 * d),
      m('kids-corner', u.leo, 'hi! I scored 2 goals today and my hat stayed on the whole time lol', 5 * h),
      m('kids-corner', u.zara, 'Nice!! I got a new purple bandana 💜', 4 * h),
      m('kids-showtell', u.zara, 'I drew a superhero with no hair. Her power is being SUPER confident 🦸‍♀️', 1 * d),
      m('teen-lounge', MOD, 'Welcome to the Teen Lounge. Remember: no DMs, no socials, no personal info. Look out for each other. 💜', 3 * d),
      m('teen-lounge', u.jay, 'first day going to school without my beanie. lowkey terrified', 6 * h),
      m('teen-lounge', u.priya, 'you got this!! I did it last year and honestly people stopped caring after like 2 days', 5 * h),
      m('teen-style', u.priya, 'brow stencils changed my life. ask me anything', 2 * d),
      m('teen-bad-days', u.jay, 'new spot showed up right before prom pics. just needed to say it somewhere', 1 * d),
      m('new-families', MOD, 'Welcome! Ask anything here. Please remember this is peer support, not medical advice.', 4 * d),
      m('new-families', u.mom, 'My 7-year-old was just diagnosed. How did you all explain it to your kids?', 8 * h),
      m('new-families', u.sam, 'I was diagnosed at 9. What helped most was my mom saying "your body is a little confused, but you are perfect." Simple and calm.', 7 * h),
      // Example of something the filter held for review (only moderators see it)
      m('new-families', u.spam, 'This miracle oil is guaranteed to regrow hair in days, promo code GROW50!', 2 * h,
        { status: 'pending', flags: [{ id: 'miracle', cat: 'deceptive', act: 'hold', what: 'miracle cure claim' }, { id: 'promo', cat: 'spam', act: 'hold', what: 'advertising' }] }),
      m('parents-lounge', u.dad, 'Anyone had luck getting a hat waiver added to a 504 plan?', 1 * d),
      m('state-TX', u.mom, 'Any Houston-area families want to do a park meetup next month?', 2 * d),
      m('state-CO', u.dad, 'Denver families, we\'re planning a bowling afternoon! See Meetups.', 3 * d)
    ];
    const threads = [
      { id: uid(), room: 'new-families', user: u.mom, title: 'What questions should I ask at our first derm appointment?', body: 'We see a pediatric dermatologist next week. What do you wish you had asked?', at: now - 2 * d, hearts: ['x', 'y'], replies: [
        { id: uid(), user: u.dad, text: 'Ask what type it is, what the plan is if it spreads, and ask for a "cranial prosthesis" prescription just in case.', at: now - 2 * d + 3 * h, hearts: [] },
        { id: uid(), user: u.sam, text: 'Ask about counseling resources too. The emotional side matters as much as the hair.', at: now - 1 * d, hearts: [] }
      ]},
      { id: uid(), room: 'teen-lounge', user: u.priya, title: 'How did you tell your friends?', body: 'Thinking about telling my friend group. Did you do it all at once or one by one?', at: now - 3 * d, hearts: ['x'], replies: [
        { id: uid(), user: u.jay, text: 'told my best friend first, then she kind of helped me tell everyone else. way easier.', at: now - 2 * d, hearts: [] }
      ]},
      { id: uid(), room: 'kids-showtell', user: u.leo, title: 'Show your favorite hat! 🧢', body: 'Mine is a blue cap with a lightning bolt ⚡', at: now - 1 * d, hearts: ['x', 'y', 'z'], replies: [] },
      { id: uid(), room: 'school-advocacy', user: u.dad, title: 'Template letter for teachers', body: 'I wrote a short letter explaining alopecia to my son\'s teachers. Happy to share the wording here. What would you add?', at: now - 4 * d, hearts: [], replies: [] }
    ];
    const inDays = (n) => new Date(now + n * d).toISOString().slice(0, 10);
    const meetups = [
      { id: uid(), state: 'TX', city: 'Houston', title: 'Park playdate & picnic', type: 'Park / outdoors', date: inDays(18), time: '10:00', place: 'Public park (exact spot shared by moderators after RSVP)', desc: 'Bring snacks and frisbees! Kids, siblings, and parents welcome.', host: u.mom, going: ['demo-dad'], at: now - 2 * d, status: 'visible' },
      { id: uid(), state: 'CO', city: 'Denver', title: 'Bowling afternoon', type: 'Activity', date: inDays(25), time: '14:00', place: 'Local bowling alley (public)', desc: 'Family bowling. Hats encouraged, bald heads celebrated!', host: u.dad, going: [], at: now - 3 * d, status: 'visible' },
      { id: uid(), state: 'ALL', city: 'Online', title: 'Parents virtual coffee chat', type: 'Virtual', date: inDays(7), time: '19:30', place: 'Video call (link sent by moderators)', desc: 'Monthly chat for parents and caregivers. Cameras optional.', host: MOD, going: ['demo-mom', 'demo-dad'], at: now - 5 * d, status: 'visible' }
    ];
    const modLog = [
      { id: uid(), at: now - 5 * h, user: { id: 'demo-x', name: 'CoolGuy2000', avatar: '🦊', group: 'adult' }, room: 'new-families',
        text: 'hey how old are you? dm me on snap', flags: [{ id: 'grooming', cat: 'grooming', act: 'block', what: 'unsafe question', alert: true }, { id: 'offapp', cat: 'personal', act: 'block', what: 'off-app contact' }], action: 'blocked', alert: true }
    ];
    return { messages, threads, meetups, reports: [], modLog, mutes: {} };
  }

  // ---------- profile ----------
  function getProfile() {
    try { return JSON.parse(localStorage.getItem(PROFILE_KEY)) || null; } catch (e) { return null; }
  }
  function saveProfile(p) {
    const profile = { id: p.id || 'me-' + uid(), joinedAt: p.joinedAt || Date.now(), ...p };
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)); } catch (e) { /* ignore */ }
    return profile;
  }
  function leave() {
    try { localStorage.removeItem(PROFILE_KEY); } catch (e) { /* ignore */ }
  }
  function author(p) { return { id: p.id, name: p.name, avatar: p.avatar, group: p.group }; }

  // ---------- access ----------
  function isMod(profile) { return !!(profile && (profile.group === 'mod' || profile.isModerator)); }
  function canAccess(room, profile) {
    if (!room || !profile) return false;
    return isMod(profile) || room.audience.includes(profile.group);
  }
  function roomsFor(profile) {
    if (!profile) return [];
    const list = ROOMS.filter((r) => r.audience.includes(profile.group));
    const sr = stateRoom(profile.state);
    if (sr && sr.audience.includes(profile.group)) list.unshift(sr);
    return list;
  }
  function canHostMeetup(profile) { return profile && (profile.group === 'parent' || profile.group === 'adult' || isMod(profile)); }

  // ---------- moderation core ----------
  function mutedUntil(profile, db) {
    const a = profile.mutedUntil || 0, b = (db.mutes || {})[profile.id] || 0;
    return Math.max(a, b);
  }
  function recentBy(db, userId) {
    const out = [];
    db.messages.forEach((m) => { if (m.user.id === userId) out.push({ text: m.text, at: m.at }); });
    db.threads.forEach((t) => {
      if (t.user.id === userId) out.push({ text: t.title + '\n' + t.body, at: t.at });
      t.replies.forEach((r) => { if (r.user.id === userId) out.push({ text: r.text, at: r.at }); });
    });
    return out.filter((r) => Date.now() - r.at < 10 * 60e3);
  }
  /* Runs the safety engine, handles mutes/strikes/logging. Returns the analysis result. */
  function moderate(profile, text, room, db) {
    const until = mutedUntil(profile, db);
    if (until > Date.now()) return { ok: false, action: 'block', flags: [], message: IMMY.safety.MESSAGES.muted(), muted: true };
    const res = IMMY.safety.analyze(text, { user: profile, kidRoom: !!(room && room.audience.length === 1 && room.audience[0] === 'kid'), recent: recentBy(db, profile.id) });
    if (isMod(profile) && res.action !== 'block') { res.action = 'allow'; res.message = null; }
    if (res.action === 'block' && res.flags.length) {
      const serious = res.flags.filter((f) => f.act === 'block' && !['duplicate', 'rate', 'long'].includes(f.id));
      if (serious.length) {
        db.modLog.unshift({ id: uid(), at: Date.now(), user: author(profile), room: room ? room.id : null, text: String(text).slice(0, 1000), flags: res.flags, action: 'blocked', alert: res.alert });
        db.modLog = db.modLog.slice(0, 200);
        // strikes
        const strikes = (profile.strikes || []).filter((t) => Date.now() - t < STRIKE_WINDOW);
        strikes.push(Date.now());
        profile.strikes = strikes;
        if (strikes.length >= STRIKE_LIMIT) { profile.mutedUntil = Date.now() + MUTE_FOR; profile.strikes = []; res.message = IMMY.safety.MESSAGES.muted(); res.muted = true; }
        saveProfile(profile);
      }
    }
    return res;
  }
  function statusFor(res) { return res.action === 'hold' ? 'pending' : 'visible'; }
  function flagsFor(res) { return res.flags.filter((f) => f.act !== 'allow'); }

  function visibleTo(item, me, hidden) {
    if (hidden.has(item.id)) return false;
    const st = item.status || 'visible';
    if (st === 'removed') return false;
    if (st === 'pending') return !!me && (item.user || item.host || {}).id === me.id;
    return true;
  }

  // ---------- chat ----------
  function messages(roomId) {
    const db = load(); const me = getProfile(); const hidden = hiddenSet(db, me);
    return db.messages.filter((m) => m.room === roomId && visibleTo(m, me, hidden)).sort((a, b) => a.at - b.at);
  }
  function lastMessage(roomId) {
    const list = messages(roomId).filter((m) => (m.status || 'visible') === 'visible');
    return list[list.length - 1] || null;
  }
  function send(roomId, profile, text) {
    const room = getRoom(roomId);
    if (!canAccess(room, profile)) return { ok: false, message: 'This room isn\'t for your age group.' };
    const db = load();
    const res = moderate(profile, text, room, db);
    if (!res.ok) { save(db); return res; }
    const msg = { id: uid(), room: roomId, user: author(profile), text: text.trim(), at: Date.now(), hearts: [], status: statusFor(res), flags: flagsFor(res) };
    db.messages.push(msg);
    save(db);
    return { ...res, ok: true, msg };
  }

  // ---------- forum ----------
  function threads(roomId) {
    const db = load(); const me = getProfile(); const hidden = hiddenSet(db, me);
    return db.threads.filter((t) => t.room === roomId && visibleTo(t, me, hidden)).sort((a, b) => b.at - a.at);
  }
  function getThread(id) {
    const db = load(); const me = getProfile(); const hidden = hiddenSet(db, me);
    const t = db.threads.find((x) => x.id === id);
    if (!t || !visibleTo(t, me, hidden)) return null;
    return { ...t, replies: t.replies.filter((r) => visibleTo(r, me, hidden)) };
  }
  function createThread(roomId, profile, title, body) {
    const room = getRoom(roomId);
    if (!canAccess(room, profile)) return { ok: false, message: 'This room isn\'t for your age group.' };
    if (!title.trim()) return { ok: false, message: 'Give your topic a title.' };
    const db = load();
    const res = moderate(profile, title + '\n' + body, room, db);
    if (!res.ok) { save(db); return res; }
    const t = { id: uid(), room: roomId, user: author(profile), title: title.trim(), body: body.trim(), at: Date.now(), hearts: [], replies: [], status: statusFor(res), flags: flagsFor(res) };
    db.threads.push(t);
    save(db);
    return { ...res, ok: true, thread: t };
  }
  function reply(threadId, profile, text) {
    const db = load();
    const t = db.threads.find((x) => x.id === threadId);
    if (!t) return { ok: false, message: 'Topic not found.' };
    const room = getRoom(t.room);
    if (!canAccess(room, profile)) return { ok: false, message: 'This room isn\'t for your age group.' };
    const res = moderate(profile, text, room, db);
    if (!res.ok) { save(db); return res; }
    t.replies.push({ id: uid(), user: author(profile), text: text.trim(), at: Date.now(), hearts: [], status: statusFor(res), flags: flagsFor(res) });
    save(db);
    return { ...res, ok: true };
  }

  // ---------- reactions & reports ----------
  function findItem(db, id) {
    let item = db.messages.find((x) => x.id === id);
    if (item) return { item, kind: 'message', room: item.room };
    item = db.threads.find((x) => x.id === id);
    if (item) return { item, kind: 'topic', room: item.room };
    for (const t of db.threads) {
      const r = t.replies.find((x) => x.id === id);
      if (r) return { item: r, kind: 'reply', room: t.room, thread: t };
    }
    item = db.meetups.find((x) => x.id === id);
    if (item) return { item, kind: 'meetup', room: 'state-' + item.state };
    return null;
  }
  function toggleHeart(id, profile) {
    const db = load();
    const f = findItem(db, id);
    if (!f) return;
    const item = f.item;
    item.hearts = item.hearts || [];
    const i = item.hearts.indexOf(profile.id);
    if (i >= 0) item.hearts.splice(i, 1); else item.hearts.push(profile.id);
    save(db);
  }
  /* Items the current user reported are hidden for them right away. */
  function hiddenSet(db, me) {
    return new Set((db.reports || []).filter((r) => me && r.by === me.id).map((r) => r.itemId));
  }
  function report(itemId, profile, reason) {
    const db = load();
    db.reports.push({ id: uid(), itemId, by: profile.id, reason, at: Date.now(), status: 'open' });
    const f = findItem(db, itemId);
    if (f) {
      const it = f.item;
      it.flags = it.flags || [];
      it.flags.push({ id: 'report', cat: 'report', act: 'flag', what: reason });
      it.reviewed = false;
      const reporters = new Set(db.reports.filter((r) => r.itemId === itemId).map((r) => r.by));
      if (reporters.size >= AUTO_HIDE_REPORTS && (it.status || 'visible') === 'visible') it.status = 'pending';
      if (/danger/i.test(reason)) db.modLog.unshift({ id: uid(), at: Date.now(), user: it.user || it.host, room: f.room, text: it.text || it.title || '', flags: [{ id: 'report', cat: 'report', act: 'flag', what: reason, alert: true }], action: 'reported', alert: true });
    }
    save(db);
  }

  // ---------- moderator queue ----------
  function queue() {
    const db = load();
    const items = [];
    const push = (f) => {
      const it = f.item; const st = it.status || 'visible';
      if (st === 'removed' || it.reviewed) return;
      if (st === 'pending' || (it.flags && it.flags.length)) {
        items.push({ ...f, id: it.id, status: st, flags: it.flags || [], reports: db.reports.filter((r) => r.itemId === it.id) });
      }
    };
    db.messages.forEach((m) => push({ item: m, kind: 'message', room: m.room }));
    db.threads.forEach((t) => { push({ item: t, kind: 'topic', room: t.room }); t.replies.forEach((r) => push({ item: r, kind: 'reply', room: t.room, thread: t })); });
    db.meetups.forEach((m) => push({ item: m, kind: 'meetup', room: 'state-' + m.state }));
    const rank = (x) => (x.flags.some((f) => f.alert) ? 0 : x.status === 'pending' ? 1 : 2);
    items.sort((a, b) => rank(a) - rank(b) || (b.item.at - a.item.at));
    return { items, log: db.modLog.filter((l) => !l.reviewed) };
  }
  function modAction(id, action) {
    const db = load();
    if (action === 'dismiss-log') { const l = db.modLog.find((x) => x.id === id); if (l) l.reviewed = true; save(db); return; }
    if (action === 'mute-log') { const l = db.modLog.find((x) => x.id === id); if (l) { l.reviewed = true; db.mutes[l.user.id] = Date.now() + 24 * 3600e3; } save(db); return; }
    const f = findItem(db, id);
    if (!f) return;
    const it = f.item;
    if (action === 'approve') { it.status = 'visible'; it.reviewed = true; }
    if (action === 'remove') { it.status = 'removed'; it.reviewed = true; }
    if (action === 'mute') { const u = it.user || it.host; if (u) db.mutes[u.id] = Date.now() + 24 * 3600e3; it.status = 'removed'; it.reviewed = true; }
    db.reports.forEach((r) => { if (r.itemId === id) r.status = 'closed'; });
    save(db);
  }
  function queueCount() { const q = queue(); return q.items.length + q.log.length; }

  // ---------- meetups ----------
  function meetups(stateCode) {
    const today = new Date().toISOString().slice(0, 10);
    const db = load(); const me = getProfile(); const hidden = hiddenSet(db, me);
    return db.meetups
      .filter((m) => m.date >= today && (!stateCode || m.state === stateCode || m.state === 'ALL'))
      .filter((m) => { const st = m.status || 'visible'; return !hidden.has(m.id) && st !== 'removed' && (st === 'visible' || (me && m.host.id === me.id) || isMod(me)); })
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  }
  function createMeetup(profile, data) {
    if (!canHostMeetup(profile)) return { ok: false, message: 'Only parents and adults can host meetups. Ask a grown-up to set one up!' };
    const fields = ['title', 'city', 'date', 'time', 'place'];
    for (const f of fields) if (!String(data[f] || '').trim()) return { ok: false, message: 'Please fill in all the required fields.' };
    if (data.date < new Date().toISOString().slice(0, 10)) return { ok: false, message: 'Pick a date in the future.' };
    const db = load();
    const res = moderate(profile, [data.title, data.desc, data.place].join('\n'), stateRoom(data.state), db);
    if (!res.ok) { save(db); return res; }
    const m = { id: uid(), state: data.state, city: data.city.trim(), title: data.title.trim(), type: data.type, date: data.date, time: data.time, place: data.place.trim(), desc: (data.desc || '').trim(), host: author(profile), going: [profile.id], at: Date.now(),
      status: isMod(profile) ? 'visible' : 'pending', flags: flagsFor(res) };
    db.meetups.push(m);
    save(db);
    return { ...res, ok: true, meetup: m, pending: m.status === 'pending' };
  }
  function toggleRsvp(id, profile) {
    const db = load();
    const m = db.meetups.find((x) => x.id === id);
    if (!m) return;
    const i = m.going.indexOf(profile.id);
    if (i >= 0) m.going.splice(i, 1); else m.going.push(profile.id);
    save(db);
    return m.going.includes(profile.id);
  }

  function resetDemo() {
    try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  }

  return {
    AGE_GROUPS, AVATARS, ROOMS, MOD,
    getRoom, stateRoom, roomsFor, canAccess, canHostMeetup, isMod,
    getProfile, saveProfile, leave,
    messages, lastMessage, send,
    threads, getThread, createThread, reply,
    toggleHeart, report,
    queue, queueCount, modAction,
    meetups, createMeetup, toggleRsvp,
    resetDemo
  };
})();
