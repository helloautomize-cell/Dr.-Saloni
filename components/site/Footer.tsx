import Link from "next/link";
import { Icon } from "@/components/art/sprite";
import { CookieSettings } from "./CookieSettings";
import { site, waHref } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p className="quote rv">
          &ldquo;Good skin care starts with an honest conversation about your skin.&rdquo;
        </p>
        <p className="quote-by rv">
          Dr. Saloni Sinha
        </p>
        <div className="foot-cta">
          <Link className="book" href="/visit/#book">
            <span className="ic">
              <Icon id="i-cal" />
            </span>
            <span className="lb">Book a consultation</span>
          </Link>
          <a className="ghost" href={waHref(site.whatsapp.value, "Hello Dr. Saloni, I would like to book a consultation.")} target="_blank" rel="noopener">
            <Icon id="i-wa" />
            WhatsApp
          </a>
        </div>
        <div className="foot-grid">
          <div style={{ display: "grid", gap: 18, alignContent: "start" }}>
            <span className="logo-light">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/brand/logo.webp" alt="Aishanya Aesthetic Centre" width="250" height="84" />
            </span>
            <p>
              Room No. 1, A2/108, Major Deepak Tyagi Marg,
              <br />
              Block A2, Janakpuri, New Delhi 110058
            </p>
          </div>
          <div>
            <h3>Treatments</h3>
            <ul>
              <li><Link href="/treatments/rhinoplasty/">Rhinoplasty</Link></li>
              <li><Link href="/treatments/face-lift/">Face lift</Link></li>
              <li><Link href="/treatments/blepharoplasty/">Blepharoplasty</Link></li>
              <li><Link href="/treatments/botox-anti-wrinkle-injections/">Botox</Link></li>
              <li><Link href="/treatments/dermal-fillers/">Dermal fillers</Link></li>
              <li><Link href="/treatments/thread-lift/">Thread lift</Link></li>
              <li><Link href="/treatments/">All treatments</Link></li>
            </ul>
          </div>
          <div>
            <h3>Patients</h3>
            <ul>
              <li><Link href="/#visit-steps">Your first visit</Link></li>
              <li><Link href="/visit/">Plan your visit</Link></li>
              <li><Link href="/skin-library/">Skin library</Link></li>
              <li><Link href="/dr-saloni-sinha/">Dr. Saloni Sinha</Link></li>
            </ul>
          </div>
          <div>
            <h3>Legal</h3>
            <ul>
              <li><Link href="/privacy-policy/">Privacy policy</Link></li>
              <li><Link href="/medical-disclaimer/">Medical disclaimer</Link></li>
              <li><Link href="/editorial-policy/">Editorial policy</Link></li>
              <li><Link href="/appointments-and-refunds/">Appointments and refunds</Link></li>
              <li><Link href="/accessibility/">Accessibility</Link></li><li><CookieSettings /></li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>
            © 2026 Aishanya Aesthetic Centre. Information on this site is for education and does not
            replace a consultation.
          </span>
          <span>Emergency: 108 or 112</span>
          <span>
            Powered by{" "}
            <a href="https://www.automizemedialabs.com/" target="_blank" rel="noopener nofollow">
              Automize Media Labs
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
