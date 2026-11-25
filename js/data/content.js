/* AloCrew – core content.
 * Medical content is general education, written for kids (8–12) and teens (13–17).
 * It was reviewed against FDA labels and NAAF/AAD material as of Nov 2026,
 * but should be reviewed by a pediatric dermatologist before public launch.
 *
 * EMAAD'S STORY: this is a DRAFT written as a starting point. Emaad and his family
 * should replace the details with his real experiences, in his own words, and
 * approve everything before it is published.
 */
window.IMMY = window.IMMY || {};

IMMY.story = {
  name: 'Emaad',
  tagline: 'My hair changed. I didn\'t.',
  intro: 'Hi! I have alopecia areata. I\'m sharing my story because when it started, I didn\'t know a single other kid like me. Now I know there are millions of us, and I want you to know you\'re not alone either.',
  chapters: [
    {
      icon: '🔍',
      title: 'The first spot',
      age: 'It started small',
      text: 'One morning my mom was combing my hair and suddenly stopped. She found a round, smooth spot about the size of a coin on the back of my head. It didn\'t hurt or itch. I couldn\'t even see it without two mirrors. I thought it was no big deal, until a second spot showed up a few weeks later.',
      feeling: 'I felt confused. Was I sick? Did I do something wrong?'
    },
    {
      icon: '🩺',
      title: 'Getting a name for it',
      age: 'The doctor visit',
      text: 'Our family doctor sent us to a dermatologist (a skin and hair doctor). She looked at my scalp with a little magnifying light and told us it was alopecia areata. She explained that my immune system, which is supposed to fight germs, was getting confused and bothering my hair roots. The most important thing she said was: "This is not your fault, it\'s not contagious, and your hair roots are still alive."',
      feeling: 'I was relieved it had a name, and scared because nobody could promise when it would stop.'
    },
    {
      icon: '🌧️',
      title: 'The hard days',
      age: 'When it spread',
      text: 'The spots got bigger and joined together. Hair came out on my pillow and in the shower. Some kids at school stared, and one kid pulled my hat off at recess. I started faking stomach aches so I could stay home. I didn\'t want to look in the mirror, and I stopped wanting to go to my friend\'s birthday parties.',
      feeling: 'I felt angry and embarrassed. Sometimes I cried in the bathroom so nobody would see.'
    },
    {
      icon: '💊',
      title: 'Trying treatments',
      age: 'The rollercoaster',
      text: 'We tried creams, then shots in my scalp (they stung, but only for a second). Some hair came back fuzzy and white at first, then darker. Then a new patch showed up somewhere else. My doctor called it a rollercoaster, and that\'s exactly what it felt like. We learned that treatments can help, but nothing works the same for everyone, and that\'s okay.',
      feeling: 'Every time hair grew I got excited. Every time it fell out again I felt crushed. I learned to celebrate small wins.'
    },
    {
      icon: '🧢',
      title: 'Finding my people',
      age: 'Not alone anymore',
      text: 'My parents found a support group, and for the first time I met kids who looked like me. One girl wore a bright pink wig, one boy was totally bald and played goalie. Nobody stared. We just played. I learned that some kids wear wigs, some wear hats, and some go bald. All of those are good choices.',
      feeling: 'I felt like I could finally breathe. These kids got it without me having to explain.'
    },
    {
      icon: '🏫',
      title: 'Standing up at school',
      age: 'Telling my class',
      text: 'With my teacher\'s help, I did a short presentation about alopecia for my class. I explained it\'s not contagious and that I\'m still the same me. Kids asked questions like "Does it hurt?" (no) and "Can you still play soccer?" (yes!). My school also let me wear a hat in class. After that, most of the staring stopped, and a few kids even stuck up for me.',
      feeling: 'I was so nervous my hands shook. After, I felt ten feet tall.'
    },
    {
      icon: '🌱',
      title: 'Where I am now',
      age: 'Still going',
      text: 'My alopecia still comes and goes. Some months I have lots of hair, some months I don\'t. There are still bad days, like when a new spot shows up before picture day, or when someone makes a joke. But I have tools now: people to talk to, comebacks ready, a favorite hat, and a family that has my back. Alopecia is part of my story, but it isn\'t the whole story.',
      feeling: 'I\'m not "brave all the time." I\'m just me, and that\'s enough.'
    }
  ],
  lessons: [
    'It\'s not your fault, and it\'s not contagious.',
    'Your feelings, all of them, are allowed.',
    'Telling a trusted grown-up makes the heavy stuff lighter.',
    'Wigs, hats, scarves, or bald: you get to choose, and you can change your mind.',
    'Finding other kids with alopecia changes everything.'
  ],
  // Short dated posts Emaad adds from the story editor: { date: 'YYYY-MM-DD', mood: '🙂', text: '...' }
  updates: [],
  message: 'If you just found your first spot, I want you to know it gets easier. Not because your hair does what you want, but because you get stronger, and you find your people. — Emaad'
};

