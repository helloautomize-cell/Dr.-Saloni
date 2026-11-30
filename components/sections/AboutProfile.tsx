import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/art/sprite";
import { Crumbs } from "@/components/ui/Crumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { VideoCard } from "@/components/ui/VideoFacade";
import { BookButton, GhostButton, LinkArrow } from "@/components/ui/buttons";
import { treatmentHref } from "@/lib/treatments";
import { videosForPage } from "@/lib/videos";
import { site } from "@/lib/site-config";

const path = [
  ["2005", "MBBS", "Bharati Vidyapeeth University, Pune"],
  ["2012", "MS, Otorhinolaryngology (ENT)", "Institute of Medicine (I), Rangoon"],
  ["2012", "Registered with the Delhi Medical Council", "Registration no. 57646"],
  ["Fellowship", "Fellowship in Rhinoplasty", "Surgical and functional reshaping of the nose"],
  ["Fellowship", "Fellowship in Facial Aesthetic Surgery", "Face lift, eyelid, brow, lip, ear and chin surgery"],
  ["Today", "Aishanya Aesthetic Centre", "Room 1, A2/108, Janakpuri, New Delhi"],
];

const why = [
  ["I know the structure underneath", "ENT surgery is built on the anatomy of the nose, face and neck. That shapes how I think about any change to the face."],
  ["Medicine before procedure", "Many skin and hair concerns have a medical cause. Finding it comes first, and sometimes the answer is not a procedure at all."],
  ["A surgeon's steady hand", "I perform every surgery myself, from rhinoplasty to eyelid and ear surgery, with clear aftercare and follow-up."],
];

const approach = [
  { label: "Listening", title: "I ask before I look.", copy: "Your history, your worries and what you have tried shape everything that follows.", image: "doctor/consultation-planning.webp" },
  { label: "Plain words", title: "Every option, explained.", copy: "What it involves, the usual downtime, the number of visits and the cost, before anything starts.", image: "blog/skin-library-banner.webp" },
  { label: "No pressure", title: "You decide in your own time.", copy: "Take the plan home and think it over. Nothing is booked on the spot unless you want it.", image: "textures/travertine.webp" },
  { label: "Continuity", title: "The same doctor, every visit.", copy: "No handing you on. I follow your skin from the first check to the last review.", image: "doctor/dr-saloni-dermatoscope.webp" },
];

const treatments = [
  { group: "Facial surgery", name: "Rhinoplasty", slug: "rhinoplasty", art: "t-nose" },
  { group: "Facial surgery", name: "Face lift", slug: "face-lift", art: "t-facelift" },
  { group: "Facial surgery", name: "Blepharoplasty", slug: "blepharoplasty", art: "t-eyelid" },
  { group: "Face and ageing", name: "Botox and anti-wrinkle injections", slug: "botox-anti-wrinkle-injections", img: "treatments/anti-wrinkle-injections" },
  { group: "Face and ageing", name: "Dermal fillers", slug: "dermal-fillers", img: "treatments/dermal-fillers" },
  { group: "Skin", name: "Pigmentation and melasma", slug: "pigmentation-melasma", img: "treatments/pigmentation-melasma" },
];

