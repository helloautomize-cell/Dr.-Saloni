import Link from "next/link";
import { Icon } from "@/components/art/sprite";
import { WATERFALL_CARDS } from "@/components/art/waterfall-arts";

const TINTS = ["t-blush", "t-sand", "t-lilac"] as const;
/** Treatment page for each waterfall card, in WATERFALL_CARDS order. */
const CARD_HREFS = [
  "/treatments/pigmentation-melasma/",
  "/treatments/hair-fall/",
  "/treatments/acne-scars/",
  "/treatments/botox-anti-wrinkle-injections/",
  "/treatments/laser-hair-reduction/",
  "/treatments/moles-tags-warts/",
];
const CHIPS: [string, string][] = [
  ["Rhinoplasty", "/treatments/rhinoplasty/"],
  ["Face lift", "/treatments/face-lift/"],
  ["Eyelid surgery", "/treatments/blepharoplasty/"],
  ["Botox and fillers", "/treatments/botox-anti-wrinkle-injections/"],
  ["Thread lift", "/treatments/thread-lift/"],
  ["Hydra facial", "/treatments/hydra-facial/"],
  ["Scar revision", "/treatments/scar-revision/"],
];
/** Column order and placement copied from the reference homepage. */
const COLS: { idx: number[]; p: string }[] = [
  { idx: [0, 1], p: "0" },
  { idx: [2, 3], p: "-.06" },
  { idx: [4, 5], p: ".07" },
];

function AllTreatmentsCard({ mobile = false }: { mobile?: boolean }) {
  return (
    <div
      className={`tc2-all rv ${mobile ? "tc2-all-mobile" : "tc2-all-desktop"}`}
      style={{ ["--d" as string]: ".25s" }}
    >
      <span
        className="grp"
        style={{
          color: "var(--champagne)",
          font: "500 11px/1 var(--sans)",
          letterSpacing: ".18em",
          textTransform: "uppercase",
        }}
      >
        And more
      </span>
      <h3>
        Every treatment, <span className="it">explained.</span>
      </h3>
      <div className="tc2-chips">
        {CHIPS.map(([c, href]) => (
          <Link key={c} href={href}>
            {c}
          </Link>
        ))}
      </div>
      <Link className="tc2-btn" href="/treatments/">
        See all treatments
        <Icon id="i-arrow" />
      </Link>
    </div>
  );
}

/**
 * Waterfall treatment cards with animated SVG art, three parallax columns.
 * The "see all" card sits in column two on desktop and follows every card on mobile.
 */
export function TreatmentWaterfall() {
  return (
    <div className="wf2" id="wf" aria-label="Featured treatments">
      {COLS.map((col, ci) => (
        <div className="wf-col" data-p={col.p} key={ci}>
          {col.idx.map((wi) => {
            const card = WATERFALL_CARDS[wi];
            return (
              <Link
                className={`tc2 rv ${TINTS[(wi + ci) % 3]}`}
                style={{ ["--d" as string]: `${(wi * 0.05 + 0.05).toFixed(2)}s` }}
                href={CARD_HREFS[wi] ?? "/treatments/"}
                key={wi}
              >
                <span className="tc2-art">{card.art}</span>
                <span className="tc2-body">
                  <span className="grp">{card.group}</span>
                  <h3>{card.title}</h3>
                  <p>{card.blurb}</p>
                  <span className="go">
                    Ask about this
                    <Icon id="i-arrow" />
                  </span>
                </span>
              </Link>
            );
          })}
          {ci === 1 && <AllTreatmentsCard />}
        </div>
      ))}
      <AllTreatmentsCard mobile />
    </div>
  );
}
