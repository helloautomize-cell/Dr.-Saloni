/**
 * Builds /llms.txt and /llms-full.txt for language models and answer engines.
 * Both documents are generated from the same content pipeline the pages use,
 * so they cannot drift out of sync with the site. Served by
 * app/llms.txt/route.ts and app/llms-full.txt/route.ts.
 */
import {
  getArticles,
  getLegal,
  getPage,
  getRawDoc,
  getTreatments,
  plain,
} from "@/lib/content";
import {
  GROUP_LABELS,
  TREATMENTS,
  treatmentHref,
  type TreatmentGroup,
} from "@/lib/treatments";
import { articleHref } from "@/lib/library";
import { LEGAL_LINKS } from "@/components/content/LegalPage";
import { HOURS, HOURS_SUMMARY, site } from "@/lib/site-config";

const BASE = `https://${site.domain.value}`;
const href = (p: string) => `${BASE}${p}`;

const SUMMARY =
  `Facial aesthetic surgery, non-surgical face treatments and skin, laser and hair care in Janakpuri, New Delhi, ` +
  `run by ${site.doctor.name.value}, ${site.doctor.role.value} ` +
  `(${site.doctor.qualifications.value}; ${site.doctor.registration.value}). ` +
  "Every page is written by the doctor for patients and does not replace a consultation.";

/* ---------- text helpers ---------- */

const shortTitle = (t: string) => plain(t).replace(/\s*\|.*$/, "").trim();

/** Lowercase the first letter, for facts interpolated mid-sentence. */
const lc = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0]; // Monday first

function fmtHour(h: number) {
  const hr = Math.floor(h);
  const min = Math.round((h - hr) * 60);
  const h12 = hr % 12 === 0 ? 12 : hr % 12;
  const ap = hr >= 12 ? "pm" : "am";
  return min ? `${h12}:${String(min).padStart(2, "0")} ${ap}` : `${h12} ${ap}`;
}

const HOURS_LIST = DAY_ORDER.map(
  (d) =>
    `- ${DAY_NAMES[d]}: ${HOURS[d] ? `${fmtHour(HOURS[d][0])} to ${fmtHour(HOURS[d][1])}` : "closed"}`,
).join("\n");

/**
 * Content markdown to llms-ready markdown. Drops the leading H1 (each
 * document adds its own header), rewrites markers and notes for readers:
 * a bare confirm marker is a missing value and is removed,
 * while a noted [CONFIRM ...] is an author annotation and is removed.
 * Relative links are made absolute so the file reads correctly off-site.
 */
function cleanBody(body: string): string {
  let text = body
    .replace(/^\s*#\s+[^\n]*\n/, "")
    .replace(/^Section order matches[^\n]*$/m, "")
    .replace(/^\s*\*?Draft for lawyer review[^\n]*$/m, "")
    .replace(/^[^\n]*Dr\. Saloni to add[^\n]*sources[^\n]*$/m, "")
    .replace(/\*\*(?:Lede|Summary):\*\*\s*/g, "")
    .replace(/\[CONFIRM\]/g, "")
    .replace(/\[CONFIRM\s+[^\]]*\]/g, "");

  // Relative links and parenthesised paths become absolute URLs.
  text = text
    .replace(/\]\((\/[^)\s]+)\)/g, (_m, p: string) => `](${BASE}${p})`)
    .replace(/\((\/[a-z0-9][a-z0-9\-/]*\/)\)/g, (_m, p: string) => `(${BASE}${p})`);

  text = text
    .split("\n")
    .map((l) =>
      l.replace(/(?<=\S) {2,}/g, " ").replace(/\s+([.,;:!?])(?=\s|$)/g, "$1"),
    )
    .join("\n");

  // A "## References" section whose only entry was the removed placeholder
  // keeps a bare heading; drop the heading and let the "Reviewed by" line
  // that follows stand on its own.
  const hasEntries = (sec: string) => /^[-*] |^\d+\. |\]\(/m.test(sec);
  text = text.replace(
    /^## References\n([\s\S]*?)(?=^## |$(?![\s\S]))/m,
    (whole, sec: string) => (hasEntries(sec) ? whole : sec),
  );

  return text.replace(/\n{3,}/g, "\n\n").trim();
}

