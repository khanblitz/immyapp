/* Doctor hub data.
 *
 * HOW TO ADD A REVIEWING DOCTOR:
 * 1. Verify their license and NPI at https://npiregistry.cms.hhs.gov/ and with the state medical board.
 * 2. Get written permission to show their name, photo, and affiliation.
 * 3. Add them to `advisors`, then add their id + date to `reviews` for each page they reviewed.
 */
window.IMMY = window.IMMY || {};

IMMY.doctors = {
  // Example: { id: 'dr-lee', name: 'Dr. Jane Lee, MD', role: 'Pediatric Dermatologist', org: 'Children\'s Hospital of ___', state: 'TX', photo: '', npiVerified: true }
  advisors: [],

  // Which pages have been medically reviewed. Keys: learn topic ids, 'treatments', 'ask'.
  // Example: 'what-is-it': { by: 'dr-lee', date: '2026-12-01' }
  reviews: {},

  // Clinics that opt in. Example:
  // { name: 'Dr. Jane Lee', clinic: 'Children\'s Dermatology', city: 'Houston', state: 'TX', medicaid: true, telehealth: true, offers: ['Scalp injections', 'JAK inhibitors', 'DPCP'], link: 'https://...' }
  directory: [],

  ask: [
    { q: 'Will my child\'s hair grow back?', a: 'Often, yes. Hair follicles in alopecia areata stay alive, so regrowth is always possible. Small patchy cases frequently regrow within a year, sometimes without treatment. Hair loss that is extensive, started at a young age, or has lasted a long time is less likely to regrow on its own, but newer treatments have helped many people. No one can predict the course for a specific child, which is one of the hardest parts.' },
    { q: 'Did stress, diet, or something we did cause it?', a: 'No. Alopecia areata is an autoimmune condition with a strong genetic component. Stress or illness may sometimes come before a flare, but they don\'t cause the condition, and no diet has been proven to cause or cure it. Parents often feel guilty. Please don\'t.' },
    { q: 'Should my child have blood tests?', a: 'Many dermatologists check thyroid function, because autoimmune thyroid disease is more common in people with alopecia areata. Some also check vitamin D, iron, or other labs depending on the child\'s history. Blood tests are also required before and during treatment with oral JAK inhibitors.' },
    { q: 'Are scalp injections safe for kids?', a: 'Steroid injections into patches are a common, effective treatment for patchy alopecia, usually in children old enough to tolerate them (often around 10 and older). Side effects can include brief pain and temporary skin thinning (a small dent) at the injection site. Numbing cream and distraction help.' },
    { q: 'When should we consider a JAK inhibitor pill?', a: 'JAK inhibitors are generally considered for severe alopecia areata, often when 50% or more of the scalp is affected. In the U.S., ritlecitinib (Litfulo) is FDA-approved for ages 12 and older. Baricitinib and deuruxolitinib are approved for adults only. These medicines need lab monitoring and carry boxed warnings about serious infections and other risks. Hair may fall out again if the medicine is stopped. It\'s a shared decision between the teen, family, and doctor.' },
    { q: 'Can my teen get vaccines while on a JAK inhibitor?', a: 'Doctors usually recommend bringing vaccines up to date before starting a JAK inhibitor. Live vaccines are generally avoided during treatment. Ask your dermatologist and pediatrician to coordinate.' },
    { q: 'Will my other children get alopecia?', a: 'Siblings and children of people with alopecia areata have a somewhat higher chance of getting it than the general population, but most never do. There\'s no test to predict it and nothing you need to do to prevent it.' },
    { q: 'Does shaving the head make hair grow back thicker?', a: 'No. Shaving doesn\'t change how hair follicles behave. Some people choose to shave because it feels more in control or looks more even, and that\'s a personal choice, not a treatment.' },
    { q: 'Should we see a counselor?', a: 'Many families find it helpful. Kids and teens with alopecia have higher rates of anxiety and depression, and early support makes a difference. Watch for school avoidance, withdrawal, sleep changes, or talk of self-harm. If your child is in crisis, call or text 988.' }
  ],

  forDoctors: {
    asks: [
      { icon: '📝', title: 'Review a page', time: '~1 hour, once or twice a year', desc: 'Read one Learn or Treatment page and suggest edits. Your name and credentials appear as the reviewer.' },
      { icon: '🎤', title: 'Host an "Ask a Dermatologist" session', time: '45 min, any time', desc: 'Answer families\' questions in a moderated live video session. General education only.' },
      { icon: '🏥', title: 'Share AloCrew with patients', time: '1 minute', desc: 'Put an AloCrew flyer with a QR code in your waiting room or after-visit summary.' },
      { icon: '🧭', title: 'Join the medical advisory board', time: 'Quarterly 30-min call', desc: 'Help guide what content we create and keep medical information accurate.' }
    ],
    safeguards: [
      'Doctors provide general education only. No doctor-patient relationship is created, and no individual medical advice is given.',
      'AloCrew never shares patients\' information with doctors, and doctors never see private community chats.',
      'Live sessions are moderated, and questions are screened in advance.',
      'Every doctor\'s license is checked before their name appears in the app.'
    ]
  }
};