/* Learn topics: each has a kid and teen version. */
IMMY.learn = [
  {
    id: 'what-is-it',
    icon: '🤔',
    tint: 'brand',
    title: 'What is alopecia?',
    kid: [
      'Alopecia (say it: al-oh-PEE-sha) is a word that means hair loss.',
      'The most common kind for kids is called alopecia areata. Your body has a team of tiny defenders called the immune system. Their job is to fight germs. With alopecia areata, the defenders get mixed up and bother your hair roots (called follicles) by mistake.',
      'When that happens, hair falls out, often in round, smooth patches. The good news is that your hair roots are still alive, so hair can grow back.',
      'It doesn\'t hurt, you can\'t catch it from someone, and you can\'t give it to anyone.'
    ],
    teen: [
      'Alopecia is the general medical term for hair loss. Alopecia areata (AA) is an autoimmune condition: your immune system, specifically T-cells, targets hair follicles, which pushes them into a resting state so hair stops growing and falls out.',
      'Crucially, the follicles are not destroyed. That\'s why regrowth is possible, even after years of hair loss, and why treatments that calm the immune response can work.',
      'AA affects about 2% of people at some point in their lives. Many first notice it in childhood or their teens. It\'s not contagious, it\'s not caused by stress alone, and it\'s not caused by anything you ate, did, or washed your hair with.',
      'Genetics play a role. Some people with AA have relatives with AA or other autoimmune conditions like thyroid disease, eczema, or allergies.'
    ]
  },
  {
    id: 'types',
    icon: '🧩',
    tint: 'pink',
    title: 'The different types',
    kid: [
      'Patchy: one or more round bald spots. This is the most common kind.',
      'Totalis: all the hair on your head falls out.',
      'Universalis: hair everywhere falls out, including eyebrows and eyelashes.',
      'Some kids also get tiny dents or ridges in their fingernails. That\'s part of it too.',
      'Alopecia can change over time. It might move from one type to another, or go away and come back.'
    ],
    teen: [
      'Patchy alopecia areata: one or more coin-sized patches. Most common, and many patchy cases regrow within a year, sometimes without treatment.',
      'Alopecia totalis (AT): complete loss of scalp hair.',
      'Alopecia universalis (AU): loss of all body hair, including brows, lashes, and body hair.',
      'Ophiasis: a band of hair loss along the sides and back of the scalp. It can be harder to treat.',
      'Diffuse AA: sudden thinning all over rather than patches, which can look like other types of hair loss.',
      'Nail changes such as pitting (tiny dents) or ridges happen in a meaningful number of people with AA.',
      'Other conditions also cause hair loss in young people: traction alopecia (tight hairstyles), telogen effluvium (shedding after illness or stress), tinea capitis (a fungal infection, very treatable), and trichotillomania (a hair-pulling disorder, also treatable). A dermatologist can tell them apart.'
    ]
  },
  {
    id: 'myths',
    icon: '🚫',
    tint: 'sun',
    title: 'Myths vs. facts',
    kid: [
      'MYTH: You can catch alopecia. FACT: Nope! It\'s not contagious at all.',
      'MYTH: It happened because you did something wrong. FACT: Nothing you did caused it.',
      'MYTH: Kids with alopecia are sick. FACT: Most kids with alopecia are healthy and can do everything other kids do.',
      'MYTH: Hair will never come back. FACT: Hair roots stay alive, so hair can grow back.',
      'MYTH: Shampoo or hats cause it. FACT: They don\'t. Wear all the hats you want!'
    ],
    teen: [
      'MYTH: It\'s contagious. FACT: AA is autoimmune, not an infection. Zero risk to others.',
      'MYTH: It\'s caused by stress. FACT: Stress may trigger a flare in some people, but it doesn\'t cause AA. Don\'t let anyone blame you for "stressing too much."',
      'MYTH: It\'s a sign of a serious illness. FACT: Most people with AA are otherwise healthy, though doctors may check thyroid function and vitamin levels.',
      'MYTH: Supplements, oils, or special shampoos cure it. FACT: No product has been proven to cure AA. Be skeptical of anything sold online with big promises.',
      'MYTH: Only adults or only girls get it. FACT: AA affects all ages, genders, and ethnicities.',
      'MYTH: Once hair is gone for years, it\'s permanent. FACT: Follicles remain alive. Regrowth after long periods has been documented, especially with newer treatments.'
    ]
  },
  {
    id: 'feelings',
    icon: '💜',
    tint: 'mint',
    title: 'Big feelings are normal',
    kid: [
      'You might feel sad, mad, scared, embarrassed, or even nothing at all. All of those feelings are okay.',
      'Try naming your feeling: "I feel ___ because ___." Saying it out loud makes it smaller.',
      'Calm-down trick: breathe in for 4, hold for 4, breathe out for 4. Do it 4 times.',
      'Draw it, write it, or tell a grown-up you trust. You don\'t have to carry big feelings alone.',
      'If you ever feel like you don\'t want to be here anymore, tell a grown-up right away, or call or text 988.'
    ],
    teen: [
      'Hair is tied up with identity, especially as a teen. Grief, anxiety, anger, and self-consciousness are common and valid responses. Research shows people with AA have higher rates of anxiety and depression, which is a reason to take your mental health seriously, not a reason to feel broken.',
      'Grief isn\'t linear. You might feel fine for weeks, then get hit hard by a photo, a haircut appointment, or a comment.',
      'Things that help: talking to a counselor or therapist (ask your doctor for a referral), connecting with others who have AA, limiting social media that makes you feel worse, and moving your body.',
      'You don\'t owe anyone an explanation of your hair, and you don\'t have to "be inspiring." You can just live.',
      'If you\'re having thoughts of self-harm or suicide, call or text 988 (Suicide & Crisis Lifeline) or text HOME to 741741. You matter.'
    ]
  },
  {
    id: 'doctor',
    icon: '🩺',
    tint: 'sky',
    title: 'Going to the doctor',
    kid: [
      'A dermatologist is a doctor for skin, hair, and nails. They\'re the expert for alopecia.',
      'They might look at your scalp with a special light, ask questions, and sometimes do a blood test (just a quick pinch).',
      'You can ask questions too! It\'s your body.',
      'Good questions to ask: "Will my hair grow back?", "Does this treatment hurt?", "Can I still swim and play sports?"'
    ],
    teen: [
      'A board-certified dermatologist, ideally a pediatric dermatologist, is the right specialist. Diagnosis is usually clinical (looking at the scalp, sometimes with a dermatoscope). Bloodwork may check thyroid, vitamin D, iron, or other autoimmune markers. A scalp biopsy is occasionally done.',
      'Questions worth asking: What type and severity is my AA (doctors often use the SALT score, which estimates % scalp hair loss)? What are my treatment options at my age? What are the side effects, and what monitoring is needed? What happens if I stop? Can you write a letter of medical necessity for a wig?',
      'You\'re allowed to have opinions about your treatment, including choosing not to treat. Ask for time alone with your doctor if there\'s something you want to discuss privately.',
      'Keep a photo log of your scalp every few weeks. It helps your doctor see changes.'
    ]
  },
  {
    id: 'self-care',
    icon: '🧴',
    tint: 'pink',
    title: 'Taking care of your scalp & style',
    kid: [
      'Bald skin can get sunburned! Use sunscreen or a hat when you\'re outside.',
      'In cold weather, a cozy beanie keeps your head warm.',
      'If you lose eyebrows or eyelashes, sunglasses can keep dust out of your eyes.',
      'Wigs, hats, bandanas, scarves, or going bald are ALL great choices. You can switch any day you want.'
    ],
    teen: [
      'Scalp care: SPF 30+ daily on exposed skin, gentle cleansers, and moisturizer for dryness. Hats with UPF ratings are great for summer.',
      'Wigs: synthetic wigs are cheaper and easy-care. Human-hair wigs look more natural but cost more. Vacuum-fit and silicone-base wigs stay put for sports. Many nonprofits provide free wigs to kids and teens (see the Money Help section).',
      'Brows & lashes: brow pencils, powders, stencils, and temporary tattoos are easy to try. Microblading and lash extensions should only be done with a parent\'s okay and a licensed pro, and may not be allowed under 18 in your state.',
      'Bald and bold is a valid style. Some teens find it freeing to stop hiding.',
      'Wig & hat tips for school: ask about a dress-code exception (often done through a 504 plan or a doctor\'s note).'
    ]
  }
];

