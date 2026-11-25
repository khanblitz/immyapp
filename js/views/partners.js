/* One-page partnership pitches for doctors and schools (printable). Routes: #/partner/doctors, #/partner/schools */
window.IMMY = window.IMMY || {};
IMMY.routes = IMMY.routes || {};

(function () {
  function contact(subject) {
    const email = IMMY.config.contactEmail;
    if (email) return `<a class="btn" href="mailto:${IMMY.ui.esc(email)}?subject=${encodeURIComponent(subject)}">✉️ Get in touch</a>`;
    return `<span class="small muted no-print notr">(Set <code>contactEmail</code> in <code>js/config.js</code> to show a contact button.)</span>`;
  }

  const shared = [
    { n: '~2%', t: 'of people develop alopecia areata in their lifetime, many first in childhood' },
    { n: 'Higher', t: 'rates of anxiety and depression in people with alopecia areata' },
    { n: '0', t: 'cost to families, doctors, or schools to use AloCrew' }
  ];

  function doctors() {
    const { render, esc, back } = IMMY.ui;
    const F = IMMY.doctors.forDoctors;
    render(`
      <div class="no-print">${back('#/doctors', 'Doctors')}<button class="btn soft small" onclick="window.print()" style="margin-bottom:12px">🖨️ Print this page</button></div>
      <section class="hero" style="background:linear-gradient(135deg,#2bb59a,#3b9bf0)">
        <p style="margin:0;font-weight:800">For dermatologists, pediatricians & psychologists</p>
        <h1>Help kids with alopecia feel less alone</h1>
        <p>AloCrew is a free app that gives kids, teens, and families trusted information, local support, and a safe community. We're inviting doctors to make sure every word is accurate.</p>
      </section>
      <div class="grid grid-3" style="margin-top:16px">${shared.map((s) => `<div class="card center"><h2 style="margin:0">${s.n}</h2><p class="small muted" style="margin:0">${s.t}</p></div>`).join('')}</div>

      <h2>What AloCrew gives your patients</h2>
      <ul class="checks">
        <li>Kid- and teen-level explanations of alopecia and current FDA-approved treatments</li>
        <li>A private hair & mood tracker that makes a <b>one-page summary for visits</b></li>
        <li>Ready-made letters: cranial prosthesis prescriptions, insurance appeals, 504 requests</li>
        <li>State-by-state support groups, Medicaid/CHIP, and free wig programs</li>
        <li>Moderated, age-separated peer support and local meetups</li>
      </ul>

      <h2>Ways you can help (pick one)</h2>
      <div class="grid grid-2">${F.asks.map((a) => `<div class="card"><span class="emoji">${a.icon}</span><h3>${esc(a.title)}</h3><span class="pill brand">${esc(a.time)}</span><p class="small" style="margin-top:8px">${esc(a.desc)}</p></div>`).join('')}</div>

      <h2>Safeguards</h2>
      <div class="card tint-mint"><ul class="checks">${F.safeguards.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>

      <h2>What you get</h2>
      <ul class="checks">
        <li>Recognition as a medical reviewer or advisor in the app, with your name and affiliation</li>
        <li>A free, trustworthy resource to hand families at diagnosis</li>
        <li>Printable clinic flyers with a QR code</li>
        <li>An advocacy and community-service activity for residents and fellows</li>
      </ul>
      <div class="row" style="margin-top:18px">${contact('I want to help with AloCrew (doctor)')}<a class="btn soft no-print" href="#/doctors/flyer">See the clinic flyer</a></div>
      <p class="small muted print-only" style="margin-top:20px">${esc(IMMY.appUrl())}</p>
    `, 'learn');
  }

  function schools() {
    const { render, esc, back } = IMMY.ui;
    const S = IMMY.schools;
    render(`
      <div class="no-print">${back('#/schools', 'AloCrew for Schools')}<button class="btn soft small" onclick="window.print()" style="margin-bottom:12px">🖨️ Print this page</button></div>
      <section class="hero" style="background:linear-gradient(135deg,#3b9bf0,#6c4ee3)">
        <p style="margin:0;font-weight:800">For principals, counselors, nurses & PTAs</p>
        <h1>Make your school a safe place for every student</h1>
        <p>Students with alopecia face staring, teasing, and dress-code battles on top of a medical condition. AloCrew gives your staff free, ready-to-use tools to help.</p>
      </section>
      <div class="grid grid-3" style="margin-top:16px">${shared.map((s) => `<div class="card center"><h2 style="margin:0">${s.n}</h2><p class="small muted" style="margin:0">${s.t}</p></div>`).join('')}</div>

      <h2>Free for your school</h2>
      <div class="grid grid-2">
        <div class="card"><span class="emoji">📚</span><h3>Staff toolkit</h3><p class="small">${S.toolkit.map((t) => esc(t.title)).join(' · ')}</p></div>
        <div class="card"><span class="emoji">🍎</span><h3>SEL lessons for every grade</h3><p class="small">${S.lessons.map((l) => `Grades ${esc(l.grades)}: ${esc(l.title)}`).join('<br>')}</p></div>
        <div class="card"><span class="emoji">🧢</span><h3>Hat Day kit</h3><p class="small">A fun, inclusive Alopecia Awareness Month event and fundraiser for September.</p></div>
        <div class="card"><span class="emoji">🤝</span><h3>Service hours for teens</h3><p class="small">Student ambassadors can lead awareness projects that count toward volunteer hours.</p></div>
      </div>

      <h2>The AloCrew-Friendly School pledge</h2>
      <div class="card tint-sun"><ul class="checks">${S.pledge.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        <p class="small" style="margin:0">Pledged schools get a badge and a spot on the AloCrew map, so families can find supportive schools.</p></div>

      <h2>Why it matters</h2>
      <ul class="checks">
        <li>Fits into existing social-emotional learning time, mapped to CASEL competencies</li>
        <li>Supports your anti-bullying and Section 504 obligations</li>
        <li>Takes about 30 minutes of staff time to get started</li>
      </ul>
      <div class="row" style="margin-top:18px">${contact('Our school wants to join AloCrew')}<a class="btn soft no-print" href="#/schools">Explore the toolkit</a></div>
      <p class="small muted print-only" style="margin-top:20px">${esc(IMMY.appUrl())}</p>
    `, 'help');
  }

  IMMY.routes.partner = function (parts) {
    if (parts[0] === 'schools') return schools();
    return doctors();
  };
})();
