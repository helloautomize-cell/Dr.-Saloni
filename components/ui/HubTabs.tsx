"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/art/sprite";
import { GROUP_LABELS, TREATMENTS, treatmentHref, type TreatmentGroup } from "@/lib/treatments";

const FILTERS: { key: TreatmentGroup | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "surgery", label: "Facial surgery" },
  { key: "face", label: "Face and ageing" },
  { key: "skin", label: "Skin" },
  { key: "laser", label: "Laser" },
  { key: "hair", label: "Hair" },
  { key: "minor", label: "Minor procedures" },
];

function count(key: TreatmentGroup | "all") {
  return key === "all" ? TREATMENTS.length : TREATMENTS.filter((t) => t.group === key).length;
}

/** Filter tabs + treatment hub card grid, as on the treatments page. */
export function TreatmentsHub() {
  const [filter, setFilter] = useState<TreatmentGroup | "all">("all");
  const visible = TREATMENTS.filter((t) => filter === "all" || t.group === filter);
  return (
    <>
      <div className="th-tabs rv" role="tablist" id="thtabs">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={filter === f.key ? "on" : ""}
            data-f={f.key}
            role="tab"
            aria-selected={filter === f.key}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
            <i>{count(f.key)}</i>
          </button>
        ))}
      </div>
      <div className="th-grid" id="thgrid" style={{ marginTop: 40 }}>
        {visible.map((t, i) => (
          <Link
            key={t.slug}
            className={`th rv${filter === "all" && i === 0 ? " th-feat" : ""}`}
            data-g={t.group}
            href={treatmentHref(t.slug)}
            style={{ ["--d" as string]: `${(i % 3) * 0.05}s` }}
          >
            <span className="th-art">
              <svg viewBox="0 0 80 80" aria-hidden="true">
                <use href={`#${t.art}`} />
              </svg>
            </span>
            <span className="th-g">{GROUP_LABELS[t.group]}</span>
            <h3>{t.name}</h3>
            <p>{t.blurb}</p>
            <span className="th-go">
              <Icon id="i-arrow" />
            </span>
          </Link>
        ))}
      </div>
      <p className="th-note rv">
        Treatments listed here are offered at the clinic.
      </p>
    </>
  );
}
