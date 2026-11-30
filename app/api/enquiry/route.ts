import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/form-schema";
import { bookingWhatsappUrl } from "@/lib/site-config";

/**
 * POST /api/enquiry — no-JavaScript path for the booking form.
 * With JS the form's onSubmit intercepts and opens WhatsApp directly, so
 * this route only runs when JS is off: it re-validates with the shared
 * schema and 303-redirects to the same wa.me URL. Honeypot hits and
 * invalid posts go quietly back to /visit/#book.
 * The website never emails, stores or logs appointment requests.
 */
export async function POST(req: NextRequest) {
  const fd = await req.formData();
  const parsed = enquirySchema.safeParse({
    name: String(fd.get("name") ?? ""),
    phone: String(fd.get("phone") ?? ""),
    time: String(fd.get("time") ?? "") || undefined,
    topic: String(fd.get("topic") ?? "") || undefined,
    consent: fd.get("consent") === "on",
    website: String(fd.get("website") ?? ""), // honeypot
  });
  const back = new URL("/visit/#book", req.url);
  if (!parsed.success || parsed.data.website) {
    return NextResponse.redirect(back, 303);
  }
  return NextResponse.redirect(bookingWhatsappUrl(parsed.data), 303);
}
