import { BookButton } from "./buttons";
import { Icon } from "@/components/art/sprite";
import { site, waHref } from "@/lib/site-config";
import { Eyebrow } from "./Eyebrow";

export function CtaBand({
  eyebrow = "Your first step",
  title,
  lede,
  small,
  bookHref = "/visit/#book",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede: React.ReactNode;
  small?: React.ReactNode;
  bookHref?: string;
}) {
  return (
    <section className="tp-band" id="book">
      <div className="wrap tp-band-in">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="h2">{title}</h2>
          <p className="lede">{lede}</p>
        </div>
        <div className="tp-band-cta">
          <BookButton href={bookHref} />
          <a className="ghost" href={waHref(site.whatsapp.value, "Hello Dr. Saloni, I have a question about a skin treatment.")} target="_blank" rel="noopener">
            <Icon id="i-wa" />
            Ask on WhatsApp
          </a>
          <span className="tp-small">
            {small ?? (
              <>
                Mon to Sat evenings · Sun afternoons · Thu closed
              </>
            )}
          </span>
        </div>
      </div>
    </section>
  );
}
