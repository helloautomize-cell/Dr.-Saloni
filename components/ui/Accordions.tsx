import { Icon } from "@/components/art/sprite";

export type FaqItem = { q: React.ReactNode; a: React.ReactNode };

/** FAQ accordions built on native <details>. */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="tp-faq">
      {items.map((f, i) => (
        <details key={i} open={i === 0}>
          <summary>
            {f.q}
            <span className="pm">
              <Icon id="i-plus" />
            </span>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export type OptItem = {
  icon: React.ReactNode;
  title: string;
  sub: string;
  rows: [string, string][];
};

/** Treatment option accordions (.opt), icon well + dl of facts. */
export function OptList({ items }: { items: OptItem[] }) {
  return (
    <div className="tp-opts">
      {items.map((o, i) => (
        <details className="opt rv" key={i} open={i === 0} style={{ ["--d" as string]: `${i * 0.06}s` }}>
          <summary>
            <span className="opt-ic">{o.icon}</span>
            <span className="opt-t">
              <b>{o.title}</b>
              <small>{o.sub}</small>
            </span>
            <span className="pm">
              <Icon id="i-plus" />
            </span>
          </summary>
          <div className="opt-b">
            <dl>
              {o.rows.map(([dt, dd], j) => (
                <div key={j}>
                  <dt>{dt}</dt>
                  <dd>{dd}</dd>
                </div>
              ))}
            </dl>
          </div>
        </details>
      ))}
    </div>
  );
}