/* ---------- shared building blocks ---------- */

type DocOpts = {
  title: string;
  url: string;
  description?: string;
  meta?: string;
  body: string;
};

function doc({ title, url, description, meta, body }: DocOpts): string {
  const head = [`# ${title}`, "", `URL: ${href(url)}`];
  if (description) head.push(`Description: ${description}`);
  if (meta) head.push(meta);
  return [...head, "", body.trim()].join("\n");
}

/** Reviewer line carried on treatment and article frontmatter. */
function reviewMeta(d: { reviewer?: string; lastReviewed?: string }): string {
  return [
    d.reviewer ? `Reviewed by ${plain(d.reviewer).replace(/\s+/g, " ").trim()}` : "",
    d.lastReviewed ? `Last reviewed: ${d.lastReviewed}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

/** All treatments grouped the way the site groups them. */
function treatmentList(): string {
  const docs = new Map(getTreatments().map((t) => [t.slug, t]));
  return (Object.keys(GROUP_LABELS) as TreatmentGroup[])
    .map((g) =>
      [
        `### ${GROUP_LABELS[g]}`,
        "",
        ...TREATMENTS.filter((t) => t.group === g).map((t) => {
          const d = docs.get(t.slug);
          const desc = d ? `: ${plain(d.data.description)}` : "";
          return `- [${t.name}](${href(treatmentHref(t.slug))})${desc}`;
        }),
      ].join("\n"),
    )
    .join("\n\n");
}

function articleList(): string {
  return getArticles()
    .map(
      (a) =>
        `- [${shortTitle(a.data.title)}](${href(articleHref(a.slug))}): ${plain(a.data.description)}`,
    )
    .join("\n");
}

function legalList(): string {
  const docs = getLegal();
  return LEGAL_LINKS.map((l) => {
    const d = docs.find((x) => x.slug === l.slug);
    const desc = d ? `: ${plain(d.data.description)}` : "";
    return `- [${l.label}](${href(`/${l.slug}/`)})${desc}`;
  }).join("\n");
}

/* ---------- curated core pages ----------
 * The pages/*.md files are build specs for the components, not prose, so
 * the llms versions are written to mirror what each page actually renders.
 * Every hard fact comes from site-config. */

function homeDoc(): string {
  const d = getPage("home").data;
  return doc({
    title: site.name.value,
    url: "/",
    description: plain(d.description),
    meta: reviewMeta(d),
    body: `
A doctor led clinic in West Delhi. You are listened to, examined and given a plan you understand before anything begins.

## What we offer

Facial aesthetic surgery (rhinoplasty, revision rhinoplasty, face lift, blepharoplasty, otoplasty, brow lift, lip lift, fat grafting, dimple creation, chin augmentation), non-surgical face treatments (Botox, dermal fillers, thread lifts), and skin, laser and hair care. The full list is under Treatments in this file.

## The doctor

${site.doctor.name.value} is an ENT, rhinoplasty and facial aesthetic surgeon (${site.doctor.qualifications.value}). ${site.doctor.experience.value}. She performs every surgery herself. Surgeries are done under general or local anaesthesia, usually with a one-day stay. She believes a treatment should follow a diagnosis, not a trend.

## Your first visit

1. Book: choose a time online, by call or on WhatsApp.
2. Arrive: Room 1, A2/108, Janakpuri; reception checks you in.
3. Check: ${site.doctor.name.value} listens, examines your skin or scalp and may use a dermatoscope.
4. Plan: you hear the options, risks and costs before you decide.
5. Follow up: reviews are planned only if needed.

A first consultation usually takes ${site.doctor.consultLength.value}.

## Questions people ask

**What can I expect at a first visit?**
A conversation, an examination and a plan. Nothing is started without your agreement.

**Do you treat men and women?**
Yes.

**Will I get the same advice online?**
No. Skin and hair problems need a physical examination, so we do not advise on cases over chat.

**How long does a first consultation take?**
Usually ${site.doctor.consultLength.value}.

## Visit us

${site.address.value} (inside ${site.insideOf.value}). ${HOURS_SUMMARY}. ${site.hoursNote.value}. ${site.doctor.languages.value.join(" and ")} spoken.

${site.emergency.value} The clinic is not an emergency service.
`,
  });
}

