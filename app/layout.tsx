import type { Metadata, Viewport } from "next";
import { Figtree, Instrument_Serif, Noto_Sans_Devanagari, Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";
import { Sprite } from "@/components/art/sprite";
import { ArticleSprite } from "@/components/art/article-sprite";
import { SiteEffects } from "@/components/fx/SiteEffects";
import { ProgressBar } from "@/components/site/ProgressBar";
import { TopBar } from "@/components/site/TopBar";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ActionBar } from "@/components/site/ActionBar";
import { CookieBanner } from "@/components/site/CookieBanner";
import { Analytics } from "@/components/fx/Analytics";
import { site } from "@/lib/site-config";

const figtree = Figtree({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
  preload: false,
});

const devanagari = Noto_Sans_Devanagari({
  weight: "500",
  subsets: ["devanagari"],
  variable: "--font-deva",
  display: "swap",
  preload: false,
});

// Script face for the signature, approved by Dr. Saloni.
const signature = Mrs_Saint_Delafield({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-signature",
  display: "swap",
  preload: false,
});

const BASE = `https://${site.domain.value}`;
const PROCEDURES = [
  "Rhinoplasty",
  "Revision rhinoplasty",
  "Face lift",
  "Blepharoplasty",
  "Otoplasty",
  "Brow lift",
  "Lip lift",
  "Fat grafting",
  "Dimple creation",
  "Chin augmentation",
  "Thread lift",
  "Botox and anti-wrinkle injections",
  "Dermal fillers",
  "Scar revision",
];

const SITE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Physician",
      "@id": `${BASE}/dr-saloni-sinha/#physician`,
      name: "Dr. Saloni Sinha",
      url: `${BASE}/dr-saloni-sinha/`,
      image: `${BASE}/images/doctor/dr-saloni-hero.webp`,
      jobTitle: site.doctor.role.value,
      description:
        "ENT, rhinoplasty and facial aesthetic surgeon in Janakpuri, New Delhi, with fellowships in rhinoplasty and facial aesthetic surgery.",
      medicalSpecialty: ["Otolaryngologic", "Surgical"],
      knowsAbout: PROCEDURES,
      knowsLanguage: ["en", "hi"],
      identifier: { "@type": "PropertyValue", name: "Delhi Medical Council registration", value: "57646" },
      hasCredential: [
        { "@type": "EducationalOccupationalCredential", name: "MBBS", credentialCategory: "degree" },
        { "@type": "EducationalOccupationalCredential", name: "MS (ENT, Otorhinolaryngology)", credentialCategory: "degree" },
        { "@type": "EducationalOccupationalCredential", name: "Fellowship in Rhinoplasty", credentialCategory: "fellowship" },
        { "@type": "EducationalOccupationalCredential", name: "Fellowship in Facial Aesthetic Surgery", credentialCategory: "fellowship" },
      ],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Bharati Vidyapeeth University, Pune" },
        { "@type": "CollegeOrUniversity", name: "Institute of Medicine (1), Yangon" },
      ],
      worksFor: { "@id": `${BASE}/#clinic` },
      address: { "@type": "PostalAddress", streetAddress: "Room No. 1, A2/108, Major Deepak Tyagi Marg, Block A2, Janakpuri", addressLocality: "New Delhi", addressRegion: "Delhi", postalCode: "110058", addressCountry: "IN" },
      telephone: site.phone.value,
      priceRange: "₹₹",
      sameAs: [site.socials.instagram.value, site.socials.facebook.value, site.socials.youtube.value],
    },
    {
      "@type": "MedicalClinic",
      "@id": `${BASE}/#clinic`,
      name: site.name.value,
      url: `${BASE}/`,
      logo: `${BASE}/images/brand/logo.png`,
      image: `${BASE}/images/doctor/dr-saloni-hero.webp`,
      description:
        "Rhinoplasty, facial aesthetic surgery, Botox, fillers, thread lifts, skin and laser care with Dr. Saloni Sinha in Janakpuri, New Delhi.",
      telephone: site.phone.value,
      email: site.email.value,
      availableService: PROCEDURES.map((name) => ({ "@type": "MedicalProcedure", name })),
      address: {
        "@type": "PostalAddress",
        streetAddress: "Room No. 1, A2/108, Major Deepak Tyagi Marg, Block A2, Janakpuri",
        addressLocality: "New Delhi",
        addressRegion: "Delhi",
        postalCode: "110058",
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude: 28.624347, longitude: 77.082206 },
      hasMap: site.mapsUrl.value,
      areaServed: ["Janakpuri", "West Delhi", "Dwarka", "Uttam Nagar", "Vikaspuri", "Delhi NCR"],
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Friday", "Saturday"], opens: "16:00", closes: "20:30" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "12:00", closes: "15:00" },
      ],
      employee: { "@id": `${BASE}/dr-saloni-sinha/#physician` },
      founder: { "@id": `${BASE}/dr-saloni-sinha/#physician` },
      medicalSpecialty: ["PlasticSurgery", "Otolaryngologic"],
      priceRange: "₹₹",
      isAcceptingNewPatients: true,
      availableLanguage: ["English", "Hindi"],
      sameAs: [site.mapsUrl.value, site.socials.instagram.value, site.socials.facebook.value, site.socials.youtube.value],
    },
    {
      "@type": "WebSite",
      "@id": `${BASE}/#website`,
      url: `${BASE}/`,
      name: site.name.value,
      publisher: { "@id": `${BASE}/#clinic` },
      inLanguage: "en-IN",
    },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "Rhinoplasty and Facial Aesthetic Surgeon in Janakpuri, Delhi | Dr. Saloni Sinha",
    template: "%s | Aishanya Aesthetic Centre",
  },
  description:
    "Rhinoplasty, face lift, eyelid surgery, Botox, fillers and thread lifts with ENT and facial aesthetic surgeon Dr. Saloni Sinha at Aishanya Aesthetic Centre, Janakpuri, New Delhi.",
  metadataBase: new URL(BASE),
  openGraph: {
    siteName: "Aishanya Aesthetic Centre",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/images/doctor/dr-saloni-hero.webp", width: 1122, height: 1402 }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#FBF7F4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${instrument.variable} ${devanagari.variable} ${signature.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_SCHEMA) }}
        />
        <Sprite />
        <ArticleSprite />
        <SiteEffects />
        <ProgressBar />
        <TopBar />
        <Header />
        {children}
        <Footer />
        <ActionBar />
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}
