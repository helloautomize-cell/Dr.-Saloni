import Link from "next/link";
import { Icon } from "@/components/art/sprite";

/** Two-part pill: rose icon square + night label. */
export function BookButton({
  href,
  label = "Book a consultation",
  icon = "i-cal",
  className = "",
}: {
  href: string;
  label?: string;
  icon?: string;
  className?: string;
}) {
  return (
    <Link className={`book ${className}`} href={href}>
      <span className="ic">
        <Icon id={icon} />
      </span>
      <span className="lb">{label}</span>
    </Link>
  );
}

export function GhostButton({
  href,
  icon,
  children,
  className = "",
}: {
  href: string;
  icon?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link className={`ghost ${className}`} href={href}>
      {icon ? <Icon id={icon} /> : null}
      {children}
    </Link>
  );
}

export function LinkArrow({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link className={`link-arrow ${className}`} href={href}>
      {children}
      <Icon id="i-arrow" />
    </Link>
  );
}
