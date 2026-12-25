import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { HeroEnquiryForm } from "@/components/home/hero/HeroEnquiryForm";
import { HERO_DESCRIPTION } from "@/components/sections/heroCopy";
import { PackageGrid } from "@/components/home/packages/PackageGrid";
import { UmrahPackagesCommon } from "@/components/umrah/UmrahPackagesCommon";
import { ClampScroll } from "@/components/ui/ClampScroll";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { type PackageCard } from "@/data/home/packageCards";
import { pageImages } from "@/lib/umrahImages";

export interface PackageTier {
  star: string; // e.g. "3 Star"
  nights: string; // e.g. "7 Nights"
  split: string; // e.g. "4 In Makkah & 3 In Madina"
  rooms: { room: string; price: string }[];
}
export interface PackageHighlight {
  title: string;
  body: string;
}
export interface PackageFaq {
  q: string;
  a: string;
}
export interface PackageWhyCard {
  Icon: LucideIcon;
  title: string;
  body: string;
}
/** A section heading block — the last word of `heading` renders as the gold accent. */
export interface PackageSectionHead {
  eyebrow?: string;
  heading: string;
  description?: string;
}
export interface PackageLandingData {
  path: string;
  title: string;
  description: string;
  crumb: string;
  heroImage: string;
  /** Folder key under public/images/umrah/pages/<imageKey>/ for owner photos. */
  imageKey: string;
  h1: string;
  packagesHeading?: string;
  tiers: PackageTier[];

  /* Legacy content fields — superseded by the per-season fields below and no
     longer read by this template. Kept optional so existing data (Ramadan)
     still type-checks. */
  heroIntro?: string[];
  highlightHeading?: string;
  highlightIntro?: string[];
  highlights?: PackageHighlight[];
  planHeading?: string;
  planParagraphs?: string[];
  faq?: PackageFaq[];

  /* ── Optional per-season content. When set, the shared template renders this
     page's own copy in place of the shared defaults. Pages that omit these
     (e.g. Ramadan) keep the shared lower-half copy unchanged. ── */
  /** Paragraph(s) shown under the H1 in the hero (replaces the shared blurb). */
  heroParagraphs?: string[];
  /** "Customise your package" banner copy. `accent` must be a word within `title`. */
  custom?: { title: string; accent?: string; description: string };
  /** "Why Shery Travels" dark section with four icon cards. */
  why?: PackageSectionHead & { cards: PackageWhyCard[] };
  /** "Explore more" showcase heading + intro. */
  explore?: PackageSectionHead;
  /** Numbered "highlights" editorial section. */
  highlightsSection?: PackageSectionHead & { items: PackageHighlight[] };
  /** Closing enquiry CTA copy. */
  cta?: PackageSectionHead;
  /** FAQ intro + items for this page. */
  faqContent?: { intro?: string; items: PackageFaq[] };
}

/** Splits a heading so the last word renders as the gold accent. */
function splitHeading(text: string): { before: string; accent: string } {
  const words = text.trim().split(/\s+/);
  const accent = words.pop() ?? "";
  return { before: words.length ? words.join(" ") + " " : "", accent };
}

/** Maps a PackageSectionHead into the eyebrow/headingBefore/headingAccent/description props the section components expect. */
function sectionHead(s: PackageSectionHead) {
  const { before, accent } = splitHeading(s.heading);
  return { eyebrow: s.eyebrow, headingBefore: before, headingAccent: accent, description: s.description };
}

const DEFAULT_TRAIL = [
  { name: "Home", path: "/" },
  { name: "Umrah Packages", path: "/umrah-packages/" },
];

/**
 * Shared template for seasonal Umrah landing pages (Ramadan, December).
 * Section order is identical to the tier pages (3/4/5-star): a hero and the
 * package cards, then the shared lower half via <UmrahPackagesCommon>
 * (Custom package → Why choose us → Explore more → Spiritual highlights →
 * enquiry form → FAQ). Seasonal-specific fields (highlights, plan, faq) stay
 * on the data object for future use.
 */