IMMY.quiz = [
  { q: 'Can you catch alopecia areata from a friend?', a: ['Yes, by sharing hats', 'No, it\'s not contagious', 'Only if you touch their head'], correct: 1, why: 'Alopecia areata is an autoimmune condition, not an infection. You can\'t catch it or spread it.' },
  { q: 'What part of the body gets mixed up in alopecia areata?', a: ['The immune system', 'The stomach', 'The bones'], correct: 0, why: 'The immune system, your body\'s germ-fighting team, mistakenly targets hair roots.' },
  { q: 'Can hair grow back?', a: ['Never', 'Yes, because hair roots stay alive', 'Only if you shave it'], correct: 1, why: 'Hair follicles aren\'t destroyed, so regrowth is possible, sometimes on its own and sometimes with treatment.' },
  { q: 'Which of these is a good choice for someone with alopecia?', a: ['Wearing a wig', 'Wearing a hat', 'Going bald', 'All of them!'], correct: 3, why: 'There\'s no "right" way to have alopecia. You choose what makes you comfortable.' },
  { q: 'Did you cause your alopecia?', a: ['Yes, from stress', 'Yes, from bad shampoo', 'No, it\'s not your fault'], correct: 2, why: 'Nothing you did caused it. Genetics and the immune system are the main players.' }
];

