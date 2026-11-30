export function Eyebrow({
  children,
  plain,
  className = "",
  style,
}: {
  children: React.ReactNode;
  plain?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span className={`eyebrow${plain ? " plain" : ""} ${className}`} style={style}>
      {children}
    </span>
  );
}
