/** Single source of truth for site facts. */

export type Fact<T> = {
  value: T;
  /** false until the client confirms */
  confirmed: boolean;
  /** optional note about what is still needed */
  note?: string;
};

const c = <T>(value: T, note?: string): Fact<T> => ({ value, confirmed: false, note });
const ok = <T>(value: T): Fact<T> => ({ value, confirmed: true });

export const site = {
  name: ok("Aishanya Aesthetic Centre"),
  doctor: {
    name: ok("Dr. Saloni Sinha"),
    qualifications: ok("MBBS, MS (ENT), Fellowship in Rhinoplasty, Fellowship in Facial Aesthetic Surgery"),
    registration: ok("Delhi Medical Council reg. no. 57646"),
    experience: ok("More than 20 years in medicine"),
    languages: ok(["English", "Hindi"] as const),
    consultLength: ok("30 to 45 minutes"),
    role: ok("ENT, Rhinoplasty and Facial Aesthetic Surgeon"),
  },
  address: ok(
    "Room No. 1, A2/108, Major Deepak Tyagi Marg, Block A2, Janakpuri, New Delhi 110058",
  ),
  insideOf: ok("Prabhu Specialist Clinic"),
  landmark: ok("Major Deepak Tyagi Marg, Block A2, Janakpuri"),
  phone: ok("+91 70422 27844"),
  whatsapp: ok("+91 70422 27844"),
  email: ok("aishanyaaestheticcentre@gmail.com"),
  mapsUrl: ok("https://maps.app.goo.gl/TSxDVEg4cB4HKGJX9"),
  domain: ok("www.aishanyaaesthetic.in"),
  socials: {
    instagram: ok("https://instagram.com/aishanya.aesthetic.centre"),
    facebook: ok("https://facebook.com/AishanyaAestheticCentre"),
    youtube: ok("https://www.youtube.com/@aishanyaaestheticcentre6452"),
  },
  emergency: ok("Medical emergency? Call 108 or 112."),
  hoursNote: ok("Closed on Thursdays and on some public holidays"),
} as const;

/** Clinic hours in 24h time, keyed by JS weekday (0 = Sunday). */
export const HOURS: Record<number, readonly [number, number] | null> = {
  0: [12, 15],
  1: [16, 20.5],
  2: [16, 20.5],
  3: [16, 20.5],
  4: null,
  5: [16, 20.5],
  6: [16, 20.5],
};

export const HOURS_SUMMARY =
  "Mon, Tue, Wed, Fri, Sat 4 pm to 8:30 pm · Sun 12 pm to 3 pm · Thu closed";

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

export function waHref(phone: string, message?: string) {
  const num = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${num}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

/** Visible option text of the booking form's preferred-time select (WaysToBook). */
const TIME_LABELS: Record<string, string> = {
  morning: "Sunday morning slot",
  afternoon: "Sunday afternoon",
  evening: "Weekday evening",
};

/** One line, no WhatsApp formatting characters, capped so the message stays tidy. */
function waField(value: string, cap = 200) {
  return value
    .replace(/[\r\n]+/g, " ")
    .replace(/[*_~`]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, cap);
}

/**
 * Booking form -> WhatsApp deep link. One `*Label:* value` line per field, in
 * form order, using each field's visible label. Empty fields are left out;
 * the honeypot and the consent checkbox never appear (the agreement line
 * stands in for the checkbox). Message is capped at 1,500 characters.
 */
export function bookingWhatsappUrl(values: {
  name: string;
  phone: string;
  time?: string;
  topic?: string;
}) {
  const lines = [
    `Hello ${site.doctor.name.value}, I would like to request an appointment.`,
    "",
    `*Your name:* ${waField(values.name)}`,
    `*Mobile number:* ${waField(values.phone)}`,
  ];
  if (values.time) {
    lines.push(`*Preferred time:* ${TIME_LABELS[values.time] ?? waField(values.time)}`);
  }
  if (values.topic) {
    lines.push(`*What would you like to discuss?:* ${waField(values.topic)}`);
  }
  lines.push(
    "",
    "I agree to be contacted about this appointment.",
    `Sent from ${site.domain.value}`,
  );
  return waHref(site.whatsapp.value, lines.join("\n").slice(0, 1500));
}