/* Treatments – keep in sync with current FDA labels. */
IMMY.treatments = {
  intro: 'There is no one "cure" for alopecia areata yet, but there are treatments that can help hair grow back. What works depends on your age, how much hair is affected, and what you and your doctor decide together. Hair often grows back on its own too, especially with small patches.',
  disclaimer: 'This is general information, not medical advice. Always talk with your dermatologist before starting, stopping, or changing any treatment.',
  groups: [
    {
      title: 'Wait and watch',
      icon: '⏳',
      items: [
        { name: 'Watchful waiting', ages: 'All ages', kind: 'No medicine', desc: 'For small patches, many doctors suggest waiting a few months. A lot of patchy alopecia regrows on its own within a year.', note: 'A totally valid choice. Many kids and families choose this.' }
      ]
    },
    {
      title: 'Treatments on the skin',
      icon: '🧴',
      items: [
        { name: 'Topical corticosteroids (steroid creams, foams, or solutions)', ages: 'Kids & teens', kind: 'Prescription', desc: 'A medicine you rub on the patches to calm the immune reaction. Often the first thing tried for kids because it\'s painless.', note: 'Can thin the skin if overused. Follow your doctor\'s schedule.' },
        { name: 'Topical minoxidil', ages: 'Kids & teens (often off-label in kids)', kind: 'Over the counter', desc: 'A liquid or foam that helps hair grow. It doesn\'t stop the immune attack, so it\'s usually used with other treatments.', note: 'Ask your doctor before using it on a child.' },
        { name: 'Anthralin', ages: 'Kids & teens', kind: 'Prescription', desc: 'A cream left on for a short time then washed off. It creates mild irritation that may distract the immune system.', note: 'Can stain skin, clothes, and towels brownish-purple.' },
        { name: 'Contact immunotherapy (DPCP or SADBE)', ages: 'Usually older kids, teens & adults', kind: 'Done at the doctor\'s office', desc: 'A doctor paints a chemical on the scalp weekly to cause a mild, itchy rash on purpose. This can redirect the immune system away from hair roots.', note: 'Takes months. Only offered at some clinics.' }
      ]
    },
    {
      title: 'Shots',
      icon: '💉',
      items: [
        { name: 'Corticosteroid injections (intralesional)', ages: 'Usually ~10+ and teens', kind: 'Done at the doctor\'s office', desc: 'Small shots of steroid medicine right into the patches, about every 4–6 weeks. One of the most effective options for patchy alopecia.', note: 'Stings briefly. Numbing cream can help. Not ideal for large areas.' }
      ]
    },
    {
      title: 'Pills (for more severe alopecia)',
      icon: '💊',
      items: [
        { name: 'Ritlecitinib (Litfulo)', ages: 'FDA-approved for ages 12+', kind: 'Prescription JAK inhibitor', desc: 'A once-daily pill approved in 2023 for severe alopecia areata in teens 12 and older and adults. It blocks signals the immune system uses to attack hair follicles. It was the first FDA-approved treatment for teens with AA.', note: 'Needs bloodwork and monitoring. Has a boxed warning about serious infections and other risks. Hair may fall out again if stopped.' },
        { name: 'Baricitinib (Olumiant)', ages: 'FDA-approved for adults 18+', kind: 'Prescription JAK inhibitor', desc: 'A once-daily pill approved in 2022 for severe AA in adults.', note: 'Not approved for kids or teens. Some doctors may discuss it off-label in special cases.' },
        { name: 'Deuruxolitinib (Leqselvi)', ages: 'FDA-approved for adults 18+', kind: 'Prescription JAK inhibitor', desc: 'A twice-daily pill approved in 2024 for severe AA in adults.', note: 'Not approved for kids or teens.' },
        { name: 'Other pills used off-label', ages: 'Case by case', kind: 'Prescription', desc: 'Doctors sometimes use short courses of oral steroids, low-dose oral minoxidil, or other immune medicines.', note: 'Off-label means it\'s not FDA-approved for alopecia. Discuss risks carefully.' }
      ]
    },
    {
      title: 'Looking & feeling your best',
      icon: '✨',
      items: [
        { name: 'Wigs & hairpieces', ages: 'All ages', kind: 'Cosmetic', desc: 'From playful colors to natural styles. Many charities give free wigs to kids (see Money Help).', note: 'Ask your doctor for a prescription for a "cranial prosthesis." It may help with insurance or taxes.' },
        { name: 'Hats, scarves & bandanas', ages: 'All ages', kind: 'Cosmetic', desc: 'Easy, fun, and great for sun protection.', note: 'Schools can make dress-code exceptions.' },
        { name: 'Counseling & support groups', ages: 'All ages', kind: 'Emotional care', desc: 'Talking with a counselor or other kids with alopecia is a treatment for your feelings, and it really helps.', note: 'Check the Help tab for groups in your state.' }
      ]
    }
  ],
  questions: [
    'What type of alopecia do I have, and how severe is it?',
    'What are my treatment options at my age?',
    'How long until we know if it\'s working?',
    'What side effects should I watch for?',
    'Will I need blood tests?',
    'What happens if I stop the treatment?',
    'Is it okay if I choose not to treat right now?',
    'Can you write a prescription or letter for a wig (cranial prosthesis)?',
    'Can you write a note for school accommodations?'
  ]
};

