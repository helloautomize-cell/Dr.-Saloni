"use client";

import Link from "next/link";

import { useReducer, useSyncExternalStore } from "react";
import { Icon } from "@/components/art/sprite";
import { site, HOURS_SUMMARY, telHref } from "@/lib/site-config";

const FS_KEY = "aishanya-fs";
const noop = () => () => {};

export function TopBar() {
  const [, bump] = useReducer((x: number) => x + 1, 0);
  const big = useSyncExternalStore(
    noop,
    () => localStorage.getItem(FS_KEY) === "1",
    () => false,
  );
  const set = (v: boolean) => {
    localStorage.setItem(FS_KEY, v ? "1" : "0");
    document.documentElement.style.setProperty("--fs", v ? "1.12" : "1");
    bump();
  };
  return (
    <div className="topbar">
      <div className="wrap">
        <div className="grp hide-m">
          <Link href="/visit/">Plan your visit</Link>
          <Link href="/skin-library/">Skin library</Link>
        </div>
        <div className="grp">
          <span className="inl hide-m">
            <Icon id="i-clock" />
            {HOURS_SUMMARY}
          </span>
          <a className="inl" href={telHref(site.phone.value)} style={{ color: "inherit" }}>
            <Icon id="i-phone" />
            {site.phone.value}
          </a>
          <span className="em">Emergency? Call 108 or 112</span>
          <span className="sizer hide-m" role="group" aria-label="Text size">
            <button type="button" id="fs-a" aria-pressed={!big} onClick={() => set(false)}>
              A
            </button>
            <button type="button" id="fs-b" aria-pressed={big} onClick={() => set(true)}>
              A+
            </button>
          </span>
        </div>
      </div>
    </div>
  );
}