function treatmentsHubDoc(): string {
  const d = getPage("treatments-hub").data;
  return doc({
    title: "Treatments",
    url: "/treatments/",
    description: plain(d.description),
    meta: reviewMeta(d),
    body: `
Every treatment page explains what it involves, who it may suit, the risks and limits, and when to see a doctor sooner. Which one is right for you is decided at consultation. Results vary and no outcome is guaranteed.

${treatmentList()}

Not sure where to start? Book a consultation and describe your concern; the doctor will guide you.
`,
  });
}

function aboutDoc(): string {
  const d = getPage("about").data;
  return doc({
    title: shortTitle(d.title),
    url: "/dr-saloni-sinha/",
    description: plain(d.description),
    meta: reviewMeta(d),
    body: `
${site.doctor.name.value} is an ENT, rhinoplasty and facial aesthetic surgeon. She holds an MS in ENT and fellowships in rhinoplasty and in facial aesthetic surgery. She sees every patient at Aishanya herself, from the first consultation to the last follow-up, and performs every surgery herself.

## At a glance

- Experience: ${lc(site.doctor.experience.value)}
- Qualifications: ${site.doctor.qualifications.value}
- Registration: ${site.doctor.registration.value}
- Languages: ${site.doctor.languages.value.join(" and ")}

## Training and registration

Every qualification can be checked with the issuing body.

| Year | Qualification | Institution |
| --- | --- | --- |
| 2005 | MBBS | Bharati Vidyapeeth University, Pune |
| 2012 | MS, Otorhinolaryngology (ENT) | Institute of Medicine (I), Rangoon |
| 2012 | Delhi Medical Council registration | Registration no. 57646 |
| Fellowship | Fellowship in Rhinoplasty | |
| Fellowship | Fellowship in Facial Aesthetic Surgery | |
| Today | Aishanya Aesthetic Centre | Room 1, A2/108, Janakpuri, New Delhi |

## Why it matters

- She knows the structure underneath. ENT surgery is built on the anatomy of the nose, face and neck; that shapes how she thinks about any change to the face.
- Medicine before procedure. Many skin and hair concerns have a medical cause; finding it comes first, and sometimes the answer is not a procedure at all.
- A surgeon's steady hand. Every surgery, from rhinoplasty to eyelid and ear surgery, is performed by her, with clear aftercare and follow-up.

## How she works

- She asks before she looks. Your history, your worries and what you have tried shape everything that follows.
- Every option, explained. What it involves, the usual downtime, the number of visits and the cost, before anything starts.
- You decide in your own time. Take the plan home and think it over; nothing is booked on the spot unless you want it.
- The same doctor, every visit. She follows your skin from the first check to the last review.

## From Dr. Saloni

"I would rather tell you that something will not help than sell you a treatment you do not need. Good skin care starts with an honest conversation."

## What she treats

Rhinoplasty and revision rhinoplasty, face lift, blepharoplasty (eyelid surgery), otoplasty (ear reshaping), brow lift, lip lift, fat grafting, dimple creation, chin augmentation, thread lift, Botox and dermal fillers, plus skin, laser and hair care: pigmentation and melasma, acne and acne scars, laser hair reduction, hair fall, moles, tags and warts. Images on the site show models in a clinic setting, not patients. Videos are educational only; there are no patient testimonials or results videos.

Book a consultation with ${site.doctor.name.value}. Please do not share medical details in the booking form.
`,
  });
}