/* Journey phases */
IMMY.phases = [
  {
    id: 'noticed',
    num: 1,
    icon: '🔍',
    tint: 'sky',
    title: 'Just noticed / just diagnosed',
    short: 'Finding the first spot and getting answers.',
    feels: 'Confused, worried, maybe scared. Lots of questions with not many answers yet.',
    kidTips: [
      'Tell a grown-up you trust. You don\'t have to figure this out alone.',
      'Remember: it\'s not your fault and it\'s not contagious.',
      'Write down your questions for the doctor.',
      'Check out "Read my Story" on the home page. That kid felt the same way at the start.'
    ],
    teenTips: [
      'See a dermatologist (ideally pediatric) to confirm the diagnosis and rule out other causes.',
      'Start a photo log so you and your doctor can track changes.',
      'Decide who you want to tell and when. It\'s your information.',
      'Avoid doom-scrolling. Stick to trusted sources like NAAF and the AAD.'
    ],
    parents: [
      'Stay calm. Kids read your reaction. "We\'ll figure this out together" goes a long way.',
      'Book a dermatologist appointment and ask about pediatric dermatology.',
      'Avoid blame (stress, food, products). The cause is autoimmune.',
      'Connect with NAAF or the Children\'s Alopecia Project for parent resources.'
    ],
    script: '"I have something called alopecia. It makes some of my hair fall out. It doesn\'t hurt and you can\'t catch it."'
  },
  {
    id: 'changing',
    num: 2,
    icon: '🌧️',
    tint: 'pink',
    title: 'Hair is changing',
    short: 'When hair loss is active or spreading.',
    feels: 'Sad, angry, embarrassed, or grieving. Seeing hair on your pillow or in the shower can be really hard.',
    kidTips: [
      'It\'s okay to cry or feel mad. Feelings are allowed.',
      'Pick a fun hat, scarf, or bandana. It\'s like choosing your look for the day!',
      'Think of a few things you love about yourself that have nothing to do with hair.',
      'Have a plan for if someone asks about your hair (see the script below).'
    ],
    teenTips: [
      'Some people choose to shave their head to take control of the process. That\'s a valid option, but there\'s no rush.',
      'Explore wigs, toppers, and hats. Try a few before deciding.',
      'Talk to a counselor if you\'re struggling with sleep, school, or mood.',
      'Mute or unfollow accounts that make you feel worse. Follow alopecia creators who make you feel seen.'
    ],
    parents: [
      'Let your child lead on how they want to handle appearance.',
      'Watch for school avoidance, withdrawal, or mood changes, and get counseling support early.',
      'Look into free wig programs (see Money Help). Many have waiting lists, so apply early.',
      'Talk to the school about a hat waiver and an anti-bullying plan.'
    ],
    script: '"Yep, my hair falls out sometimes because of a condition called alopecia. I\'m totally fine. Want to keep playing?"'
  },
  {
    id: 'treating',
    num: 3,
    icon: '💊',
    tint: 'sun',
    title: 'Trying treatments',
    short: 'Working with your doctor on options.',
    feels: 'Hopeful, impatient, nervous about shots or side effects.',
    kidTips: [
      'Ask your doctor what each treatment will feel like.',
      'For shots: bring a squishy toy, use numbing cream, and plan a reward after.',
      'Treatments take time, sometimes months. Be patient with your hair and yourself.',
      'Keep a sticker chart for creams or pills.'
    ],
    teenTips: [
      'Understand the trade-offs: how well it works, side effects, monitoring, and what happens if you stop.',
      'If you\'re 12+ with severe AA, ask whether ritlecitinib (Litfulo) is right for you.',
      'Check insurance coverage early. Prior authorization is common for JAK inhibitors.',
      'Choosing NOT to treat is a valid decision too.'
    ],
    parents: [
      'Ask about prior authorization and manufacturer co-pay programs before starting newer medicines.',
      'Keep a simple log of treatments, dates, and photos.',
      'Prepare your child for what each treatment involves. Surprises make it harder.',
      'See Money Help for assistance programs.'
    ],
    script: '"I\'m trying a treatment from my doctor. Sometimes it works, sometimes it doesn\'t. It\'s kind of like an experiment!"'
  },
  {
    id: 'rollercoaster',
    num: 4,
    icon: '🎢',
    tint: 'brand',
    title: 'The regrowth & relapse rollercoaster',
    short: 'Hair grows back, then maybe falls out again.',
    feels: 'Excited when hair grows, crushed when it falls out again. It\'s exhausting.',
    kidTips: [
      'Celebrate small wins, like fuzzy hair or a lash coming back!',
      'If hair falls out again, it doesn\'t mean you failed.',
      'Talk about it with your support group. They understand the ups and downs.',
      'Remember: you are the same awesome you, hair or no hair.'
    ],
    teenTips: [
      'Regrowth may come in white or lighter first. This is normal.',
      'Relapses are common with AA. Try not to tie your self-worth to your hair count.',
      'Have a "bad day" plan: a person to text, a playlist, a go-to hat.',
      'Track patterns (seasons, illness, stress) to share with your doctor.'
    ],
    parents: [
      'Model steady reactions to both regrowth and loss so neither feels like a pass/fail test.',
      'Celebrate who your child is, not how much hair they have.',
      'Keep emotional support in place even during "good hair" months.'
    ],
    script: '"Some of my hair grew back! It might fall out again, and that\'s okay too."'
  },
  {
    id: 'thriving',
    num: 5,
    icon: '🌈',
    tint: 'mint',
    title: 'Living proud',
    short: 'Owning your story, your way.',
    feels: 'More confident, more peaceful. Bad days still happen, but they don\'t run your life.',
    kidTips: [
      'Teach your class about alopecia, like the kid in "Read my Story" did!',
      'Be a buddy to a kid who just got diagnosed.',
      'Go to an alopecia camp or event.',
      'Make art, a video, or a poster about what alopecia means to you.'
    ],
    teenTips: [
      'Become a mentor or ambassador with NAAF or the Children\'s Alopecia Project.',
      'Advocate: share your story, support wig-coverage laws, raise awareness in September (Alopecia Awareness Month).',
      'Help moderate or welcome new members in the AloCrew community.',
      'Your experience is valuable. You might help someone more than you know.'
    ],
    parents: [
      'Encourage leadership opportunities when your child is ready, but don\'t push.',
      'Connect with legislators about wig coverage and treatment access.',
      'Mentor newly diagnosed families.'
    ],
    script: '"I have alopecia. It\'s part of me, and I\'m proud of who I am."'
  }
];

