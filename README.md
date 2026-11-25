# AloCrew – Alopecia Support for Kids & Teens

An installable web app (PWA) that helps kids and teens with alopecia **learn**, **find help in their state**, **get financial help**, and **connect** with others through moderated group chats, forums, and local meetups.

## Run it

No build step. From this folder:

```powershell
python -m http.server 8080
```

Then open http://localhost:8080. On a phone, use "Add to Home Screen" to install it.

## What's inside

| Area | Where | Notes |
|---|---|---|
| Emaad's story | `js/data/content.js` → `IMMY.story` | **Draft.** Emaad and his family should rewrite it in his words and approve it before launch. |
| Learn (Kid / Teen mode) | `IMMY.learn`, `IMMY.quiz` | Every topic has a simple kid version and a more detailed teen version. Switch with the button at the top. |
| Treatments | `IMMY.treatments` | Covers FDA approvals as of Nov 2026: Litfulo (ritlecitinib) for ages 12+, Olumiant and Leqselvi for adults 18+. |
| Journey phases | `IMMY.phases`, `IMMY.life` | 5 phases (just diagnosed, active loss, treating, rollercoaster, living proud), plus school, bullying, sports, friends, online, and growing up. |
| State help | `js/data/states.js` | All 50 states + DC. Links into state-filtered directories (NAAF groups, Family-to-Family centers, Title V, Medicaid/CHIP, Parent Centers, P&A, insurance depts, 211), plus wig-law notes. Add verified local groups in `IMMY.stateLocalGroups`. |
| Money help & grants | `js/data/money.js` | Government coverage, IRS / HSA / FSA, free wig charities, drug assistance, camps. |
| Community | `js/community.js`, `js/safety.js` | Age-separated group chats, forum topics, state rooms, meetups with RSVP, hearts, reporting, crisis detection (988). |

| AloCrew for Schools | `js/data/schools.js`, `js/views/schools.js` | Teacher & nurse guides, sample 504 accommodations, anti-bullying plan, Hat Day kit, 4 SEL lessons (K–2, 3–5, 6–8, 9–12), AloCrew-Friendly School pledge. All printable. |
| Ask a Dermatologist | `js/data/doctors.js`, `js/views/doctors.js` | Q&A library, advisory board, doctor directory, "Reviewed by" badges, and a printable clinic flyer with a QR code. |
| Letter templates | `js/data/letters.js`, `js/views/letters.js` | Wig prescription (cranial prosthesis), insurance appeal, 504 request, head-covering exception, and a "meet my child" letter for teachers. Typed info stays on the device. |
| Hair & mood tracker | `js/tracker.js`, `js/views/tracker.js` | Private check-ins with photos (IndexedDB, on-device only), a chart, and a printable summary for doctor visits. |
| Partner pitches | `js/views/partners.js` | One-page, printable pitches: `#/partner/doctors` and `#/partner/schools`. |

## Spanish (Español)

The 🌐 button in the top bar switches between English and Spanish. Spanish is picked automatically when the phone or browser is set to Spanish.

| What | Where |
|---|---|
| Content (story, learn, treatments, journey) | `js/i18n/es-data.js` |
| Help, money, schools, doctors, letters, community rooms | `js/i18n/es-data-help.js` |
| Buttons, headings, labels, messages | `js/i18n/es-ui.js` |
| Engine | `js/i18n/i18n.js` |

- Views stay in English. The engine translates interface text on screen using `es-ui.js`. Chat messages, posts and letters are marked `ugc` and are never translated.
- **Adding new interface text:** switch to Spanish, open the screens, and run `IMMY.i18n.missing()` in the browser console to list anything without a translation.
- **Letters:** families fill in the form in Spanish, but the letter is created in **English by default**, because most insurers and U.S. schools require English. A switch lets them create it in Spanish instead.
- Spanish crisis help points to 988 (call and press 2, or text AYUDA to 988). Spanish links are used where they exist (InsureKidsNow, CuidadoDeSalud.gov, NAAF Spanish brochures). English-only links are marked "(en inglés)".
- Kids and teens are addressed as "tú"; parents, schools and doctors as "usted".
- **Before launch:** have a native Spanish speaker and a medical reviewer check the translations.

## Settings (`js/config.js`)

- `appUrl`: your public web address once deployed. The flyer QR code uses it.
- `contactEmail`: where doctors and schools reach you. This turns on the "Get in touch" buttons and pledge emails.

## Adding doctors

