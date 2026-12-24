"use client";

import { useState } from "react";
import { RotateCw } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { buttonClasses } from "@/components/ui/button-styles";
import { Honeypot } from "@/components/form/Honeypot";
import { PhoneField } from "@/components/form/PhoneField";
import { CaptchaField } from "@/components/form/CaptchaField";
import { submitEnquiry } from "@/lib/enquiry";
import { inputClasses, selectClasses, labelClasses, fieldWrapClasses } from "@/components/form/formStyles";

/**
 * Reusable inquiry form (General / Transportation / Package) used on the
 * About and Contact pages — mirrors the 3 inquiry types from the live site.
 */
export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-navy/10 bg-white p-8 text-center shadow-[0_30px_64px_-26px_rgba(26,62,110,0.3)]">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-lightblue text-navy">
          <Icon name="check" size={28} />
        </div>
        <h3 className="font-serif text-[20px] font-bold text-navy">Thank you</h3>
        <p className="mx-auto mt-2 max-w-[340px] text-[14px] text-navy/75">
          Your inquiry has been received. A travel expert will contact you as soon as possible (usually within 2 hours).
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-navy/15 px-4 py-2 text-[13.5px] font-medium text-navy/70 transition-colors hover:border-gold hover:text-navy"
        >
          <RotateCw size={15} /> Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setStatus("sending");
        const ok = await submitEnquiry(e.currentTarget, "Contact page form");
        setStatus(ok ? "success" : "error");
      }}
      className={`flex flex-col gap-4 rounded-2xl border border-navy/10 bg-white p-6 shadow-[0_30px_64px_-26px_rgba(26,62,110,0.3)] dt:p-8 ${compact ? "" : ""}`}
    >
      <Honeypot />
      <div className={fieldWrapClasses}>
        <label htmlFor="cf-type" className={labelClasses}>Inquiry type</label>
        <select id="cf-type" name="type" className={selectClasses} defaultValue="General Inquiry">
          <option>General Inquiry</option>
          <option>Transportation Inquiry</option>
          <option>Package Inquiry</option>
        </select>
      </div>

      <div className="grid gap-4 dt:grid-cols-2">
        <div className={fieldWrapClasses}>
          <label htmlFor="cf-name" className={labelClasses}>Your Name</label>
          <input id="cf-name" name="name" required className={inputClasses} placeholder="Full name" />
        </div>
        <div className={fieldWrapClasses}>
          <label htmlFor="cf-phone" className={labelClasses}>Phone</label>
          <PhoneField id="cf-phone" required />
        </div>
      </div>

      <div className={fieldWrapClasses}>
        <label htmlFor="cf-email" className={labelClasses}>Email</label>
        <input id="cf-email" name="email" type="email" className={inputClasses} placeholder="you@example.com" />
      </div>

      <div className={fieldWrapClasses}>
        <label htmlFor="cf-message" className={labelClasses}>Message</label>
        <textarea id="cf-message" name="message" rows={compact ? 3 : 4} className={`${inputClasses} resize-none`} placeholder="How can we help with your pilgrimage?" />
      </div>

      <CaptchaField />
      {status === "error" && (
        <p className="text-[13px] font-medium text-red-600">
          Sorry, something went wrong. Please try again, or message us on WhatsApp.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className={buttonClasses({ variant: "gold", size: "lg", className: "mt-1 w-full disabled:opacity-60" })}
      >
        {status === "sending" ? "Sending…" : "Send Inquiry"}
      </button>
    </form>
  );
}
