import type { NextConfig } from "next";

// 301 map from the old site URL inventory.
// Old custom keyword pages and auto-posted updates collapse to the closest
// new page; patterns cover the numeric-suffixed Boost routes.
const redirects: [string, string][] = [
  // old WP blog posts (one-per-day auto posts, 15 Jul 2025 - 31 Oct 2026)
  ['/melasma-treatment-in-delhi', '/treatments/pigmentation-melasma/'],
  ['/melasma-treatment-cost-in-delhi', '/treatments/pigmentation-melasma/'],
  ['/best-melasma-treatment-in-delhi', '/treatments/pigmentation-melasma/'],
  ['/pigmentation-treatment-in-delhi', '/treatments/pigmentation-melasma/'],
  ['/black-spots-on-face-treatment', '/treatments/pigmentation-melasma/'],
  ['/laser-toning-cost-in-delhi', '/treatments/laser-toning/'],
  ['/q-switched-laser-treatment', '/treatments/laser-toning/'],
  ['/dark-circle-treatment-in-delhi', '/treatments/'],
  ['/skin-whitening-treatment-cost', '/treatments/pigmentation-melasma/'],
  ['/skin-lightening-treatment-price', '/treatments/pigmentation-melasma/'],
  ['/hydrafacial-price-in-delhi', '/treatments/hydra-facial/'],
  ['/laser-hair-removal-side-effects', '/treatments/laser-hair-reduction/'],
  ['/laser-hair-reduction-in-janakpuri-delhi', '/skin-library/what-to-know-before-laser-hair-reduction/'],
  ["/about", "/dr-saloni-sinha/"],
  ["/about-us", "/dr-saloni-sinha/"],
  ["/our-doctors", "/dr-saloni-sinha/"],
  ["/contact", "/visit/"],
  ["/portfolio", "/treatments/"],
  ["/blog", "/skin-library/"],
  ["/home", "/"],
  ["/landingpage", "/"],
  ["/author/aishanya-aesthetic", "/"],
  ["/pigmentation-treatment", "/treatments/pigmentation-melasma/"],
  ["/pigmentation-treatment-janakpuri-dwarka", "/treatments/pigmentation-melasma/"],
  ["/skin-lightening-and-whitening", "/treatments/pigmentation-melasma/"],
  ["/skin-lightening-and-whitening-2", "/treatments/pigmentation-melasma/"],
  ["/skin-lightening-skin-whitening/:id", "/treatments/pigmentation-melasma/"],
  ["/laser-hair-removal-treatments", "/treatments/laser-hair-reduction/"],
  ["/laser-hair-reduction/:id", "/treatments/laser-hair-reduction/"],
  ["/laser-hair-reduction-in-janakpuri-delhi", "/skin-library/what-to-know-before-laser-hair-reduction/"],
  ["/laser-tattoo-removal", "/treatments/tattoo-removal/"],
  ["/tattoo-removal/:id", "/treatments/tattoo-removal/"],
  ["/laser-earlobe-repair", "/treatments/earlobe-repair/"],
  ["/ear-lobe-repair-lobuloplasty/:id", "/treatments/earlobe-repair/"],
  ["/warts-removal", "/treatments/moles-tags-warts/"],
  ["/mole-removal", "/treatments/moles-tags-warts/"],
  ["/mole-removal-skin-tag-removal-wart-removal/:id", "/treatments/moles-tags-warts/"],
  ["/acne-scar-treatment", "/treatments/acne-scars/"],
  ["/acne-treatment-janakpuri-dwarka", "/treatments/acne/"],
  ["/acne-treatment-janakpuri-dwarka-2", "/treatments/acne/"],
  ["/acne-treatment/:id", "/treatments/acne/"],
  ["/anti-aging-treatment", "/treatments/botox-anti-wrinkle-injections/"],
  ["/anti-ageing-treatment/:id", "/treatments/botox-anti-wrinkle-injections/"],
  ["/laser-anti-ageing-treatment/:id", "/treatments/botox-anti-wrinkle-injections/"],
  ["/dermal-fillers/:id", "/treatments/dermal-fillers/"],
  ["/treatments/anti-wrinkle-injections", "/treatments/botox-anti-wrinkle-injections/"],
  ["/treatments/hair-transplant", "/treatments/hair-fall/"],
  ["/botox", "/treatments/botox-anti-wrinkle-injections/"],
  ["/botox/:id", "/treatments/botox-anti-wrinkle-injections/"],
  ["/rhinoplasty", "/treatments/rhinoplasty/"],
  ["/rhinoplasty/:id", "/treatments/rhinoplasty/"],
  ["/rhinoplasty-in-delhi", "/treatments/rhinoplasty/"],
  ["/nose-job", "/treatments/rhinoplasty/"],
  ["/nose-job/:id", "/treatments/rhinoplasty/"],
  ["/nose-reshaping", "/treatments/rhinoplasty/"],
  ["/nose-reshaping/:id", "/treatments/rhinoplasty/"],
  ["/face-lift-surgery", "/treatments/face-lift/"],
  ["/face-lift-surgery/:id", "/treatments/face-lift/"],
  ["/facelift", "/treatments/face-lift/"],
  ["/laser-skin-toning/:id", "/treatments/laser-toning/"],
  ["/advanced-chemical-peels/:id", "/treatments/chemical-peels/"],
  ["/vampire-facelift/:id", "/treatments/medifacials/"],
  ["/mesotherapy/:id", "/treatments/"],
  ["/medi-facials/:id", "/treatments/medifacials/"],
  ["/medi-facials", "/treatments/medifacials/"],
  ["/medifacial", "/treatments/medifacials/"],
  ["/hydrafacial", "/treatments/hydra-facial/"],
  ["/hydra-facial", "/treatments/hydra-facial/"],
  ["/carbon-laser-facial", "/treatments/medifacials/"],
  ["/carbon-laser-facial/:id", "/treatments/medifacials/"],
  ["/laser-collagen-remodelling/:id", "/treatments/laser-toning/"],
  ["/burns-surgical-accidental-scar-removal/:id", "/treatments/scar-revision/"],
  ["/treatment/:slug/:id", "/treatments/"],
  ["/all/treatment/:id", "/treatments/"],
  ["/page/:path*", "/treatments/"],
  ["/latest-update/:path*", "/skin-library/"],
  ["/latest-updates/:id", "/skin-library/"],
  ["/image-gallery/:id", "/dr-saloni-sinha/"],
  ["/appointment-tnc", "/appointments-and-refunds/"],
  ["/doctor/:path*", "/dr-saloni-sinha/"],
  ["/mapview/:path*", "/visit/"],
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return redirects.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      // HSTS only once the custom domain is live with valid TLS
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
      {
        key: "Content-Security-Policy",
        value: [
          "default-src 'self'",
          `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data: https:",
          "font-src 'self'",
          "frame-src https://www.youtube-nocookie.com https://www.google.com https://maps.google.com",
          "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com",
          "frame-ancestors 'none'",
          "base-uri 'self'",
          "form-action 'self'",
        ].join("; "),
      },
    ];
    const preview =
      process.env.VERCEL_ENV === "preview"
        ? [{ key: "x-robots-tag", value: "noindex, nofollow" }]
        : [];
    return [{ source: "/:path*", headers: [...security, ...preview] }];
  },
};

export default nextConfig;
