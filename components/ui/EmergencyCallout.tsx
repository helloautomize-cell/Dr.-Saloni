import { Icon } from "@/components/art/sprite";

export function EmergencyCallout({
  title = "When to get help urgently",
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="urgent rv">
      <strong>
        <Icon id="i-alert" />
        {title}
      </strong>
      <p>{children}</p>
    </div>
  );
}

/** One-line emergency strip used in the top bar and page footers. */
export function EmergencyLine() {
  return <span className="em">Emergency? Call 108 or 112</span>;
}
