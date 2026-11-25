/* Moderator review queue. Route: #/moderation
 * Shows: held posts, flagged posts, reported posts, and blocked attempts (e.g. unsafe contact).
 * DEMO: moderator mode is turned on with a PIN on the profile page. In production, moderators
 * are real accounts checked on the server, and every action is written to an audit log.
 */
window.IMMY = window.IMMY || {};
IMMY.routes = IMMY.routes || {};

(function () {
  const CAT_PILL = { grooming: 'pink', abuse: 'pink', personal: 'sky', link: 'sky', deceptive: 'sun', spam: 'sun', report: 'brand' };
  const KIND_LABEL = { message: 'Chat message', topic: 'Forum topic', reply: 'Reply', meetup: 'Meetup' };

  function flagPills(flags) {
    const esc = IMMY.ui.esc;
    const seen = new Set();
    return flags.filter((f) => { const k = f.cat + f.what; if (seen.has(k)) return false; seen.add(k); return true; })
      .map((f) => `<span class="pill ${CAT_PILL[f.cat] || ''}">${f.alert ? '🚨 ' : ''}${esc(IMMY.safety.CATEGORY_LABELS[f.cat] || f.cat)}: ${esc(f.what)}</span>`).join(' ');
  }

  function view(query) {
    const { render, esc, back, timeAgo, toast } = IMMY.ui;
    const C = IMMY.community;
    const me = C.getProfile();
    if (!C.isMod(me)) {
      return render(`${back('#/community', 'Community')}<div class="card center" style="padding:30px"><span class="emoji">🔒</span><h2>Moderators only</h2>
        <p class="muted">Turn on moderator mode from your community profile.</p><a class="btn" href="#/community/profile">Go to profile</a></div>`, 'community');
    }
    const tab = query.get('tab') || 'queue';
    const { items, log } = C.queue();
    const roomName = (id) => { const r = C.getRoom(id); return r ? r.name : (id || ''); };

    render(`
      ${back('#/community', 'Community')}
      <h1>Review queue 🛡️</h1>
      <p class="muted">Posts the safety filter held or flagged, posts people reported, and blocked attempts. Alerts 🚨 come first.</p>
      <div class="tabs" role="tablist">
        <button role="tab" class="${tab === 'queue' ? 'active' : ''}" data-tab="queue">📥 Needs review (${items.length})</button>
        <button role="tab" class="${tab === 'blocked' ? 'active' : ''}" data-tab="blocked">⛔ Blocked attempts (${log.length})</button>
        <button role="tab" class="${tab === 'rules' ? 'active' : ''}" data-tab="rules">📏 What's checked</button>
      </div>
      <div id="modBody"></div>
    `, 'community');
    document.querySelectorAll('.tabs button').forEach((b) => b.onclick = () => IMMY.ui.go('#/moderation?tab=' + b.dataset.tab));
    const body = document.getElementById('modBody');

    if (tab === 'queue') {
      body.innerHTML = items.length ? `<div class="stack">${items.map((x) => {
        const it = x.item; const u = it.user || it.host || {};
        const text = x.kind === 'topic' ? `${it.title}\n${it.body || ''}` : x.kind === 'meetup' ? `${it.title} · ${it.city} · ${it.date} ${it.time}\n${it.place}\n${it.desc || ''}` : it.text;
        return `<div class="card mod-item ${x.flags.some((f) => f.alert) ? 'alert' : ''}">
          <div class="row" style="gap:6px"><span class="pill">${esc(KIND_LABEL[x.kind])}</span><span class="pill">${esc(roomName(x.room))}</span>
            ${x.status === 'pending' ? '<span class="pill sun">⏳ Hidden until reviewed</span>' : '<span class="pill mint">👀 Visible</span>'}
            ${x.reports.length ? `<span class="pill brand">🚩 ${x.reports.length} report${x.reports.length > 1 ? 's' : ''}</span>` : ''}</div>
          <p class="small muted" style="margin:8px 0 4px">${esc(u.avatar || '')} <b class="notr">${esc(u.name || '')}</b> · ${esc((IMMY.community.AGE_GROUPS[u.group] || {}).short || u.group || '')} · ${timeAgo(it.at)}</p>
          <pre class="mod-text ugc">${esc(text)}</pre>
          <div class="chips">${flagPills(x.flags)}</div>
          <div class="row">
            <button class="btn small" data-act="approve" data-id="${x.id}">✅ Approve</button>
            <button class="btn small ghost" data-act="remove" data-id="${x.id}">🗑️ Remove</button>
            <button class="btn small danger" data-act="mute" data-id="${x.id}">⏸️ Remove & pause user 24h</button>
          </div></div>`;
      }).join('')}</div>` : '<div class="card center"><span class="emoji">🎉</span><p style="margin:0">All clear! Nothing needs review.</p></div>';
    } else if (tab === 'blocked') {
      body.innerHTML = log.length ? `<p class="small muted">These were never posted. Review them for patterns. Unsafe-contact attempts (🚨) may need to be escalated to law enforcement or the NCMEC CyberTipline per your safety policy.</p>
        <div class="stack">${log.map((l) => `<div class="card mod-item ${l.alert ? 'alert' : ''}">
          <p class="small muted" style="margin:0 0 4px">${esc(l.user.avatar || '')} <b class="notr">${esc(l.user.name)}</b> · ${esc(roomName(l.room))} · ${timeAgo(l.at)} · ${l.action === 'reported' ? '🚩 Reported' : '⛔ Blocked'}</p>
          <pre class="mod-text ugc">${esc(l.text)}</pre>
          <div class="chips">${flagPills(l.flags)}</div>
          <div class="row"><button class="btn small ghost" data-act="dismiss-log" data-id="${l.id}">Mark reviewed</button>
          <button class="btn small danger" data-act="mute-log" data-id="${l.id}">⏸️ Pause user 24h</button></div>
        </div>`).join('')}</div>` : '<div class="card center"><p style="margin:0">No blocked attempts to review.</p></div>';
    } else {
      body.innerHTML = `<div class="grid grid-2">
        <div class="card"><h3>⛔ Blocked automatically</h3><ul class="checks small">
          <li>Personal info: phone numbers, emails, addresses, social handles, other apps (Snapchat, Discord…)</li>
          <li>Outside links, hidden links ("site dot com", [.]), and link shorteners. Trusted sites like naaf.org are allowed, but no links at all in kid rooms</li>
          <li>Unsafe contact: asking age, school, location, photos, "our secret", meeting alone (moderators are alerted 🚨)</li>
          <li>Insults aimed at someone, slurs, and threats, including l33t-speak and s.p.a.c.e.d spellings</li>
          <li>Duplicate posts and posting more than 5 times a minute</li></ul></div>
        <div class="card"><h3>⏳ Held for review</h3><ul class="checks small">
          <li>Miracle-cure and "guaranteed regrowth" claims</li>
          <li>Requests for money, gift cards, crypto, or payment apps</li>
          <li>Advertising: promo codes, "buy now", "follow me", giveaways</li>
          <li>Claims to be a doctor, nurse, or moderator (unverified)</li>
          <li>Every new meetup</li>
          <li>Anything flagged in a kids room (pre-moderation)</li>
          <li>Posts reported by 3 or more different people</li></ul></div>
        <div class="card"><h3>👀 Flagged (posted, then checked)</h3><ul class="checks small">
          <li>Possibly unkind words not aimed at anyone ("I feel ugly today")</li>
          <li>ALL CAPS shouting, emoji floods, repeated words</li>
          <li>Any post someone reports</li></ul></div>
        <div class="card"><h3>⏸️ Automatic pauses</h3><ul class="checks small">
          <li>3 blocked posts in 24 hours pauses posting for 15 minutes</li>
          <li>Moderators can pause a user for 24 hours</li>
          <li>Nicknames can't look like staff, doctors, or moderators, or include contact info or insults</li></ul></div>
      </div>
      <div class="callout warn"><p><b>Production:</b> run these same rules on the server, add an AI moderation service, keep an audit log of moderator actions, and have a written escalation policy for child-safety reports.</p></div>`;
    }

    body.querySelectorAll('[data-act]').forEach((b) => b.onclick = () => {
      C.modAction(b.dataset.id, b.dataset.act);
      toast({ approve: 'Approved ✅', remove: 'Removed 🗑️', mute: 'Removed and user paused for 24 hours', 'dismiss-log': 'Marked reviewed', 'mute-log': 'User paused for 24 hours' }[b.dataset.act]);
      view(query);
    });
  }

  IMMY.routes.moderation = (parts, query) => view(query);
})();
