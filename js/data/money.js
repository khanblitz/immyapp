/* Financial help: government programs, tax benefits, free wigs & grants, drug assistance.
 * Programs change. Re-verify links and eligibility before launch and at least yearly.
 */
window.IMMY = window.IMMY || {};

IMMY.money = {
  intro: 'Alopecia can get expensive: doctor visits, medicine, wigs, and counseling. Here are government programs, tax benefits, and charities that can help. Most are free to apply for.',
  sections: [
    {
      title: 'Government health coverage',
      icon: '🏛️',
      tint: 'brand',
      items: [
        { name: 'Medicaid & CHIP', who: 'Kids in families with low to moderate income (limits are higher than many people think)', what: 'Free or low-cost coverage for doctor visits, dermatology, prescriptions, and counseling. Newer medicines usually need prior authorization.', link: 'https://www.insurekidsnow.gov/', how: 'Apply through your state or call 1-877-543-7669.' },
        { name: 'Title V Children & Youth with Special Health Care Needs', who: 'Kids with ongoing health conditions (rules vary by state)', what: 'State programs that help with care coordination, specialist access, and sometimes costs not covered by insurance.', link: 'https://mchb.tvisdata.hrsa.gov/', how: 'Find your state\'s program and ask whether alopecia qualifies.' },
        { name: 'Health Insurance Marketplace (ACA)', who: 'Families without job-based insurance', what: 'Plans with income-based tax credits that lower monthly costs.', link: 'https://www.healthcare.gov/', how: 'Enroll during Open Enrollment or after a qualifying life event.' },
        { name: 'State wig-coverage laws', who: 'Families in states with a wig mandate', what: 'About 9 states require some insurance plans to cover wigs (cranial prostheses), usually with a yearly limit. Some cover only cancer-related hair loss. Minnesota, Massachusetts, Missouri (kids only), and Oklahoma are among them.', link: 'https://content.naic.org/state-insurance-departments', how: 'Ask your insurer and your state insurance department. Get a prescription that says "cranial prosthesis."' },
        { name: 'USA.gov benefits finder', who: 'Everyone', what: 'Find other federal and state benefits your family may qualify for.', link: 'https://www.usa.gov/benefits', how: 'Answer a few questions to see programs.' }
      ]
    },
    {
      title: 'Tax savings',
      icon: '🧾',
      tint: 'sun',
      items: [
        { name: 'Medical expense tax deduction', who: 'Families who itemize deductions', what: 'The IRS allows a wig as a medical expense when a doctor recommends it for the mental health of a patient who lost hair from disease. Doctor visits and prescriptions count too.', link: 'https://www.irs.gov/publications/p502', how: 'Keep receipts and the doctor\'s note. See IRS Publication 502 or ask a tax preparer.' },
        { name: 'HSA / FSA accounts', who: 'Families with a Health Savings or Flexible Spending Account', what: 'Use pre-tax dollars for prescriptions, copays, and often wigs with a letter of medical necessity.', link: 'https://www.irs.gov/publications/p502', how: 'Ask your doctor for a letter of medical necessity and check with your plan administrator.' }
      ]
    },
    {
      title: 'Free wigs & hairpieces',
      icon: '💇',
      tint: 'pink',
      items: [
        { name: 'Children With Hair Loss', who: 'Kids and young adults with medical hair loss', what: 'Free human-hair replacements, often with yearly replacements.', link: 'https://www.childrenwithhairloss.us/', how: 'Apply online. A parent and doctor info are needed.' },
        { name: 'Wigs for Kids', who: 'Children 18 and under with medical hair loss', what: 'Free custom hair replacement systems.', link: 'https://wigsforkids.org/', how: 'Apply online. Expect a waiting period.' },
        { name: 'Locks of Love', who: 'Kids under 21 with long-term medical hair loss and financial need', what: 'Free or sliding-scale custom hairpieces.', link: 'https://locksoflove.org/', how: 'Submit an application with financial and medical info.' },
        { name: 'Hair We Share', who: 'Kids and adults with medical hair loss', what: 'Free human-hair wigs.', link: 'https://hairweshare.org/', how: 'Apply online.' }
      ]
    },
    {
      title: 'Medicine cost help',
      icon: '💊',
      tint: 'mint',
      items: [
        { name: 'Pfizer RxPathways (for Litfulo)', who: 'Uninsured or underinsured patients who qualify by income', what: 'Pfizer\'s assistance program may provide medicine at low or no cost.', link: 'https://www.pfizerrxpathways.com/', how: 'Your doctor\'s office can help you apply.' },
        { name: 'Manufacturer co-pay savings cards', who: 'Families with commercial (job-based) insurance', what: 'Can lower copays for brand-name JAK inhibitors. Not usable with Medicaid or other government insurance.', link: 'https://www.litfulo.com/', how: 'Sign up on the medicine\'s official website.' },
        { name: 'Medicine Assistance Tool', who: 'Anyone', what: 'Search tool for manufacturer assistance programs.', link: 'https://medicineassistancetool.org/', how: 'Search by medicine name.' },
        { name: 'NeedyMeds', who: 'Anyone', what: 'Free database of patient assistance programs, discount cards, and low-cost clinics.', link: 'https://www.needymeds.org/', how: 'Search by medicine or condition.' }
      ]
    },
    {
      title: 'Camps, events & scholarships',
      icon: '🏕️',
      tint: 'sky',
      items: [
        { name: 'Camp Discovery (American Academy of Dermatology)', who: 'Kids about 8–16 with chronic skin conditions, including alopecia', what: 'A week of camp at no cost to families, including travel.', link: 'https://www.aad.org/public/kids/camp-discovery', how: 'A dermatologist submits the application, usually early in the year.' },
        { name: 'National Alopecia Areata Foundation (NAAF)', who: 'Kids, teens, and families', what: 'Annual patient conference, youth programs, mentor program, and school resources.', link: 'https://www.naaf.org/', how: 'Check NAAF\'s site for current programs and any assistance offered.' },
        { name: 'Children\'s Alopecia Project (CAP)', who: 'Kids with alopecia and their families', what: 'Support groups, events, and confidence-building programs.', link: 'https://childrensalopeciaproject.org/', how: 'Find events and groups on their site.' }
      ]
    }
  ],
  tips: [
    'Ask your dermatologist to write "cranial prosthesis" on a wig prescription. It\'s the term insurers recognize.',
    'If insurance denies a treatment or wig, appeal. Many denials are overturned. Your state\'s Family-to-Family center can help.',
    'Keep a folder with receipts, doctor letters, and insurance letters.',
    'Apply to free wig charities early. Many have waiting lists.',
    'Ask the doctor\'s office if they have a financial counselor or patient navigator.'
  ]
};
