
const CARDS = [
  {
    cls: "sk1",
    meta: "Call, WhatsApp or form",
    title: (
      <>
        Book a <span className="it">time.</span>
      </>
    ),
    p: "Reach us however suits you. We confirm your slot by phone.",
    art: "jb-book",
  },
  {
    cls: "sk2",
    meta: "Janakpuri, New Delhi",
    title: (
      <>
        Arrive and <span className="it">settle in.</span>
      </>
    ),
    p: "Come ten minutes early. A quiet room, a glass of water, no queue of strangers.",
    art: "jb-arrive",
  },
  {
    cls: "sk3",
    meta: "With me, in person",
    title: (
      <>
        The skin <span className="it">check.</span>
      </>
    ),
    p: "I listen, examine and find the likely cause before anything else.",
    art: "jb-check",
  },
  {
    cls: "sk4",
    meta: "In writing, if you like",
    title: (
      <>
        Your plan, <span className="it">explained.</span>
      </>
    ),
    p: "Options, usual downtime, how many visits and the cost, in plain words.",
    art: "jb-plan",
  },
  {
    cls: "sk5",
    meta: "Reviewed at every visit",
    title: (
      <>
        Treatment and <span className="it">follow-up.</span>
      </>
    ),
    p: "Some treatments start the same day; others need a patch test or preparation first.",
    art: "jb-follow",
  },
];

/** Five sticky journey cards that scale as the next slides over (Option B). */
export function JourneyStack() {
  return (
    <section className="jb" id="visit-steps" aria-labelledby="jb-h">
      <div className="wrap">
        <div className="jb-head">
          <span className="eyebrow">The journey</span>
          <h2 className="h2" id="jb-h">
            From first call to <span className="it">follow-up.</span>
          </h2>
          <p className="lede">
            A first consultation usually takes 30 to 45 minutes.
          </p>
        </div>
        <div className="sk-list" id="journey">
          {CARDS.map((c, i) => (
            <div className={`sk ${c.cls}`} style={{ ["--i" as string]: i }} key={i}>
              <div className="sk-in">
                <div>
                  <div className="sk-meta">
                    <i></i>
                    {c.meta}
                  </div>
                  <h3>{c.title}</h3>
                  <p>{c.p}</p>
                </div>
                <div className="sk-art">
                  <svg className="art" viewBox="0 0 200 200" aria-hidden="true">
                    <use href={`#${c.art}`} />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
