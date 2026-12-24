"use client";

import { useState } from "react";
import { RotateCw } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import { buttonClasses } from "@/components/ui/button-styles";
import { Honeypot } from "@/components/form/Honeypot";
import { submitEnquiry } from "@/lib/enquiry";
import {
  inputClasses,
  selectClasses,
  labelClasses,
  fieldWrapClasses,
} from "@/components/form/formStyles";

const FROM_CITIES = [
  "New York",
  "Chicago",
  "Los Angeles",
  "Washington DC",
  "Dallas",
  "Houston",
  "Atlanta",
];

const EMPTY = {
  name: "",
  phone: "",
  dates: "",
  from: "",
  persons: "",
  message: "",
};

/**
 * Homepage enquiry form. Mirrors InquiryModal's controlled-form + success-state
 * pattern. Mobile: solid white, stacked fields. Desktop: frosted card, 2-col rows.
 */
export function FormEnquiry() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [values, setValues] = useState(EMPTY);

  const set = (key: keyof typeof EMPTY) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setValues((v) => ({ ...v, [key]: e.target.value }));

  return (
    <div className="bg-white p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.5)] dt:rounded-[22px] dt:bg-white/95 dt:p-9 dt:backdrop-blur-md">
      {status === "success" ? (
        <div className="py-8 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-lightblue text-navy">
            <Icon name="check" size={28} />
          </div>
          <h3 className="font-serif text-[20px] font-bold text-navy">Thank you</h3>
          <p className="mx-auto mt-2 max-w-[340px] text-[14px] text-navy/75">
            Your inquiry has been received. A travel expert will contact you as soon as possible (usually within 2 hours).
          </p>
          <button
            type="button"
            onClick={() => { setValues(EMPTY); setStatus("idle"); }}
            className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-navy/15 px-4 py-2 text-[13.5px] font-medium text-navy/70 transition-colors hover:border-gold hover:text-navy"
          >
            <RotateCw size={15} /> Send another
          </button>
        </div>
      ) : (
        <>
          <h3 className="font-serif text-[22px] font-bold leading-tight text-navy dt:text-[24px]">
            Inquire Now
          </h3>
          <p className="mt-1.5 text-[14px] text-navy/75">We&apos;ll get back as soon as possible (usually within 2 hours)</p>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setStatus("sending");
              const ok = await submitEnquiry(e.currentTarget, "Homepage enquiry form");
              setStatus(ok ? "success" : "error");
            }}
            className="mt-6 flex flex-col gap-4"
          >
            <Honeypot />
            {/* Row 1 — Name / Phone */}
            <div className="grid grid-cols-1 gap-4 dt:grid-cols-2">
              <label className={fieldWrapClasses}>
                <span className={labelClasses}>Your Name</span>
                <input
                  name="name"
                  type="text"
                  required
                  value={values.name}
                  onChange={set("name")}
                  className={inputClasses}
                  placeholder="Full name"
                />
              </label>
              <label className={fieldWrapClasses}>
                <span className={labelClasses}>Phone Number</span>
                <input
                  name="phone"
                  type="tel"
                  required
                  value={values.phone}
                  onChange={set("phone")}
                  className={inputClasses}
                  placeholder="+44 121 000 0000"
                />
              </label>
            </div>

            {/* Row 2 — Travel dates / Persons */}
            <div className="grid grid-cols-2 gap-4">
              <label className={fieldWrapClasses}>
                <span className={labelClasses}>Travel Dates</span>
                <input
                  name="dates"
                  type="text"
                  value={values.dates}
                  onChange={set("dates")}
                  className={inputClasses}
                  placeholder="Select dates"
                />
              </label>
              <label className={fieldWrapClasses}>
                <span className={labelClasses}>Persons</span>
                <input
                  name="persons"
                  type="text"
                  value={values.persons}
                  onChange={set("persons")}
                  className={inputClasses}
                  placeholder="2 adults"
                />
              </label>
            </div>

            {/* From */}
            <label className={fieldWrapClasses}>
              <span className={labelClasses}>Travelling From</span>
              <select
                name="from"
                value={values.from}
                onChange={set("from")}
                className={selectClasses}
              >
                <option value="">Select city</option>
                {FROM_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            {/* Message */}
            <label className={fieldWrapClasses}>
              <span className={labelClasses}>Message</span>
              <textarea
                name="message"
                rows={3}
                value={values.message}
                onChange={set("message")}
                className={`${inputClasses} resize-none`}
                placeholder="Tell us about your journey plans..."
              />
            </label>

            {status === "error" && (
              <p className="text-[13px] font-medium text-red-600">
                Sorry, something went wrong. Please try again, or message us on WhatsApp.
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className={buttonClasses({
                variant: "gold",
                size: "lg",
                className: "mt-1 w-full uppercase tracking-[0.06em] disabled:opacity-60",
              })}
            >
              {status === "sending" ? "Sending…" : "Send Inquiry"}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
