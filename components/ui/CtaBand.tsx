import { BookButton, GhostButton } from "./buttons";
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
          <GhostButton href="/visit/" icon="i-wa">
            Ask on WhatsApp
          </GhostButton>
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