/* Everyday life situations */
IMMY.life = [
  { id: 'school', icon: '🏫', title: 'School', tips: [
    'Ask about a 504 plan for accommodations like wearing a hat, sitting away from vents, or leaving class if upset.',
    'Consider a class presentation (with a teacher\'s help) to answer questions once and for all.',
    'Picture day: wear what makes you comfortable. Retakes are an option.',
    'NAAF has free materials for teachers and school nurses.'
  ]},
  { id: 'bullying', icon: '🛡️', title: 'Teasing & bullying', tips: [
    'Bullying is never okay and never your fault. Tell a trusted adult every time.',
    'Practice a short comeback: "It\'s a medical thing. It doesn\'t bother me, so it shouldn\'t bother you."',
    'Walk away and find your people. Bullies want a reaction.',
    'Parents: document incidents in writing and ask the school about its anti-bullying policy.',
    'Pulling off someone\'s hat or wig is a serious violation. Schools should treat it that way.'
  ]},
  { id: 'sports', icon: '⚽', title: 'Sports & swimming', tips: [
    'You can play any sport! Alopecia doesn\'t affect your strength or skill.',
    'Wear sunscreen and a hat or swim cap outdoors.',
    'Lost eyelashes? Sports goggles or sunglasses keep sweat and dust out.',
    'Some wigs are made for activity. Or go bald and feel the breeze!'
  ]},
  { id: 'friends', icon: '🧑‍🤝‍🧑', title: 'Friends & sleepovers', tips: [
    'You decide who to tell and how much.',
    'Bring a sleep cap or soft beanie to sleepovers if that feels better.',
    'Good friends care about you, not your hair.',
    'Teens: dating and crushes might feel scary. The right person will like you for you. You can share about alopecia when you\'re ready.'
  ]},
  { id: 'online', icon: '📱', title: 'Social media & photos', tips: [
    'Filters and comparison can hurt. Notice how apps make you feel.',
    'Follow alopecia creators who make you feel seen.',
    'Never share your address, school, or full name online.',
    'Block and report mean comments. You don\'t owe anyone a reply.'
  ]},
  { id: 'growing-up', icon: '🎓', title: 'Growing up (older teens)', tips: [
    'Driver\'s license and ID photos: you can wear a medical head covering in many states. Check your DMV\'s rules.',
    'Job interviews: you don\'t have to disclose alopecia. Hair-related discrimination protections vary by state.',
    'College: disability services offices can help with accommodations if needed.',
    'Moving to adult care: around 18, talk to your doctor about adult-approved treatment options.'
  ]}
];