export function AboutProfile() {
  const videos = videosForPage("/dr-saloni-sinha/");
  const variants = ["vc1", "vc2", "vc3"] as const;
  return (
    <main className="pg pg-about" id="top">
      <section className="a2-hero">
        <div className="a2-glow" aria-hidden="true" />
        <div className="wrap a2-grid">
          <div className="a2-txt">
            <Crumbs items={[{ label: "Home", href: "/" }, { label: "Dr. Saloni Sinha" }]} />
            <span className="eyebrow rv">Your doctor</span>
            <h1 className="a2-h1 rv">Dr. Saloni <span className="it">Sinha.</span></h1>
            <p className="a2-role rv">{site.doctor.role.value}</p>
            <p className="lede rv">
              An ENT surgeon with fellowship training in rhinoplasty and facial aesthetic surgery.
              I see every patient at Aishanya myself, from the first consultation to the last follow-up.
            </p>
            <div className="a2-cta rv">
              <BookButton href="/visit/#book" />
              <GhostButton href="#path" className="ghost-d" icon="i-arrow">Her training</GhostButton>
            </div>
          </div>
          <div className="a2-fig rv">
            <Image src="/images/doctor/dr-saloni-cutout.webp" alt="Dr. Saloni Sinha, ENT, rhinoplasty and facial aesthetic surgeon, in a white coat." width={760} height={950} priority sizes="(max-width: 900px) 100vw, 45vw" />
          </div>
        </div>
      </section>
      <div className="wrap">
        <dl className="a2-stats rv">
          <div><dt>In medicine</dt><dd>20+ <small>years</small></dd></div>
          <div><dt>Qualifications</dt><dd>MBBS, MS (ENT), 2 fellowships</dd></div>
          <div><dt>Registration</dt><dd>DMC 57646</dd></div>
          <div><dt>I speak</dt><dd>{site.doctor.languages.value.join(", ")}</dd></div>
        </dl>
      </div>
      <section className="a2-path" id="path">
        <div className="wrap a2-path-grid">
          <div className="a2-path-l">
            <span className="eyebrow rv">Training and registration</span>
            <h2 className="h2 rv">Qualified, <span className="it">and on record.</span></h2>
            <p className="lede rv">Every qualification here can be checked with the issuing body. Indian law asks doctors to show these honestly, and so do we.</p>
          </div>
          <ol className="a2-tl">
            {path.map(([year, title, detail], i) => (
              <li className="pt rv" key={`${year}-${title}`} style={{ ["--d" as string]: `${i * .06}s` }}>
                <span className={/^\d{4}$/.test(year) ? "pt-y" : "pt-y pt-t"}>{year}</span><span className="pt-dot" aria-hidden="true" />
                <div className="pt-b"><b>{title}</b><span>{detail}</span></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="a2-why">
        <div className="wrap ab-why-grid">
          <div className="ab-why-l">
            <span className="eyebrow rv">Why it matters</span>
            <h2 className="ab-state rv">An ENT surgeon&apos;s eye for the nose and face, <span className="it">in every treatment.</span></h2>
            <figure className="a2-photo rv"><Image src="/images/doctor/dr-saloni-desk.webp" width={760} height={950} sizes="(max-width: 900px) 100vw, 420px" alt="Dr. Saloni Sinha seated in her consulting room in Janakpuri." /></figure>
          </div>
          <div className="ab-why-r">
            {why.map(([title, copy], i) => (
              <article className="aw rv" key={title} style={{ ["--d" as string]: `${i * .06}s` }}>
                <Icon id="i-spark" /><div><h3>{title}</h3><p>{copy}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="a2-how">
        <div className="wrap">
          <div className="head-row"><div><span className="eyebrow rv">How I work</span><h2 className="h2 rv">Four things you can <span className="it">count on.</span></h2></div></div>
          <div className="a2-bento">
            {approach.map((item, i) => (
              <article className="hx rv" key={item.label} style={{ ["--d" as string]: `${i * .06}s` }}>
                <div className="hx-photo"><Image src={`/images/${item.image}`} alt="" fill sizes="(max-width: 900px) 100vw, 240px" /></div>
                <div className="hx-copy"><span className="hb-k">{item.label}</span><h3>{item.title}</h3><p>{item.copy}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="a2-words">
        <div className="a2-words-in wrap">
          <span className="eyebrow rv">From Dr. Saloni</span>
          <blockquote className="a2-q rv">I would rather tell you that something will not help than sell you a treatment you do not need. Good skin care starts with an honest conversation.</blockquote>
          <div className="a2-sign rv"><span className="ab-sg">Saloni Sinha</span><small>Dr. Saloni Sinha</small></div>
        </div>
      </section>
      <section className="a2-treat">
        <div className="wrap">
          <div className="head-row"><div><span className="eyebrow rv">What I treat</span><h2 className="h2 rv">Concerns I see <span className="it">most often.</span></h2></div><LinkArrow href="/treatments/">All treatments</LinkArrow></div>
          <div className="trt-grid">
            {treatments.map((item, i) => (
              <Link className="trt rv" key={item.slug} href={treatmentHref(item.slug)} style={{ ["--d" as string]: `${i * .05}s` }}>
                {item.img ? (
                  <Image src={`/images/${item.img}.webp`} alt="" fill sizes="(max-width: 900px) 50vw, 33vw" />
                ) : (
                  <span
                    aria-hidden="true"
                    style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", background: "linear-gradient(160deg,#FDF2F8,#F9E3F0)" }}
                  >
                    <svg viewBox="0 0 80 80" style={{ width: "42%", height: "42%" }}>
                      <use href={`#${item.art}`} />
                    </svg>
                  </span>
                )}
                <span className="trt-t"><span className="trt-g">{item.group}</span><b>{item.name}</b></span>
                <span className="trt-go" aria-hidden="true"><Icon id="i-arrow" /></span>
              </Link>
            ))}
          </div>
          <p className="trt-note rv">Images show models in a clinic setting, not patients. Which treatment is right for you is decided at consultation.</p>
        </div>
      </section>
      <section className="ab-vid">
        <div className="wrap">
          <div className="head-row"><div><span className="eyebrow rv">Dr. Saloni explains</span><h2 className="h2 rv">Short answers, <span className="it">from me.</span></h2></div><p className="lede rv">Educational videos from the clinic&apos;s YouTube channel. Each loads only when you press play.</p></div>
          <div className="vr">
            {videos.map((video, i) => (
              <VideoCard key={video.id} video={video} variant={variants[i % 3]} style={{ ["--d" as string]: `${i * 0.06}s` }} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand eyebrow="Meet me" title={<>Book a consultation <span className="it">with Dr. Saloni.</span></>} lede="Weekday evenings and Sunday afternoons in Janakpuri. Please do not share medical details in the booking form." />
    </main>
  );
}
