"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Button } from "@/components/ui/Button";
import { ClampScroll } from "@/components/ui/ClampScroll";
import { Reveal } from "@/components/motion/Reveal";

type Tile = {
  title: string;
  href: string;
  src: string;
};

const TILES: Tile[] = [
  { title: "Ziyarat in Makkah", href: "/ziyarat/", src: "/images/home/ziyarat/ziyarat-2.jpg" },
  { title: "Ziyarat in Madinah", href: "/ziyarat/", src: "/images/home/ziyarat/ziyarat-1.jpg" },
  { title: "Jabal al-Noor & Cave of Hira", href: "/ziyarat/", src: "/images/home/ziyarat/ziyarat-3.jpg" },
  { title: "Quba Mosque", href: "/ziyarat/", src: "/images/home/ziyarat/ziyarat-4.jpg" },
  { title: "Masjid an-Nabawi", href: "/ziyarat/", src: "/images/home/ziyarat/ziyarat-5.jpg" },
];

// Navy gradient scrim over the lower half of each tile.
const SCRIM =
  "bg-[linear-gradient(180deg,rgba(26,62,110,0)_32%,rgba(26,62,110,0.8)_72%,rgba(26,62,110,0.96)_100%)]";

/**
 * Section 4 — "Find The Perfect Package For Umrah".
 * Horizontal deck with prev/next arrow controls (desktop) + CSS swipe (mobile).
 * Content is rendered in JSX (server-prerendered in the HTML) for SEO.
 */
export function PerfectPackages({
  eyebrow,
  headingBefore = "Walk Through Sacred ",
  headingAccent = "Ziyarat",
  headingClassName = "text-[29px] leading-[1.22] dt:text-[40px] dt:leading-[1.16]",
  description,
  clampLines,
  viewAllHref,
  py = "pb-12 pt-12 dt:pb-16 dt:pt-20",
}: {
  eyebrow?: string;
  headingBefore?: string;
  headingAccent?: string;
  headingClassName?: string;
  description?: string;
  clampLines?: number;
  viewAllHref?: string;
  py?: string;
} = {}) {
  const deck = useRef<HTMLDivElement>(null);

  const scrollByCards = (dir: 1 | -1) => {
    const el = deck.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-tile]");
    const step = card ? card.offsetWidth + 12 : 300;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <Section bg="white" className={py}>
      <Container className="mb-[26px] dt:mb-10 dt:flex dt:items-end dt:justify-between dt:gap-6">
        <Reveal as="div">
          {eyebrow && <Eyebrow align="left" className="mb-3">{eyebrow}</Eyebrow>}
          <AccentHeading
            as="h2"
            before={headingBefore}
            accent={headingAccent}
            className={headingClassName}
          />
          {clampLines ? (
            <ClampScroll lines={clampLines} className="mt-3 max-w-[720px] text-[15.5px] leading-[1.65] text-navy/85 dt:text-[16.5px] dt:leading-[1.68]">
              <p className="font-light text-pretty">
                {description ??
                  "Visit the blessed sites of Makkah and Madinah with knowledgeable guides — from Jabal al-Noor and the Cave of Hira to Quba Mosque and Masjid an-Nabawi, every stop brings your journey closer to its meaning."}
              </p>
            </ClampScroll>
          ) : (
            <p className="mt-3 max-w-[720px] text-[15.5px] font-light leading-[1.65] text-navy/85 dt:text-[16.5px] dt:leading-[1.68]">
              {description ??
                "Visit the blessed sites of Makkah and Madinah with knowledgeable guides — from Jabal al-Noor and the Cave of Hira to Quba Mosque and Masjid an-Nabawi, every stop brings your journey closer to its meaning."}
            </p>
          )}
          {viewAllHref && (
            <Button href={viewAllHref} variant="navy" size="md" className="mt-6 uppercase tracking-[0.06em]">
              View all Ziyarat
              <ArrowRight size={17} aria-hidden />
            </Button>
          )}
        </Reveal>

        {/* Prev / next controls (mobile + desktop) */}
        <div className="mt-6 flex flex-none items-center gap-3 dt:mt-0">
          <button
            type="button"
            aria-label="Previous packages"
            onClick={() => scrollByCards(-1)}
            className="grid h-[46px] w-[46px] place-items-center rounded-full bg-navy text-white transition-colors hover:bg-navy/90"
          >
            <ArrowLeft size={20} />
          </button>
          <button
            type="button"
            aria-label="Next packages"
            onClick={() => scrollByCards(1)}
            className="grid h-[46px] w-[46px] place-items-center rounded-full bg-gold text-navy transition-[filter] hover:brightness-105"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </Container>

      {/* Small-gap band (square image corners, full-bleed to the screen edges).
          A gentle diverging/concave curve is carved into the top and bottom
          centre with ice-coloured arcs. */}
      <div className="relative overflow-hidden">
        <div
          ref={deck}
          className="flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-pl-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TILES.map((tile) => (
            <Link
              key={tile.href + tile.title}
              data-tile
              href={tile.href}
              aria-label={`${tile.title} — Explore ziyarat tours`}
              className="group relative h-[360px] w-full flex-none snap-start overflow-hidden bg-lightblue sm:w-[calc((100%-8px)/2)] lg:w-[calc((100%-16px)/3)] dt:h-[440px] xl:w-[calc((100%-24px)/4)] 2xl:w-[calc((100%-32px)/5)]"
            >
                <Image
                  src={tile.src}
                  alt={tile.title}
                  fill
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, (max-width:1280px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div aria-hidden className={`absolute inset-0 ${SCRIM}`} />
                <div className="absolute inset-x-[22px] bottom-9 dt:inset-x-7 dt:bottom-11">
                  <h3 className="mb-4 font-serif text-[20px] font-bold leading-[1.28] text-white text-balance dt:text-[22px]">
                    {tile.title}
                  </h3>
                  <span className="inline-flex items-center gap-2 rounded-md bg-gold px-[18px] py-3 text-[13px] font-bold text-navy transition group-hover:brightness-105">
                    Explore Ziyarat
                    <ArrowRight size={16} aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Concave (diverging-lens) curve — ice arcs dip into the top & bottom centre */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[-74px] z-10 h-[100px] w-[150%] -translate-x-1/2 rounded-[50%] bg-white"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 bottom-[-74px] z-10 h-[100px] w-[150%] -translate-x-1/2 rounded-[50%] bg-white"
          />
        </div>
    </Section>
  );
}
