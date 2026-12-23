"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Send } from "lucide-react";

/**
 * Floating WhatsApp enquiry widget, mounted once in the root layout so it shows
 * on every page. A WhatsApp button sits in the bottom-right corner and expands —
 * on hover (desktop) or tap (mobile) — into a one-line bar with the Shery
 * Travels logo, a message input and a send button. Sending opens WhatsApp with
 * the typed message pre-filled; nothing is sent until the user confirms inside
 * WhatsApp. No backend, nothing stored.
 */

// Destination WhatsApp number — digits only, including the country code, no "+".
// TODO: replace this placeholder with the real business number.
const WHATSAPP_NUMBER = "441215297739";

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus the input whenever the bar opens.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Close on outside tap/click (mainly for touch, where there is no hover),
  // but only when the field is empty so a half-typed message is never lost.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node) && !msg.trim()) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, msg]);

  const send = () => {
    const text = msg.trim();
    const url = `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
    window.open(url, "_blank", "noopener,noreferrer");
    // Clear the field and close the bar once the hand-off to WhatsApp is done.
    setMsg("");
    setOpen(false);
  };

  return (
    <div
      ref={ref}
      className="fixed bottom-5 right-5 z-[60] print:hidden"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        if (!msg.trim()) setOpen(false);
      }}
    >
      {/* Expanded bar — right-aligned so it grows leftward from the button. */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        aria-hidden={!open}
        className={`absolute bottom-0 right-0 flex items-center gap-2 rounded-full border border-navy/10 bg-white py-2 pl-3.5 pr-2 shadow-[0_18px_44px_-16px_rgba(26,62,110,0.55)] transition-all duration-300 ease-out ${
          open ? "w-[min(86vw,360px)] opacity-100" : "pointer-events-none w-14 opacity-0"
        }`}
      >
        {/* Brand mark only — crop the lockup so the wordmark is hidden. */}
        <span className="flex h-9 w-[30px] flex-none items-center overflow-hidden">
          <Image
            src="/images/common/common-logo-lockup.webp"
            alt="Shery Travels"
            width={162}
            height={44}
            className="h-11 w-auto max-w-none"
          />
        </span>
        <input
          ref={inputRef}
          type="text"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Type your message…"
          aria-label="Your message"
          tabIndex={open ? 0 : -1}
          className="min-w-0 flex-1 bg-transparent text-[14px] text-navy placeholder:text-navy/45 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send on WhatsApp"
          className="grid h-10 w-10 flex-none place-items-center rounded-full bg-gold text-navy transition-[filter] hover:brightness-105"
        >
          <Send size={17} aria-hidden />
        </button>
      </form>

      {/* Collapsed WhatsApp button. */}
      <button
        type="button"
        aria-label="Chat with us on WhatsApp"
        onClick={() => setOpen(true)}
        className={`wa-fab grid h-14 w-14 place-items-center rounded-full bg-navy text-gold shadow-[0_14px_30px_-8px_rgba(26,62,110,0.6)] transition-opacity duration-200 ${
          open ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden>
          <path d="M16 .4C7.4.4.5 7.3.5 15.9c0 2.8.7 5.5 2.1 7.9L.4 31.6l8-2.1a15.4 15.4 0 007.6 1.9c8.6 0 15.5-7 15.5-15.5S24.6.4 16 .4zm0 28.3c-2.4 0-4.8-.6-6.8-1.9l-.5-.3-4.7 1.2 1.3-4.6-.3-.5a12.7 12.7 0 01-2-6.8C2.9 8.6 8.8 2.9 16 2.9s13 5.7 13 13-5.8 12.8-13 12.8zm7.1-9.5c-.4-.2-2.3-1.1-2.6-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.2 1.5-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3.1-1.9-1.1-1-1.9-2.3-2.2-2.7-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6a.6.6 0 000-.7c-.1-.2-.9-2.2-1.3-3-.3-.7-.6-.6-.9-.7h-.7c-.2 0-.6.1-1 .5-.3.4-1.3 1.3-1.3 3.1s1.4 3.6 1.5 3.9c.2.2 2.6 4 6.3 5.6.9.4 1.6.6 2.1.8.9.3 1.7.2 2.3.1.7-.1 2.3-.9 2.6-1.8.3-.9.3-1.6.2-1.8-.1-.1-.3-.2-.7-.4z" />
        </svg>
      </button>
    </div>
  );
}