function visitDoc(): string {
  const d = getPage("visit").data;
  return doc({
    title: "Visit and book",
    url: "/visit/",
    description: plain(d.description),
    meta: reviewMeta(d),
    body: `
${site.address.value}, inside ${site.insideOf.value}. Plus code J3FF+22.

## Ways to book

- Call: ${site.phone.value}
- WhatsApp: ${site.whatsapp.value}
- Call back form on the page: name, phone, preferred time and your concern in one line; submitting opens WhatsApp with the message written for you. Please do not share medical details in the form.

## Hours

${HOURS_LIST}

${site.hoursNote.value}.

## Getting here

Map: ${site.mapsUrl.value}
Street parking on Major Deepak Tyagi Marg. Steps at the entrance, no lift; tell us when you book if you need help.

## What to bring

- Past prescriptions and reports, if you have them
- A list of products and medicines you use on your skin or hair
- Any previous procedures you have had done
- Come without heavy makeup if the concern is on your face

## Questions

**Do I need to book?**
Yes, so that your visit is not rushed.

**How long will the visit take?**
Usually ${site.doctor.consultLength.value}.

**Can I bring someone?**
Yes.

**What about fees?**
Shared at the consultation.

${site.emergency.value} We are not an emergency service.
`,
  });
}

function libraryDoc(): string {
  const d = getRawDoc("library", "_index").data as { description?: string };
  return doc({
    title: "Skin library",
    url: "/skin-library/",
    description: d.description,
    body: `
Short guides written by the doctor for patients. They inform, they do not replace a consultation.

${articleList()}
`,
  });
}

/* ---------- public API ---------- */