1. Verify their license at the [NPI Registry](https://npiregistry.cms.hhs.gov/) and with their state medical board.
2. Get written permission to show their name.
3. Add them to `IMMY.doctors.advisors`, then add entries to `IMMY.doctors.reviews` for the pages they reviewed. The "Reviewed by" badge then appears on those pages automatically.
4. Clinics that opt in go in `IMMY.doctors.directory`.

## Logo

- `assets/icon.svg`: the app icon, "Balloon crew". It's three friends with different skin tones rising together in a hot-air balloon. It's used for the browser tab, the header, the phone home-screen icon and the flyer.
- `assets/logo-wordmark.svg`: the icon with "AloCrew" and the tagline, for print, letterhead and partners.
- `design/logo-round2.html`: the chosen logo at every size, plus the round-2 concepts (kite, paper plane). `design/logo-options.html` has the round-1 concepts.

## Read my Story

- The story is titled **"Read my Story."** Emaad's name appears only once on the whole site: the "— Emaad" signature at the end of his story (`message` in `IMMY.story`). Don't add his name anywhere else.
- Emaad updates it himself: **Read my Story → ✏️ Update my story**. He enters the editor PIN (`storyEditPin` in `js/config.js`, **change it**). He can post short dated updates, edit, add or reorder chapters, and change his message.
- Edits save on his device right away. **Publish → Download story file** creates `story.json`. Put it in `data/` and re-deploy (see `data/README.md`). Once there's an online server, this becomes one tap.
- The editor warns before saving anything that looks like a phone number, address or link.

## Community safeguards (automatic)

All rules are in `js/safety.js`. Text is normalized first: lowercased, accents removed, l33t-speak undone (st00pid → stupid) and s.p.a.c.e.d letters joined.

| Result | What triggers it |
|---|---|
| ⛔ **Blocked** | Personal info (phone, email, address, social handles, other apps); outside links, hidden links ("site dot com", `[.]`) and link shorteners (trusted sites like naaf.org are allowed, but no links in kid rooms); unsafe contact (age, school, location, photos, "our secret", meeting alone), which also alerts moderators 🚨; insults aimed at someone, slurs, threats; duplicate posts; more than 5 posts a minute |
| ⏳ **Held for review** | Miracle-cure or "guaranteed regrowth" claims; requests for money, gift cards, crypto or payment apps; ads, promo codes, "follow me"; unverified "I'm a doctor or moderator" claims; every new meetup; anything flagged in a kids room; posts reported by 3 or more people |
| 👀 **Flagged** | Possibly unkind words not aimed at anyone ("I feel ugly today"); ALL CAPS; emoji floods; repeated words; any reported post |
| ⏸️ **Paused** | 3 blocked posts in 24 hours pauses posting for 15 minutes; moderators can pause a user for 24 hours |
| 🏷️ **Nicknames** | Can't look like staff, doctors or moderators, or include contact info or insults |

Writers see their own held posts marked "⏳ Waiting for a moderator". Nobody else sees them.

**Moderator queue:** Community → your profile → enter the moderator PIN (`modPin` in `js/config.js`) → **Review queue**. It has tabs for Needs review, Blocked attempts and What's checked, with Approve, Remove, and Remove & pause 24h buttons. This PIN is for **demo only**. In production, moderators need real server accounts, an audit log, and a written policy for escalating child-safety reports (for example, to the NCMEC CyberTipline).

## Community safety design

- **Age-separated rooms:** kids (8–12), teens (13–17), and grown-ups (parents and adults) never share rooms. Moderators are the only exception.
- **No private messages.**
- **Automatic blocking** of phone numbers, emails, addresses, social handles, outside links, "what school / send a pic"-type questions, and unkind words.
- **Crisis detection:** self-harm language opens a 988 / Crisis Text Line support screen.
- **Meetups:** only parents and adults can host them. They must be in public places, kids attend with a guardian, and moderators review each one.
- **Kids under 13** need parental consent (COPPA).

## ⚠️ Before real users join (important)

The community currently runs in **demo mode**: messages are saved only in the browser on that device. Before launch:

1. **Backend:** move the community to a server (schema in `docs/backend-schema.sql`, Supabase/Postgres suggested). Use realtime for chat and Row Level Security for the age rules.
2. **COPPA compliance:** under-13 users require *verifiable* parental consent, a privacy policy, and data-deletion on request. Get a lawyer's review.
3. **Moderation:** have trained, background-checked human moderators, pre-moderation for kid rooms, and an AI moderation API on the server. The client-side filter can be bypassed.
4. **Medical review:** have a pediatric dermatologist review the Learn and Treatment content.
5. **Re-verify resources:** check every link and program at least once a year. Contact NAAF / CAP about partnering for local group data.
6. **Emaad's story:** get final approval from Emaad and his family.
