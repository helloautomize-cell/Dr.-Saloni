import { site } from "@/lib/site-config";

/** Required on every medical page (design plan section 6). */
export function ReviewerBox({
  lastReviewed = "November 2026",
  style,
}: {
  lastReviewed?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className="tp-review rv" style={style}>
      <span className="tp-mono lg">SS</span>
      <div>
        <b>Written and medically reviewed by Dr. Saloni Sinha</b>
        <p>
          {site.doctor.qualifications.value}. {site.doctor.registration.value}. Last reviewed {lastReviewed}.
        </p>
        <p className="tp-disc">
          This page is for general information and does not replace a consultation. Results vary
          between people.
        </p>
      </div>
    </div>
  );
}
