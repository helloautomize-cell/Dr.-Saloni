import type * as React from "react";

/* Site illustrations. */
export type WaterfallCard = { art: React.ReactNode; group: string; title: string; blurb: string };

export const WATERFALL_CARDS: WaterfallCard[] = [
  { group: "Skin", title: "Pigmentation and melasma", blurb: "Dark patches, sun spots and uneven tone, checked for the cause first.", art: (
<svg viewBox="0 0 240 160" className="ta" aria-hidden="true">
 <circle cx="58" cy="40" r="14" fill="url(#tg-champ)" opacity=".9"/>
 <g stroke="#C99A72" strokeWidth="2" strokeLinecap="round" className="ta-rays"><path d="M58 16v-6M58 70v-6M34 40h-6M88 40h-6M41 23l-4-4M79 61l-4-4M41 57l-4 4M79 19l-4 4"/></g>
 <path d="M24 92 Q54 80 84 92 T144 92 T204 92 T236 90 V146 H24Z" fill="url(#tg-skin)"/>
 <path d="M24 92 Q54 80 84 92 T144 92 T204 92 T236 90" fill="none" stroke="#fff" strokeWidth="2" opacity=".8"/>
 <g fill="#8E3A64"><ellipse cx="70" cy="110" rx="9" ry="6" opacity=".32"/><ellipse cx="88" cy="118" rx="5" ry="4" opacity=".26"/><ellipse cx="60" cy="124" rx="4" ry="3" opacity=".22"/><ellipse cx="146" cy="106" rx="11" ry="7" opacity=".34"/><ellipse cx="166" cy="116" rx="6" ry="4" opacity=".28"/><ellipse cx="190" cy="104" rx="4" ry="3" opacity=".22"/></g>
 <g className="ta-lens">
  <g clipPath="url(#tg-lens)"><rect x="110" y="30" width="90" height="90" fill="#FFF7FA"/><path d="M110 92 Q131 76 152 92 T200 90 V120 H110Z" fill="url(#tg-skin)"/><ellipse cx="148" cy="103" rx="20" ry="12" fill="#8E3A64" opacity=".38"/><ellipse cx="170" cy="112" rx="9" ry="6" fill="#8E3A64" opacity=".3"/><circle cx="140" cy="100" r="2" fill="#5B1E4A" opacity=".5"/><circle cx="154" cy="106" r="2.4" fill="#5B1E4A" opacity=".5"/></g>
  <circle cx="152" cy="70" r="30" fill="url(#tg-glow)" opacity=".35"/>
  <circle cx="152" cy="70" r="30" fill="none" stroke="url(#tg-brand)" strokeWidth="4"/>
  <path d="M174 92l22 22" stroke="url(#tg-brand)" strokeWidth="9" strokeLinecap="round"/>
 </g>
</svg>
  ) },
  { group: "Hair", title: "Hair fall and thinning", blurb: "Finding the cause first, then a plan you understand.", art: (
<svg viewBox="0 0 240 160" className="ta" aria-hidden="true">
 <path d="M20 146 C40 104 200 104 220 146Z" fill="url(#tg-skin)"/>
 <path d="M20 146 C40 104 200 104 220 146" fill="none" stroke="#fff" strokeWidth="2" opacity=".85"/>
 <g fill="none" strokeLinecap="round" strokeWidth="2.6">
  <path className="ta-sway" d="M70 126 C64 96 74 70 66 40" stroke="#4A1A3A"/>
  <path className="ta-sway" style={{animationDelay:'.4s'} as React.CSSProperties} d="M96 118 C92 86 104 60 98 26" stroke="#5B1E4A"/>
  <path className="ta-sway" style={{animationDelay:'.8s'} as React.CSSProperties} d="M124 116 C124 84 132 56 128 22" stroke="#4A1A3A"/>
  <path className="ta-sway" style={{animationDelay:'1.2s'} as React.CSSProperties} d="M152 118 C156 88 148 62 156 30" stroke="#5B1E4A"/>
  <path className="ta-sway" style={{animationDelay:'1.6s'} as React.CSSProperties} d="M178 126 C184 98 174 74 182 46" stroke="#4A1A3A"/>
 </g>
 <path className="ta-fall" d="M206 40 C200 56 212 70 204 88" fill="none" stroke="#9C6B54" strokeWidth="2" strokeLinecap="round"/>
 <g fill="#F7D3E3" stroke="#C2187A" strokeOpacity=".35" strokeWidth="1.2"><ellipse cx="70" cy="134" rx="5" ry="7"/><ellipse cx="96" cy="128" rx="5" ry="7"/><ellipse cx="124" cy="126" rx="5" ry="7"/><ellipse cx="152" cy="128" rx="5" ry="7"/><ellipse cx="178" cy="134" rx="5" ry="7"/></g>
</svg>
  ) },
  { group: "Skin", title: "Acne and acne scars", blurb: "Active breakouts and old scars need different plans. I check which you have.", art: (
<svg viewBox="0 0 240 160" className="ta" aria-hidden="true">
 <path d="M16 82 C40 82 46 62 62 62 S84 82 104 82 S124 92 140 92 S156 82 176 82 C192 82 196 66 210 66 S226 82 226 82 V112 H16Z" fill="url(#tg-skin)"/>
 <path d="M16 82 C40 82 46 62 62 62 S84 82 104 82 S124 92 140 92 S156 82 176 82 C192 82 196 66 210 66 S226 82 226 82" fill="none" stroke="#fff" strokeWidth="2" opacity=".85"/>
 <path d="M16 112 H226 V146 H16Z" fill="url(#tg-peach)"/>
 <g className="ta-pulse"><circle cx="62" cy="68" r="9" fill="#E3609F" opacity=".35"/><circle cx="62" cy="68" r="4" fill="#C2187A" opacity=".7"/></g>
 <g className="ta-pulse" style={{animationDelay:'.6s'} as React.CSSProperties}><circle cx="210" cy="72" r="8" fill="#E3609F" opacity=".3"/><circle cx="210" cy="72" r="3.4" fill="#C2187A" opacity=".65"/></g>
 <path d="M126 90 q14 14 28 0" fill="#E9B6CD" opacity=".7"/>
 <path d="M126 90 q14 14 28 0" fill="none" stroke="#8E3A64" strokeOpacity=".5" strokeWidth="1.6"/>
 <g stroke="#C99A72" strokeWidth="1.4" fill="none" opacity=".7"><path d="M24 126 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0"/></g>
 <path d="M62 82 v18 M210 84 v16" stroke="#C2187A" strokeOpacity=".35" strokeWidth="2" strokeDasharray="2 3"/>
 <g fill="#C99A72"><path d="M110 34l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" className="ta-tw"/><path d="M160 24l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" className="ta-tw" style={{animationDelay:'.8s'} as React.CSSProperties}/></g>
</svg>
  ) },
  { group: "Face", title: "Fine lines and volume", blurb: "Assessed across the whole face, so any change stays natural to you.", art: (
<svg viewBox="0 0 240 160" className="ta" aria-hidden="true">
 <ellipse cx="128" cy="92" rx="52" ry="34" fill="url(#tg-skin)" opacity=".7" className="ta-breathe"/>
 <path d="M150 12 C118 12 100 36 104 60 C106 70 98 76 92 84 C88 90 96 92 100 92 C98 100 102 104 98 108 C102 112 104 116 100 122 C106 132 120 134 128 128 C138 140 150 150 166 154" fill="none" stroke="url(#tg-brand)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="ta-draw"/>
 <g fill="none" stroke="#C99A72" strokeWidth="1.6" strokeLinecap="round" opacity=".85"><path d="M124 58 q8 -6 16 -2"/><path d="M144 52 l10 -6 M146 58 l11 -2 M145 64 l10 3"/></g>
 <g fill="none" stroke="#C2187A" strokeOpacity=".3" strokeWidth="1.2" strokeDasharray="2 4"><path d="M118 96 C140 84 168 88 182 106"/><path d="M114 108 C140 98 166 102 176 118"/></g>
 <path d="M190 74l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#C99A72" className="ta-tw"/>
 <path d="M60 46l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#E3A9C6" className="ta-tw" style={{animationDelay:'.9s'} as React.CSSProperties}/>
</svg>
  ) },
  { group: "Laser", title: "Laser hair reduction", blurb: "Face and body, with settings chosen for your skin and hair type.", art: (
<svg viewBox="0 0 240 160" className="ta" aria-hidden="true">
 <g className="ta-sweep">
  <path d="M150 52 L118 112 L170 112 Z" fill="url(#tg-beam)"/>
  <rect x="124" y="20" width="66" height="30" rx="12" fill="url(#tg-brand)" transform="rotate(-12 157 35)"/>
  <rect x="140" y="44" width="26" height="12" rx="4" fill="url(#tg-champ)" transform="rotate(-12 153 50)"/>
  <circle cx="176" cy="30" r="3" fill="#F1DCC4"/>
 </g>
 <path d="M16 112 H226 V146 H16Z" fill="url(#tg-skin)"/>
 <path d="M16 112 H226" stroke="#fff" strokeWidth="2" opacity=".85"/>
 <g fill="#F7D3E3" stroke="#C2187A" strokeOpacity=".35" strokeWidth="1.2"><ellipse cx="54" cy="134" rx="6" ry="8"/><ellipse cx="96" cy="136" rx="6" ry="8"/><ellipse cx="144" cy="134" rx="6" ry="8"/><ellipse cx="190" cy="136" rx="6" ry="8"/></g>
 <g fill="none" stroke="#3E1530" strokeWidth="2.4" strokeLinecap="round"><path d="M54 128 V112 C54 100 60 92 66 84"/><path d="M96 130 V112 C96 98 92 90 88 82"/><path d="M144 128 V112 C144 104 146 100 148 96" opacity=".45"/><path d="M190 130 V112 C190 98 196 92 200 84"/></g>
</svg>
  ) },
  { group: "Minor procedures", title: "Moles, tags and warts", blurb: "Checked first, then removed in the clinic when it is right to.", art: (
<svg viewBox="0 0 240 160" className="ta" aria-hidden="true">
 <rect x="20" y="74" width="200" height="72" rx="22" fill="url(#tg-skin)"/>
 <path d="M30 86 q20 -4 40 0 t40 0 t40 0 t40 0 t20 0" fill="none" stroke="#fff" strokeWidth="2" opacity=".7"/>
 <ellipse cx="96" cy="110" rx="9" ry="8" fill="#6B3A3A" opacity=".8"/>
 <ellipse cx="60" cy="124" rx="4" ry="3.5" fill="#6B3A3A" opacity=".45"/>
 <path d="M160 116 c2 -8 8 -8 10 0" fill="#E9B6CD" stroke="#8E3A64" strokeOpacity=".5" strokeWidth="1.4"/>
 <circle cx="96" cy="110" r="20" fill="none" stroke="url(#tg-brand)" strokeWidth="1.6" strokeDasharray="4 5" className="ta-spin"/>
 <g className="ta-scope">
  <circle cx="150" cy="44" r="24" fill="#fff" stroke="url(#tg-brand)" strokeWidth="4"/>
  <circle cx="150" cy="44" r="14" fill="url(#tg-champ)" opacity=".55"/>
  <circle cx="145" cy="39" r="4" fill="#fff" opacity=".9"/>
  <rect x="166" y="58" width="44" height="12" rx="6" fill="url(#tg-brand)" transform="rotate(35 166 58)"/>
 </g>
 <path d="M134 60 L104 98" stroke="#E3A9C6" strokeWidth="10" strokeLinecap="round" opacity=".35"/>
</svg>
  ) },
];
