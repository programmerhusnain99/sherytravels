"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { ClampScroll } from "@/components/ui/ClampScroll";
import { RAMADAN } from "@/data/packages/ramadanContent";

const KAABA_CLOCK = "/images/umrah/pages/index/highlight.png";
const INITIAL = 2;
const STEP = 3;

/**
 * "What sets us apart" bento. Desktop shows the render anchor + all seven
 * feature cards (3×3). Mobile reveals two cards, then three more per tap with a
 * card-in animation, until all are shown.
 */
export function FeatureBento() {
  const items = RAMADAN.features.items;
  const [visible, setVisible] = useState(INITIAL);
  const remaining = items.length - visible;

  return (
    <div className="grid grid-cols-1 gap-4 dt:grid-cols-3 dt:gap-5">
      {/* Anchor tile — full render shown, caption below (no overlap) */}
      <div className="card-in relative flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-[#102a4d] text-white dt:row-span-2">
        <div className="relative min-h-[280px] flex-1">
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-4 h-[220px] w-[220px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(219,183,37,0.25),transparent_70%)] dt:h-[300px] dt:w-[300px]" />
          <Image src={KAABA_CLOCK} alt="The Kaaba and the Makkah Clock Tower" fill sizes="(max-width:900px) 100vw, 360px" className="object-contain object-center p-5" />
        </div>
        <div className="px-6 pb-6 pt-1">
          <p className="font-serif text-[20px] font-bold leading-snug dt:text-[22px]">Your Ramadan, handled end to end</p>
          <p className="mt-1.5 text-[13px] font-light text-white/75">From your niyyah to your final Ziyarat — seven ways we carry the load for you.</p>
        </div>
      </div>

      {items.map(({ Icon, title, body }, i) => {
        const shown = i < visible;
        return (
          <div
            key={`${i}-${shown}`}
            className={`card-in group relative overflow-hidden rounded-2xl border border-navy/10 bg-gradient-to-br from-white to-ice/40 p-5 shadow-[0_18px_44px_-30px_rgba(26,62,110,0.5)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_34px_60px_-30px_rgba(26,62,110,0.45)] ${shown ? "" : "hidden dt:block"}`}
          >
            <span aria-hidden className="pointer-events-none absolute -right-7 -top-7 h-24 w-24 rounded-full bg-gold/0 blur-2xl transition-colors duration-300 group-hover:bg-gold/25" />
            <span aria-hidden className="pointer-events-none absolute right-2 top-0 font-serif text-[52px] font-bold leading-none text-navy/[0.05] transition-colors duration-300 group-hover:text-gold/20">{String(i + 1).padStart(2, "0")}</span>
            <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-gold to-[#b4871a] text-navy shadow-[0_12px_24px_-10px_rgba(219,183,37,0.7)] ring-4 ring-gold/10 transition-transform duration-300 group-hover:-rotate-6"><Icon size={22} aria-hidden /></span>
            <h3 className="relative mt-3.5 font-serif text-[15.5px] font-bold leading-tight text-navy">{title}</h3>
            <span aria-hidden className="relative mt-2.5 block h-[3px] w-9 rounded-full bg-gradient-to-r from-gold to-gold/0" />
            <ClampScroll lines={4} className="relative mt-2.5 text-[13px] leading-relaxed text-navy/65">
              <p className="font-light text-pretty">{body}</p>
            </ClampScroll>
          </div>
        );
      })}

      {/* See-more button — mobile only */}
      {remaining > 0 && (
        <div className="dt:hidden">
          <button
            type="button"
            onClick={() => setVisible((v) => Math.min(v + STEP, items.length))}
            className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-navy to-[#14325a] px-6 py-4 text-[14px] font-bold text-white shadow-[0_20px_42px_-20px_rgba(26,62,110,0.85)] transition-transform active:scale-[0.98]"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-gold to-[#b4871a] text-navy transition-transform duration-300 group-active:translate-y-0.5">
              <ChevronDown size={17} aria-hidden />
            </span>
            See {remaining} more feature{remaining > 1 ? "s" : ""}
          </button>
        </div>
      )}
    </div>
  );
}
