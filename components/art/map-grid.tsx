import type * as React from "react";

/* Site illustrations. */
export function MapGrid() {
  return <svg className="grid" aria-hidden="true"><defs><pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#DCCBC6" strokeWidth="1"/></pattern></defs><rect width="100%" height="100%" fill="url(#g)"/><path d="M-20 260C160 200 300 330 520 240S800 180 980 260" fill="none" stroke="#F2C6DC" strokeWidth="18" strokeLinecap="round"/></svg>;
}
