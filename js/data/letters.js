/* Fill-in letter templates. {{field}} placeholders are replaced from the form.
 * Codes: ICD-10 L63.x = alopecia areata; HCPCS A9282 = wig, any type.
 */
window.IMMY = window.IMMY || {};

IMMY.letterFields = {
  child: { label: 'Child\'s full name', shared: true },
  dob: { label: 'Child\'s date of birth', type: 'date', shared: true },
  parent: { label: 'Parent/guardian name', shared: true },
  phone: { label: 'Parent phone or email', shared: true },
  school: { label: 'School name', shared: true },
  grade: { label: 'Grade', shared: true },
  recipient: { label: 'Addressed to (name or title)' },
  doctor: { label: 'Doctor\'s name' },
  clinic: { label: 'Clinic / practice name' },
  diagnosis: { label: 'Diagnosis', type: 'select', options: ['alopecia areata (ICD-10 L63.9)', 'alopecia totalis (ICD-10 L63.0)', 'alopecia universalis (ICD-10 L63.1)', 'ophiasis alopecia areata (ICD-10 L63.2)'] },
  since: { label: 'Diagnosed since (month/year)' },
  insurer: { label: 'Insurance company' },
  memberId: { label: 'Member ID' },
  claim: { label: 'Claim or reference number' },
  denied: { label: 'What was denied (e.g. "wig" or "ritlecitinib")' },
  deniedDate: { label: 'Date of denial letter', type: 'date' },
  likes: { label: 'A few things your child loves or is good at' },
  covering: { label: 'What your child wears (e.g. hats, a wig, nothing)' }
};

