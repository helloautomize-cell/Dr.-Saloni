"use client";

import { AXIS, DAY_NAMES, DAY_ORDER, formatHour, nowIST, openStatus } from "@/lib/hours";
import { HOURS } from "@/lib/site-config";
import { useNow } from "@/lib/use-now";

function seg(hours: readonly [number, number] | null) {
  if (!hours) return null;
  const [r0, r1] = AXIS;
  return {
    left: `${((hours[0] - r0) / (r1 - r0)) * 100}%`,
    width: `${((hours[1] - hours[0]) / (r1 - r0)) * 100}%`,
  };
}

/** Compact weekly timeline used inside the homepage bento card (.week). */
export function WeekMini() {
  const now = useNow();
  const ist = now ? nowIST(new Date(now)) : null;
  const [r0, r1] = AXIS;
  return (
    <>
      <div className="week" id="week">
        {DAY_ORDER.map((d) => {
          const s = seg(HOURS[d]);
          const isToday = d === ist?.day;
          return (
            <div className={`day${isToday ? " today" : ""}`} key={d}>
              <span>{DAY_NAMES[d]}</span>
              <span className="trk">
                {s ? <span className="seg" style={s} /> : null}
                {isToday ? (
                  <span
                    className="now"
                    style={{
                      left: `${Math.max(0, Math.min(100, ((ist!.time - r0) / (r1 - r0)) * 100))}%`,
                    }}
                  />
                ) : null}
              </span>
            </div>
          );
        })}
      </div>
      <div className="axis">
        <span></span>
        <div>
          <span>10 am</span>
          <span>2 pm</span>
          <span>6 pm</span>
          <span>10 pm</span>
        </div>
      </div>
    </>
  );
}

/** Full weekly timeline with times, used on the visit page (.wk, dark). */
export function WeekTimeline() {
  const now = useNow();
  const today = now ? nowIST(new Date(now)).day : null;
  return (
    <div className="wk rv" id="wk">
      {DAY_ORDER.map((d, i) => {
        const h = HOURS[d];
        const s = seg(h);
        return (
          <div className={`wk-r${d === today ? " today" : ""}`} key={d}>
            <b>{DAY_NAMES[d]}</b>
            <span className="wk-t">
              {s ? (
                <span className="wk-s" style={{ ...s, transitionDelay: `${i * 0.07}s` }} />
              ) : null}
            </span>
            {h ? (
              <span>
                {formatHour(h[0])} to {formatHour(h[1])}
              </span>
            ) : (
              <span className="cl">Closed</span>
            )}
          </div>
        );
      })}
      <div className="wk-ax">
        <span></span>
        <span>
          <i>10 am</i>
          <i>4 pm</i>
          <i>10 pm</i>
        </span>
        <span></span>
      </div>
    </div>
  );
}

/** Open/closed status pill for the visit page hero. */
export function VisitStatus() {
  const now = useNow();
  const st = now ? openStatus(new Date(now)) : null;
  return (
    <div className={`vs-status rv${st && !st.open ? " closed" : ""}`} id="vs-status">
      <span className="vs-dot"></span>
      <span id="vs-st" suppressHydrationWarning>
        {st ? `${st.text} (IST)` : "Checking today's hours"}
      </span>
    </div>
  );
}
