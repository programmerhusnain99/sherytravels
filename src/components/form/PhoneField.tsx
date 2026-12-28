"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import "flag-icons/css/flag-icons.min.css";
import { COUNTRY_CODES, type CountryCode } from "@/data/countryCodes";

/** Lowercase iso2 from a flag emoji's two regional-indicator symbols. */
function iso2(flag: string): string {
  const cp = [...flag].map((c) => c.codePointAt(0) ?? 0);
  if (cp.length < 2) return "";
  return String.fromCharCode(cp[0] - 0x1f1e6 + 97, cp[1] - 0x1f1e6 + 97);
}

const DEFAULT = COUNTRY_CODES[0]; // United Kingdom

function Flag({ flag }: { flag: string }) {
  return <span className={`fi fi-${iso2(flag)} flex-none rounded-[2px]`} style={{ width: 22, height: 16 }} aria-hidden />;
}

/**
 * Phone input with a searchable country selector (flags + names + dial codes),
 * UK selected by default. Flags are bundled via flag-icons (no external CDN).
 * Submits the local number as `phone` and the dial code as `code`.
 */
export function PhoneField({
  id,
  required = false,
  placeholder = "121 000 0000",
}: {
  id?: string;
  required?: boolean;
  placeholder?: string;
}) {
  const [selected, setSelected] = useState<CountryCode>(DEFAULT);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (open) searchRef.current?.focus();
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRY_CODES;
    return COUNTRY_CODES.filter((c) => c.name.toLowerCase().includes(q) || c.code.includes(q));
  }, [query]);

  return (
    <div ref={rootRef} className="relative">
      <div className="flex items-stretch overflow-hidden rounded-lg border-[1.5px] border-navy/15 bg-white transition-colors focus-within:border-navy/40">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label="Select country code"
          aria-expanded={open}
          className="flex flex-none items-center gap-1.5 border-r border-navy/15 px-2.5 text-navy transition-colors hover:bg-ice"
        >
          <Flag flag={selected.flag} />
          <span className="text-[14px] font-medium">{selected.code}</span>
          <ChevronDown size={14} className="text-navy/50" />
        </button>
        <input
          id={id}
          name="phone"
          type="tel"
          required={required}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent px-3.5 py-3 text-[16px] font-medium text-navy outline-none placeholder:text-navy/40 dt:text-[15px]"
        />
      </div>
      {/* Submitted alongside the number so the email shows the full dialling code. */}
      <input type="hidden" name="code" value={selected.code} />

      {open && (
        <div className="absolute left-0 z-50 mt-1.5 w-full min-w-[260px] max-w-[340px] overflow-hidden rounded-xl border border-navy/15 bg-white shadow-[0_24px_50px_-18px_rgba(26,62,110,0.4)]">
          <div className="border-b border-navy/10 p-2">
            <div className="flex items-center gap-2 rounded-lg border border-navy/15 px-2.5 focus-within:border-navy/40">
              <Search size={15} className="flex-none text-navy/40" />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search country"
                className="w-full bg-transparent py-2 text-[14px] text-navy outline-none placeholder:text-navy/40"
              />
            </div>
          </div>
          <ul role="listbox" className="max-h-[220px] overflow-y-auto py-1">
            {filtered.map((c) => (
              <li key={c.name}>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(c);
                    setOpen(false);
                    setQuery("");
                  }}
                  className={`flex w-full items-center gap-3 px-3 py-2 text-left text-[14px] transition-colors hover:bg-ice ${
                    c.name === selected.name ? "bg-ice" : ""
                  }`}
                >
                  <Flag flag={c.flag} />
                  <span className="flex-1 text-navy">{c.name}</span>
                  <span className="text-navy/50">{c.code}</span>
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-3 py-3 text-center text-[13px] text-navy/50">No country found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
