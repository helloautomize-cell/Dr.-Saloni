import { Icon } from "@/components/art/sprite";
import { PinBoxArt } from "@/components/art/pinbox-art";
import { WeekMini } from "@/components/ui/HoursTimeline";

const VISIT_STEPS = [
  { icon: "i-chat", label: "First visit" },
  { icon: "i-list", label: "The plan" },
  { icon: "i-spark", label: "Treatment" },
  { icon: "i-cal", label: "Follow-up" },
];

function LaserDots() {
  const dots: React.ReactNode[] = [];
  for (let y = 0; y < 7; y++)
    for (let x = 0; x < 14; x++)
      dots.push(<circle key={`${x}-${y}`} cx={x * 22 + (y % 2 ? 11 : 0) + 8} cy={y * 19 + 10} r="2.2" />);
  return (
    <svg viewBox="0 0 300 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="#F2C6DC" id="dots">
        {dots}
      </g>
    </svg>
  );
}

/** Homepage "Small clinic. Unhurried care." six-cell bento. */
export function Bento() {
  return (
    <div className="bento" id="bento">
      <article className="cell c-dark tilt rv">
        <span className="k">One doctor</span>
        <div>
          <h3>
            The same face at <span className="it">every</span> visit.
          </h3>
          <p style={{ marginTop: 16 }}>
            I see you myself at every visit. I know your skin&apos;s history, so nothing is
            repeated and nothing is guessed.
          </p>
        </div>
        <div
          className="visits"
          id="visits"
          aria-label="First visit, the plan, treatment and follow-up, all with Dr. Saloni"
        >
          <span className="vt" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/doctor/dr-saloni-hero.webp" alt="" />
            <em>Dr. Saloni</em>
          </span>
          {VISIT_STEPS.map((v, k) => (
            <div className="vs" style={{ ["--k" as string]: k }} key={v.label}>
              <i>
                <Icon id={v.icon} />
              </i>
              <span>{v.label}</span>
            </div>
          ))}
        </div>
      </article>

      <article className="cell c-hours tilt rv" style={{ ["--d" as string]: ".08s" }}>
        <div>
          <span className="k">Open when you can come</span>
          <h3 style={{ marginTop: 12 }} id="hrs-h">
            Evenings and Sundays.
          </h3>
        </div>
        <div>
          <WeekMini />
        </div>
      </article>

      <article className="cell c-laser tilt rv" style={{ ["--d" as string]: ".14s" }}>
        <div>
          <span className="k">In house</span>
          <h3 style={{ marginTop: 12 }}>A laser room on site.</h3>
        </div>
        <div className="laser">
          <LaserDots />
          <span className="beam"></span>
        </div>
        <p style={{ margin: 0 }}>
          Hair reduction, toning and scar work, with settings chosen for your skin.
        </p>
      </article>

      <article className="cell c-opts tilt rv">
        <div>
          <span className="k">In plain words</span>
          <h3 style={{ marginTop: 12 }}>Every option, explained.</h3>
        </div>
        <div className="fan" aria-hidden="true">
          <div>
            <strong>Option A</strong>What it involves
          </div>
          <div>
            <strong>Option B</strong>Usual downtime
          </div>
          <div>
            <strong>Option C</strong>Visits and cost
          </div>
        </div>
      </article>

      <article className="cell c-rush tilt rv" style={{ ["--d" as string]: ".08s" }}>
        <div>
          <span className="big-it">No rush.</span>
          <h3 style={{ marginTop: 8, fontSize: 22 }}>Think it over at home.</h3>
        </div>
        <ul className="ticks">
          {["Take your plan home", "Ask us anything on WhatsApp", "Say yes when you are ready"].map(
            (t, i) => (
              <li style={{ ["--i" as string]: i }} key={t}>
                <i>
                  <svg className="ico" style={{ width: 14, height: 14 }} aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </i>
                {t}
              </li>
            ),
          )}
        </ul>
      </article>

      <article className="cell c-map tilt rv" style={{ ["--d" as string]: ".14s" }}>
        <div>
          <span className="k" style={{ color: "var(--champagne)" }}>
            Find us
          </span>
          <h3 style={{ marginTop: 12, color: "var(--on-night)" }}>
            Block A2, <span className="it" style={{ color: "var(--blush)" }}>Janakpuri.</span>
          </h3>
        </div>
        <div className="pinbox">
          <PinBoxArt />
          <span className="pin"></span>
        </div>
        <p style={{ margin: 0, color: "var(--on-night-2)", fontSize: 15 }}>
          Inside Prabhu Specialist Clinic, Major Deepak Tyagi Marg.
        </p>
      </article>
    </div>
  );
}
