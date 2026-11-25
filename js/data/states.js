/* State-by-state help.
 * Each state gets deep links into verified national directories that filter by state
 * (NAAF support groups, Family Voices F2F centers, Parent Centers, P&A agencies,
 * Title V / CYSHCN programs, Medicaid & CHIP, insurance regulators, 211),
 * plus the in-app state chat room and meetups.
 *
 * `wigLaw` notes are leads verified against a 2024 study of state wig-coverage
 * mandates (9 states). Rules vary (some cover only cancer-related hair loss),
 * so always tell families to confirm with their insurer / state insurance dept.
 * To add a real local group, push into `localGroups` for that state.
 */
window.IMMY = window.IMMY || {};

IMMY.states = [
  ['AL','Alabama'],['AK','Alaska'],['AZ','Arizona'],['AR','Arkansas'],['CA','California'],
  ['CO','Colorado'],['CT','Connecticut'],['DE','Delaware'],['DC','District of Columbia'],['FL','Florida'],
  ['GA','Georgia'],['HI','Hawaii'],['ID','Idaho'],['IL','Illinois'],['IN','Indiana'],
  ['IA','Iowa'],['KS','Kansas'],['KY','Kentucky'],['LA','Louisiana'],['ME','Maine'],
  ['MD','Maryland'],['MA','Massachusetts'],['MI','Michigan'],['MN','Minnesota'],['MS','Mississippi'],
  ['MO','Missouri'],['MT','Montana'],['NE','Nebraska'],['NV','Nevada'],['NH','New Hampshire'],
  ['NJ','New Jersey'],['NM','New Mexico'],['NY','New York'],['NC','North Carolina'],['ND','North Dakota'],
  ['OH','Ohio'],['OK','Oklahoma'],['OR','Oregon'],['PA','Pennsylvania'],['RI','Rhode Island'],
  ['SC','South Carolina'],['SD','South Dakota'],['TN','Tennessee'],['TX','Texas'],['UT','Utah'],
  ['VT','Vermont'],['VA','Virginia'],['WA','Washington'],['WV','West Virginia'],['WI','Wisconsin'],
  ['WY','Wyoming']
].map(([code, name]) => ({ code, name }));

IMMY.wigLaws = {
  MN: 'Minnesota was the first state (1987) to require health plans to cover wigs for people with alopecia areata. Ask your plan about the yearly limit and whether a prescription is needed.',
  MA: 'Massachusetts has a scalp hair prosthesis (wig) coverage law. Check with your insurer whether your child\'s diagnosis qualifies.',
  MO: 'Missouri\'s wig coverage law applies to children (18 and under). Ask your plan how to file a claim.',
  OK: 'Oklahoma has a statute on coverage for wigs or other scalp prostheses (36 O.S. § 6060.9). Check whether it applies to your child\'s diagnosis and plan.'
};

IMMY.stateLocalGroups = {
  // Example format. Add verified groups here:
  // CA: [{ name: 'Group name', city: 'City', type: 'Kids & families', link: 'https://...', meets: 'Monthly, Saturdays' }]
};

IMMY.stateResources = function (code, name) {
  return [
    {
      icon: '🤝', cat: 'Support groups',
      title: `NAAF support groups in ${name}`,
      desc: 'In-person and phone support groups, including children\'s and parent groups, run by the National Alopecia Areata Foundation.',
      link: `https://www.naaf.org/support-contacts/?state=${code}`, linkText: 'See groups'
    },
    {
      icon: '🌐', cat: 'Support groups',
      title: 'NAAF virtual support groups',
      desc: 'Online groups you can join from anywhere, great if there\'s no group near you yet.',
      link: 'https://www.naaf.org/find-support', linkText: 'Find virtual groups'
    },
    {
      icon: '🧒', cat: 'Support groups',
      title: 'Children\'s Alopecia Project (CAP)',
      desc: 'Kid-focused support groups, events, and a Kids Ambassador program across the U.S.',
      link: 'https://childrensalopeciaproject.org/', linkText: 'Visit CAP'
    },
    {
      icon: '👨‍👩‍👧', cat: 'Family help (government funded)',
      title: `Family-to-Family Health Information Center (${name})`,
      desc: 'Free, federally funded help from trained parents for navigating insurance, appeals, and care for kids with health conditions.',
      link: 'https://familyvoices.org/affiliates/', linkText: 'Find your center'
    },
    {
      icon: '🏥', cat: 'Health coverage (government)',
      title: `Medicaid & CHIP in ${name}`,
      desc: 'Free or low-cost health coverage for kids. Can cover dermatology visits and prescribed treatments (often with prior authorization). Call 1-877-KIDS-NOW (1-877-543-7669).',
      link: 'https://www.insurekidsnow.gov/', linkText: 'Check eligibility'
    },
    {
      icon: '🩺', cat: 'Health coverage (government)',
      title: `${name} Title V program for children with special health care needs`,
      desc: 'Every state runs a Title V program that helps children with ongoing health needs connect to care. Eligibility and covered conditions vary by state.',
      link: 'https://mchb.tvisdata.hrsa.gov/', linkText: 'Find your state program'
    },
    {
      icon: '🎒', cat: 'School rights',
      title: `Parent Center for ${name}`,
      desc: 'Free help understanding 504 plans and school accommodations, like hat waivers and anti-bullying plans.',
      link: 'https://www.parentcenterhub.org/find-your-center/', linkText: 'Find your Parent Center'
    },
    {
      icon: '⚖️', cat: 'School rights',
      title: `${name} Protection & Advocacy agency`,
      desc: 'Free legal advocacy if your child faces discrimination or the school won\'t provide accommodations.',
      link: 'https://www.ndrn.org/about/ndrn-member-agencies/', linkText: 'Find your P&A'
    },
    {
      icon: '🏛️', cat: 'Insurance',
      title: `${name} Department of Insurance`,
      desc: 'Ask whether your state requires wig (cranial prosthesis) coverage, or get help appealing a denied claim.',
      link: 'https://content.naic.org/state-insurance-departments', linkText: 'Find your state department'
    },
    {
      icon: '☎️', cat: 'Local help',
      title: '211 local help line',
      desc: 'Dial 2-1-1 or search online for local counseling, financial aid, and family services near you.',
      link: 'https://www.211.org/', linkText: 'Search 211'
    }
  ];
};
