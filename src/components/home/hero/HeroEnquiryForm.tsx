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

/** Hero enquiry card. Desktop: 5-field row. Mobile: Journey + Phone only. */
export function HeroEnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  return (
    <div className="rounded-2xl border border-navy/10 bg-white p-5 shadow-[0_30px_64px_-26px_rgba(26,62,110,0.4)] dt:p-7">
      {status === "success" ? (
        <div className="flex items-center gap-4 py-2">
          <div className="grid h-12 w-12 flex-none place-items-center rounded-full bg-lightblue text-navy">
            <Icon name="check" size={26} />
          </div>
          <div>
            <div className="font-serif text-[18px] font-bold text-navy">Enquiry sent</div>
            <div className="text-[13.5px] text-navy/75">A travel expert will reply as soon as possible (usually within 2 hours).</div>
          </div>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            aria-label="Send another enquiry"
            className="ml-auto grid h-10 w-10 flex-none place-items-center rounded-full border border-navy/15 text-navy/70 transition-colors hover:border-gold hover:text-navy"
          >
            <RotateCw size={17} />
          </button>
        </div>
      ) : (
        <>
          <div className="mb-4 flex flex-col gap-1 dt:flex-row dt:items-baseline dt:justify-between">
            <div className="font-serif text-[18px] font-bold text-navy dt:text-[19px]">Plan your journey</div>
            <div className="text-[13px] text-navy/80">A travel expert replies as soon as possible (usually within 2 hours)</div>
          </div>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setStatus("sending");
              const ok = await submitEnquiry(e.currentTarget, "Homepage hero form");
              setStatus(ok ? "success" : "error");
            }}
            className="flex flex-col gap-3.5"
          >
            <Honeypot />
            <div className="grid grid-cols-1 gap-3 dt:grid-cols-4 dt:gap-3.5">
              <label className={fieldWrapClasses}>
                <span className={labelClasses}>Journey</span>
                <select name="journey" className={selectClasses} defaultValue="Umrah Package" aria-label="Journey">
                  <option>Umrah Package</option>
                  <option>Hajj Package</option>
                  <option>Transport only</option>
                </select>
              </label>

              <label className={fieldWrapClasses}>
                <span className={labelClasses}>Departure date</span>
                <input name="departure" type="text" className={inputClasses} placeholder="Select date" />
              </label>

              <label className={fieldWrapClasses}>
                <span className={labelClasses}>Travellers</span>
                <input name="travellers" type="text" className={inputClasses} placeholder="2 adults" />
              </label>

              <label className={fieldWrapClasses}>
                <span className={labelClasses}>Phone number</span>
                <PhoneField required />
              </label>
            </div>

            <div className="flex flex-col gap-3 dt:flex-row dt:items-center dt:justify-between dt:gap-4">
              <CaptchaField />
              <button
                type="submit"
                disabled={status === "sending"}
                className={buttonClasses({ variant: "gold", size: "md", className: "w-full dt:w-auto dt:py-3.5 disabled:opacity-60" })}
              >
                {status === "sending" ? "Sending…" : "Send Enquiry"}
              </button>
            </div>
          </form>
          {status === "error" && (
            <p className="mt-3 text-[13px] font-medium text-red-600">
              Sorry, something went wrong. Please try again, or message us on WhatsApp.
            </p>
          )}
        </>
      )}
    </div>
  );
}