export function PackageLandingPage({
  data,
  breadcrumb,
}: {
  data: PackageLandingData;
  /** Breadcrumb trail BEFORE the final page crumb. Defaults to the Umrah-packages trail. */
  breadcrumb?: { name: string; path: string }[];
}) {
  const h1 = splitHeading(data.h1);
  const pkg = data.packagesHeading ? splitHeading(data.packagesHeading) : null;

  const img = pageImages(data.imageKey);

  // One card per owner-provided image (loops over ALL). Room type/price cycle
  // through the tiers, so adding an image adds a card.
  const roomList = data.tiers.flatMap((tier) => tier.rooms.map((r) => ({ tier, r })));
  const gridCards: PackageCard[] =
    img.cards.length && roomList.length
      ? img.cards.map((image, i) => {
          const { tier, r } = roomList[i % roomList.length];
          return {
            title: `${tier.star} · ${r.room}`,
            image,
            highlights: [tier.nights, tier.split, "Visa & Transport included"],
            price: r.price,
            href: data.path,
          };
        })
      : roomList.map(({ tier, r }) => ({
          title: `${tier.star} · ${r.room}`,
          image: img.hero,
          highlights: [tier.nights, tier.split, "Visa & Transport included"],
          price: r.price,
          href: data.path,
        }));

  return (
    <PageShell active="/umrah-packages/" cta={false}>
      <JsonLd
        data={breadcrumbSchema([
          ...(breadcrumb ?? DEFAULT_TRAIL),
          { name: data.crumb, path: data.path },
        ])}
      />

      {/* Hero */}
      <Section bg="white" className="relative overflow-hidden bg-gradient-to-b from-ice to-white pt-10 dt:pt-12">
        <div aria-hidden className="pointer-events-none absolute -left-32 top-10 hidden h-[460px] w-[460px] rounded-full border border-gold/15 dt:block" />
        <Container className="flex flex-col items-center gap-6 text-center">
          <div className="order-1 max-w-[680px] text-center">
            <AccentHeading as="h1" before={h1.before} accent={h1.accent} className="text-[29px] leading-[1.18] text-navy dt:text-[44px]" />
          </div>
          <div className="order-3 max-w-[680px] text-center dt:max-w-[960px]">
            <ClampScroll lines={3} className="text-[15.5px] leading-[1.7] text-navy/80 dt:text-[16.5px]">
              {data.heroParagraphs?.length ? (
                data.heroParagraphs.map((p, i) => (
                  <p key={i} className={`${i ? "mt-3 " : ""}font-light text-pretty`}>{p}</p>
                ))
              ) : (
                <p className="font-light text-pretty">{HERO_DESCRIPTION}</p>
              )}
            </ClampScroll>
          </div>
          <div className="order-4 w-full"><HeroEnquiryForm /></div>
          <div className="relative order-2 flex justify-center">
            <div className="hero-float relative h-[400px] w-[340px] dt:h-[500px] dt:w-[540px]">
              <Image src="/images/content-hero.png" alt={`${data.crumb} Umrah packages — Masjid al-Haram`} fill sizes="(max-width:900px) 300px, 420px" priority className="object-contain" />
            </div>
          </div>
        </Container>
      </Section>

      {/* Packages */}
      <Section bg="ice" className="py-8 dt:py-10">
        <Container>
          <div className="mx-auto mb-12 max-w-[780px] text-center">
            <Eyebrow className="mb-4">Our packages</Eyebrow>
            {pkg ? (
              <AccentHeading as="h2" before={pkg.before} accent={pkg.accent} className="text-[27px] leading-tight text-navy dt:text-[38px]" />
            ) : (
              <AccentHeading as="h2" before="Choose Your Umrah " accent="Package" className="text-[27px] leading-tight text-navy dt:text-[38px]" />
            )}
          </div>

          <PackageGrid cards={gridCards} initial={3} step={3} />
        </Container>
      </Section>

      {/* Custom package → Why choose us → Explore more → Spiritual highlights → enquiry form → FAQ
          (identical to the tier pages). Each block uses this page's own copy when
          provided, otherwise the shared defaults. */}
      <UmrahPackagesCommon
        highlightImage={img.highlight ?? img.hero}
        exploreImages={img.explore}
        custom={data.custom}
        why={data.why ? { ...sectionHead(data.why), cards: data.why.cards } : undefined}
        explore={data.explore ? sectionHead(data.explore) : undefined}
        highlights={
          data.highlightsSection
            ? { ...sectionHead(data.highlightsSection), items: data.highlightsSection.items }
            : undefined
        }
        faq={data.faqContent}
        cta={
          data.cta
            ? sectionHead(data.cta)
            : {
                eyebrow: "Plan your Umrah",
                headingBefore: `Ready to Begin Your ${data.crumb} Umrah `,
                headingAccent: "Journey?",
                description:
                  "Share your dates and group size and our team will put together a tailored plan — visa, flights, hotels and transport included.",
              }
        }
      />
    </PageShell>
  );
}
