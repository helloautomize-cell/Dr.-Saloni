"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/art/sprite";
import { bookingWhatsappUrl, site, telHref, waHref } from "@/lib/site-config";
import { enquirySchema } from "@/lib/form-schema";
import { track } from "@/lib/analytics";

/** Visit page: call / WhatsApp / call-back form cards (.vw). */
export function WaysToBook() {
  const [error, setError] = useState<string | null>(null);
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const sentHead = useRef<HTMLElement>(null);

  useEffect(() => {
    sentHead.current?.focus();
  }, [sentUrl]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      time: String(fd.get("time") ?? "") || undefined,
      topic: String(fd.get("topic") ?? "") || undefined,
      consent: fd.get("consent") === "on",
      website: String(fd.get("website") ?? ""), // honeypot
    };
    if (data.website) return; // bot: ignore silently
    const parsed = enquirySchema.safeParse(data);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setError(null);
    const url = bookingWhatsappUrl(parsed.data);
    // Open inside the submit handler so the user gesture is preserved and
    // popup blockers stay out of the way. "noopener" in the features string
    // makes window.open return null even on success, so sever opener manually.
    if (window.matchMedia("(pointer: coarse)").matches) {
      window.location.href = url;
    } else {
      const w = window.open(url, "_blank");
      if (w) w.opener = null;
      else window.location.href = url;
    }
    track("whatsapp_click", { placement: "booking_form" });
    track("generate_lead", { form_type: "booking_whatsapp" });
    setSentUrl(url);
  }

  return (
    <div className="vw-grid">
      <a
        className="vw vw-call rv"
        href={telHref(site.phone.value)}
        onClick={() => track("click_call")}
      >
        <Icon id="i-phone" />
        <span className="vw-k">Call</span>
        <b>{site.phone.value}</b>
        <small>During clinic hours</small>
        <span className="vw-go">
          <Icon id="i-arrow" />
        </span>
      </a>
      <a
        className="vw vw-wa rv"
        style={{ ["--d" as string]: ".06s" }}
        href={waHref(site.whatsapp.value, "Hello, I would like to book a consultation.")}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("click_whatsapp")}
      >
        <Icon id="i-wa" />
        <span className="vw-k">WhatsApp</span>
        <b>Message us any time</b>
        <small>We reply during clinic hours</small>
        <span className="vw-go">
          <Icon id="i-arrow" />
        </span>
      </a>
      <form
        className="vw vw-form rv"
        style={{ ["--d" as string]: ".12s" }}
        onSubmit={submit}
        action="/api/enquiry/"
        method="post"
        noValidate
      >
        <span className="vw-k">Request a call back</span>
        <label>
          Your name
          <input type="text" name="name" autoComplete="name" placeholder="Full name" required />
        </label>
        <label>
          Mobile number
          <input type="tel" name="phone" autoComplete="tel" placeholder="+91" required />
        </label>
        <label>
          Preferred time
          <select name="time">
            <option value="">Any time</option>
            <option value="morning">Sunday morning slot</option>
            <option value="afternoon">Sunday afternoon</option>
            <option value="evening">Weekday evening</option>
          </select>
        </label>
        <label>
          What would you like to discuss? <small>(one line)</small>
          <input
            type="text"
            name="topic"
            maxLength={60}
            placeholder="e.g. dark patches on cheeks"
          />
        </label>
        {/* honeypot: hidden from humans, bots fill it */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }}
        />
        <label className="vw-chk">
          <input type="checkbox" name="consent" />I agree to be contacted about my appointment. My
          details are used only for this, as set out in the privacy policy.
        </label>
        {error ? (
          <p role="alert" style={{ color: "var(--alert)", fontSize: 14, margin: "4px 0 0" }}>
            {error}
          </p>
        ) : null}
        {sentUrl ? (
          <div className="vw-sent" role="status" aria-live="polite">
            <b tabIndex={-1} ref={sentHead}>
              Your message is ready in WhatsApp
            </b>
            <small>
              Press Send in WhatsApp to request your appointment. {site.doctor.name.value}&rsquo;s
              team will confirm your time by WhatsApp or phone.
            </small>
            <div className="vw-sent-links">
              <a href={sentUrl} target="_blank" rel="noopener noreferrer">
                Open WhatsApp again
              </a>
              <a href={telHref(site.phone.value)}>No WhatsApp? Call {site.phone.value}</a>
              <button type="button" onClick={() => setSentUrl(null)}>
                Edit details
              </button>
            </div>
          </div>
        ) : (
          <>
            <button className="vw-btn" type="submit">
              <Icon id="i-wa" />
              Send on WhatsApp
            </button>
            <small className="vw-safe">
              WhatsApp opens with your details written for you. Press Send in WhatsApp to finish.
            </small>
            <noscript>
              <a
                className="vw-safe"
                href={waHref(
                  site.whatsapp.value,
                  `Hello ${site.doctor.name.value}, I would like to request an appointment.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                No JavaScript? Open WhatsApp to send your request.
              </a>
            </noscript>
          </>
        )}
        <small className="vw-safe">
          Please do not share medical details here. The doctor will ask in person.
        </small>
      </form>
    </div>
  );
}