/** /llms.txt - the curated index, per the llms.txt spec. */
export function llmsIndex(): string {
  const home = getPage("home").data;
  const hub = getPage("treatments-hub").data;
  const about = getPage("about").data;
  const visit = getPage("visit").data;
  const libIndex = getRawDoc("library", "_index").data as { description?: string };

  return `${[
    `# ${site.name.value}`,
    "",
    `> ${SUMMARY}`,
    "",
    `The full text of every public page is at [llms-full.txt](${href("/llms-full.txt")}). ${site.emergency.value} The clinic is not an emergency service.`,
    "",
    "## Clinic",
    "",
    `- Doctor: ${site.doctor.name.value}, ${site.doctor.role.value}. ${site.doctor.qualifications.value}; ${site.doctor.registration.value}; ${site.doctor.experience.value}.`,
    `- Address: ${site.address.value} (inside ${site.insideOf.value}). Map: ${site.mapsUrl.value}`,
    `- Hours: ${HOURS_SUMMARY}. ${site.hoursNote.value}.`,
    `- Phone and WhatsApp: ${site.phone.value}. Email: ${site.email.value}.`,
    `- Languages: ${site.doctor.languages.value.join(" and ")}. First consultation: ${site.doctor.consultLength.value}. Appointments required; no advice on cases over chat.`,
    "",
    "## Key facts",
    "",
    `- Clinic: ${site.name.value}, Janakpuri, West Delhi (inside ${site.insideOf.value}, ${site.landmark.value})`,
    `- Doctor: ${site.doctor.name.value}, ${site.doctor.role.value}`,
    "- Surgery: rhinoplasty and revision rhinoplasty, face lift, blepharoplasty (eyelid surgery), otoplasty (ear reshaping), brow lift, lip lift, fat grafting, dimple creation, chin augmentation, earlobe repair, scar revision",
    "- Non-surgical: Botox (anti-wrinkle injections), dermal fillers, thread lifts, chemical peels, MNRF, laser hair reduction, laser toning, PRP for hair, HydraFacial and medifacials",
    "- Skin and hair concerns: pigmentation and melasma, acne and acne scars, hair fall and thinning, moles, skin tags and warts, unwanted facial hair, early signs of ageing",
    "- Every surgery and procedure is performed by the doctor herself; she sees every patient from the first visit to the last follow-up",
    "- Patients come from: Janakpuri, Vikaspuri, Uttam Nagar, Tilak Nagar, Dwarka, Rajouri Garden, Paschim Vihar and the rest of Delhi NCR",
    "- Consultation fee: shared at the time of booking",
    "",
    "## Which treatment for which concern",
    "",
    `- Nose shape, a bump, a crooked nose or blocked breathing after injury: [Rhinoplasty](${href("/treatments/rhinoplasty/")})`,
    `- An earlier nose surgery that did not turn out well: [Revision rhinoplasty](${href("/treatments/revision-rhinoplasty/")})`,
    `- Heavy or hooded eyelids, under-eye bags: [Blepharoplasty](${href("/treatments/blepharoplasty/")})`,
    `- Sagging cheeks, jowls and neck: [Face lift](${href("/treatments/face-lift/")})`,
    `- Forehead lines and crow's feet: [Botox](${href("/treatments/botox-anti-wrinkle-injections/")})`,
    `- Hollow cheeks, thin lips, volume loss: [Dermal fillers](${href("/treatments/dermal-fillers/")})`,
    `- Torn or stretched earlobe: [Earlobe repair](${href("/treatments/earlobe-repair/")})`,
    "",
    "## Words patients use (English, Hindi)",
    "",
    "- Rhinoplasty: nose job, naak ki surgery",
    "- Melasma or pigmentation: jhaiyan, chehre par daag",
    "- Acne: muhase, pimples",
    "- Hair fall: baal jhadna",
    "- Wrinkles: jhurriyan",
    "- Mole: til; wart: massa",
    "- Dark circles: aankhon ke neeche kale ghere",
    "",
    "## Pages",
    "",
    `- [Home](${href("/")}): ${plain(home.description)}`,
    `- [Treatments](${href("/treatments/")}): ${plain(hub.description)}`,
    `- [${site.doctor.name.value}](${href("/dr-saloni-sinha/")}): ${plain(about.description)}`,
    `- [Skin library](${href("/skin-library/")}): ${libIndex.description ?? ""}`,
    `- [Visit and book](${href("/visit/")}): ${plain(visit.description)}`,
    "",
    "## Treatments",
    "",
    treatmentList(),
    "",
    "## Skin library",
    "",
    articleList(),
    "",
    "## Policies",
    "",
    legalList(),
    "",
    "## Optional",
    "",
    `- [Sitemap](${href("/sitemap.xml")})`,
    `- [Instagram](${site.socials.instagram.value})`,
    `- [Facebook](${site.socials.facebook.value})`,
    `- [YouTube](${site.socials.youtube.value})`,
    `- [Google Business Profile](${site.mapsUrl.value})`,
    "- [Medical register (NMC)](https://www.nmc.org.in/information-desk/indian-medical-register/)",
    "",
    "Website powered by Automize Media Labs (https://www.automizemedialabs.com/)",
    "",
  ].join("\n")}`;
}

/** /llms-full.txt - the complete text of every public page. */
export function llmsFull(): string {
  const treatments = new Map(getTreatments().map((t) => [t.slug, t]));
  const legal = new Map(getLegal().map((l) => [l.slug, l]));

  const docs: string[] = [
    [
      `# ${site.name.value}: full site content`,
      "",
      `> ${SUMMARY}`,
      "",
      `This file contains the complete text of every public page on ${BASE}, prepared for language models and answer engines. The curated index is at ${href("/llms.txt")}.`,
      "",
      `${site.emergency.value} The clinic is not an emergency service.`,
    ].join("\n"),
    homeDoc(),
    treatmentsHubDoc(),
    ...TREATMENTS.map((t) => {
      const d = treatments.get(t.slug)!;
      return doc({
        title: shortTitle(d.data.title),
        url: d.data.url,
        description: plain(d.data.description),
        meta: reviewMeta(d.data),
        body: cleanBody(getRawDoc("treatments", t.slug).body),
      });
    }),
    aboutDoc(),
    visitDoc(),
    libraryDoc(),
    ...getArticles().map((a) =>
      doc({
        title: shortTitle(a.data.title),
        url: a.data.url,
        description: plain(a.data.description),
        meta: reviewMeta(a.data),
        body: cleanBody(getRawDoc("library", a.slug).body),
      }),
    ),
    ...LEGAL_LINKS.map((l) => {
      const d = legal.get(l.slug)!;
      return doc({
        title: l.label,
        url: `/${l.slug}/`,
        description: plain(d.data.description),
        meta: d.data.lastUpdated ? `Last updated: ${d.data.lastUpdated}` : undefined,
        body: cleanBody(getRawDoc("legal", l.slug).body),
      });
    }),
  ];

  return `${docs.join("\n\n---\n\n")}\n`;
}