IMMY.letters = [
  {
    id: 'wig-rx', icon: '💇', title: 'Wig prescription (cranial prosthesis)', for: 'Your dermatologist signs this',
    why: 'Insurers, HSA/FSA plans, and the IRS recognize the term "cranial prosthesis." Bring this draft to your doctor to review, edit, and sign on their letterhead.',
    fields: ['doctor', 'clinic', 'child', 'dob', 'diagnosis', 'since'],
    body: `LETTER OF MEDICAL NECESSITY – CRANIAL PROSTHESIS

Date: {{today}}

Patient: {{child}}
Date of birth: {{dob}}
Diagnosis: {{diagnosis}}

To whom it may concern:

I am treating {{child}} for {{diagnosis}}, diagnosed {{since}}. This autoimmune condition has caused significant hair loss.

I am prescribing a cranial prosthesis (HCPCS A9282) as medically necessary. Hair loss from this condition has a documented impact on psychological well-being and social functioning in children and adolescents. A cranial prosthesis is needed to reduce psychological distress and support my patient's ability to participate fully in school and daily life. It also provides protection from sun exposure and cold.

Please contact my office with any questions.

Sincerely,

______________________________
{{doctor}}
{{clinic}}`
  },
  {
    id: 'appeal', icon: '📮', title: 'Insurance appeal letter', for: 'You send this to your insurer',
    why: 'Many denials are overturned on appeal. Send it within the deadline on your denial letter (often 180 days). Attach your doctor\'s letter, and keep copies of everything.',
    fields: ['parent', 'phone', 'child', 'dob', 'insurer', 'memberId', 'claim', 'denied', 'deniedDate', 'diagnosis', 'doctor'],
    body: `Date: {{today}}

{{insurer}}
Attn: Appeals Department

RE: Request for appeal
Patient: {{child}} (DOB {{dob}})
Member ID: {{memberId}}
Claim / reference #: {{claim}}

To whom it may concern:

I am writing to appeal the denial of coverage for {{denied}} for my child, {{child}}, as stated in your letter dated {{deniedDate}}.

{{child}} has been diagnosed with {{diagnosis}} by {{doctor}}. This is a chronic autoimmune condition. {{doctor}} has determined that {{denied}} is medically necessary, as explained in the enclosed letter of medical necessity.

Hair loss from alopecia areata has a well-documented effect on the mental health and social development of children and teens, including higher rates of anxiety and depression. Denying this treatment puts my child's health and well-being at risk.

I request a full review of this decision by a medical professional with appropriate expertise. If the denial is upheld, please provide the specific clinical criteria used and information on how to request an external review.

Enclosed: letter of medical necessity, relevant medical records, and a copy of the denial letter.

Thank you for your prompt attention.

Sincerely,
{{parent}}
{{phone}}`
  },
  {
    id: '504', icon: '📋', title: '504 plan evaluation request', for: 'You send this to your school',
    why: 'A written request starts the 504 process. Send it to the principal or the school\'s 504 coordinator, and keep a copy with the date you sent it.',
    fields: ['recipient', 'school', 'parent', 'phone', 'child', 'grade', 'diagnosis', 'doctor'],
    body: `Date: {{today}}

To: {{recipient}}
{{school}}

RE: Request for Section 504 evaluation – {{child}}, Grade {{grade}}

Dear {{recipient}},

I am writing to request an evaluation of my child, {{child}}, for a Section 504 plan.

{{child}} has been diagnosed with {{diagnosis}} by {{doctor}}. Alopecia areata is a chronic autoimmune condition that affects the immune system and causes hair loss. It can significantly affect my child's emotional well-being, participation in school activities, and safety from bullying.

We would like to discuss accommodations such as:
• Permission to wear a hat or head covering at all times, including photos
• Access to sun protection and protective eyewear outdoors and in PE
• A private changing area and swim accommodations
• A discreet way to leave class and see a designated staff member when upset
• A clear plan for responding to teasing, including any attempt to remove a head covering
• Flexibility for medical appointments

Please contact me to schedule a meeting. I am happy to share a letter from my child's doctor.

Thank you,
{{parent}}
{{phone}}`
  },
  {
    id: 'hat', icon: '🧢', title: 'Head-covering exception request', for: 'You send this to your school',
    why: 'Use this for a quick dress-code exception while a 504 plan is in progress, or if your child only needs this one accommodation.',
    fields: ['recipient', 'school', 'parent', 'phone', 'child', 'grade', 'covering'],
    body: `Date: {{today}}

Dear {{recipient}},

My child, {{child}} (Grade {{grade}}), has alopecia areata, a medical condition that causes hair loss. It is not contagious.

I am requesting a medical exception to the dress code so that {{child}} may wear {{covering}} at all times at school, including in class, at assemblies, during school photos, and on field trips.

Please share this with {{child}}'s teachers, substitute teachers, and supervising staff. We also ask that any attempt by another student to touch or remove {{child}}'s head covering be treated as a bullying incident.

I am happy to provide a doctor's note if needed. Thank you for helping {{child}} feel safe and included at {{school}}.

Sincerely,
{{parent}}
{{phone}}`
  },
  {
    id: 'teacher', icon: '🍎', title: '"Meet my child" letter for teachers', for: 'You send this to teachers',
    why: 'A short, friendly note at the start of the year, or when hair loss begins. Point teachers to the free AloCrew teacher guide.',
    fields: ['recipient', 'parent', 'phone', 'child', 'likes', 'covering'],
    body: `Dear {{recipient}},

I'm excited for {{child}} to be in your class this year! I wanted to share a little about {{child}} so you can help them feel comfortable.

{{child}} has alopecia areata. It's an autoimmune condition that causes hair loss. It isn't contagious and doesn't affect learning or physical ability. Hair may fall out or regrow at any time, which can be emotional.

{{child}} usually wears {{covering}}. A few things that help:
• Please allow head coverings at all times
• Please don't ask {{child}} to explain their condition in front of the class
• If anyone teases or tries to touch their head covering, please step in and let me know
• A quiet check-in now and then means a lot

A few things {{child}} loves: {{likes}}.

There's a free teacher guide in the AloCrew app (AloCrew for Schools). Thank you so much, and please reach out anytime.

Warmly,
{{parent}}
{{phone}}`
  }
];
