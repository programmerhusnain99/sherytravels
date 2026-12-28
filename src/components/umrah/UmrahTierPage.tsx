import Image from "next/image";
import { Star } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { ClampScroll } from "@/components/ui/ClampScroll";
import { HeroEnquiryForm } from "@/components/home/hero/HeroEnquiryForm";
import { PackageGrid } from "@/components/home/packages/PackageGrid";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { type UmrahTier } from "@/data/umrah/packages";
import { UMRAH_CONTENT } from "@/data/umrah/content";
import type { PackageCard } from "@/data/home/packageCards";
import { offersByStar, offerCard, type StarCount } from "@/data/packages/offers";
import { pageImages } from "@/lib/umrahImages";
import { UmrahPackagesCommon } from "./UmrahPackagesCommon";

const PACKAGES_PATH = "/umrah-packages/";

/** Full tier page (3/4/5-star) for `/umrah-packages/<tier>`. */
export function UmrahTierPage({ tier }: { tier: UmrahTier }) {
  const path = `${PACKAGES_PATH}${tier.slug}/`;
  const img = pageImages(tier.slug);
  const content = UMRAH_CONTENT[tier.slug];
  const heroHead = content.heroHead ?? { before: tier.heroHeadBefore, accent: tier.heroHeadAccent };
  // This tier's packages across every month (December, January, Ramadan), each
  // carrying its coloured month pill and linking to that month's page.
  const starOffers = offersByStar(tier.stars as StarCount);
  const pool: PackageCard[] = starOffers.map((o, i) =>
    offerCard(o, img.cards[i % img.cards.length] ?? img.hero, {
      href: `/umrah-packages/${o.month}/`,
      withMonth: true,
    }),
  );

  return (
    <PageShell active="/umrah-packages/" cta={false}>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Umrah Packages", path: PACKAGES_PATH },
          { name: `${tier.star} Umrah Packages`, path },
        ])}
      />

      {/* Hero */}
      <Section bg="white" className="relative overflow-hidden bg-gradient-to-b from-ice to-white pt-10 pb-8 dt:pt-12 dt:pb-10">
        <div aria-hidden className="pointer-events-none absolute -left-32 top-10 hidden h-[460px] w-[460px] rounded-full border border-gold/15 dt:block" />
        <Container className="flex flex-col items-center gap-6 text-center">
          <div className="order-1 max-w-[720px] text-center">
            <div className="mb-4 flex items-center justify-center gap-1">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} size={18} className={s < tier.stars ? "fill-gold text-gold" : "fill-navy/10 text-navy/10"} />
              ))}
            </div>
            <AccentHeading as="h1" before={heroHead.before} accent={heroHead.accent} className="text-[29px] leading-[1.18] text-navy dt:text-[44px]" />
          </div>
          <div className="order-3 max-w-[680px] text-center dt:max-w-[960px]">
            <ClampScroll lines={3} className="text-[15.5px] leading-[1.7] text-navy/80 dt:text-[16.5px]">
              {content.heroIntro.map((p, i) => (
                <p key={i} className={`${i ? "mt-3 " : ""}font-light text-pretty`}>{p}</p>
              ))}
            </ClampScroll>
          </div>
          <div className="order-4 w-full"><HeroEnquiryForm /></div>
          <div className="relative order-2 flex justify-center">
            <div className="hero-float relative h-[400px] w-[340px] dt:h-[500px] dt:w-[540px]">
              <Image src="/images/content-hero.png" alt={`${tier.star} Umrah packages — Masjid al-Haram`} fill sizes="(max-width:900px) 300px, 420px" priority className="object-contain" />
            </div>
          </div>
        </Container>
      </Section>

      {/* Tier package cards on a soft, decorated backdrop. */}
      <Section bg="white" className="relative overflow-hidden bg-gradient-to-b from-ice via-white to-ice pt-9 pb-9 dt:pt-11 dt:pb-12">
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-16 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(219,183,37,0.1),transparent_70%)]" />
        <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(47,128,237,0.08),transparent_70%)]" />
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-10 hidden h-[560px] w-[560px] -translate-x-1/2 rounded-full border border-navy/[0.06] dt:block" />
        <Container className="relative">
          <div className="mx-auto mb-10 max-w-[760px] text-center dt:mb-12">
            <Eyebrow align="center" className="mb-4">{content.packages.eyebrow ?? `${tier.star} packages`}</Eyebrow>
            <AccentHeading as="h2" before={content.packages.headingBefore} accent={content.packages.headingAccent} className="text-[27px] leading-tight text-navy dt:text-[38px]" />
            {content.packages.description && (
              <p className="mx-auto mt-4 text-[15.5px] font-light leading-[1.7] text-navy/80 dt:text-[16.5px]">{content.packages.description}</p>
            )}
            <p className="mt-3 text-[14.5px] text-navy/70">December · January · Ramadan departures · 7, 10 &amp; 14-night stays</p>
          </div>
          <PackageGrid cards={pool} initial={6} step={3} />
        </Container>
      </Section>

      {/* Customise → Why choose us → Explore → Spiritual highlights → CTA → FAQ */}
      <UmrahPackagesCommon
        highlightImage={img.highlight ?? img.hero}
        exploreImages={img.explore}
        custom={content.custom}
        why={content.why}
        explore={content.explore}
        highlights={content.highlights}
        faq={content.faq}
        cta={content.cta}
      />
    </PageShell>
  );
}
