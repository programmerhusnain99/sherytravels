import Image from "next/image";
import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { HeroEnquiryForm } from "@/components/home/hero/HeroEnquiryForm";
import { PackageRow } from "@/components/home/packages/PackageRow";
import { UmrahPackagesCommon } from "@/components/umrah/UmrahPackagesCommon";
import { ClampScroll } from "@/components/ui/ClampScroll";
import { TIERS } from "@/data/umrah/packages";
import { UMRAH_CONTENT } from "@/data/umrah/content";
import { offersByStar, offerCard, type StarCount } from "@/data/packages/offers";
import { pageImages } from "@/lib/umrahImages";

const PATH = "/umrah-packages/";

export const metadata = pageMetadata({
  path: PATH,
  title: "Avail best Umrah Packages From UK at affordable prices",
  description:
    "Find budget-friendly Umrah packages from UK that offer customisation, comfort and convenience under one roof — Shery Travels.",
  ogType: "article",
});

export default function UmrahPackagesPage() {
  const img = pageImages("index");
  const content = UMRAH_CONTENT.index;
  return (
    <PageShell active="/umrah-packages/" cta={false}>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Umrah Packages", path: PATH },
        ])}
      />

      {/* Hero */}
      <Section bg="white" className="relative overflow-hidden bg-gradient-to-b from-ice to-white pt-10 pb-8 dt:pt-12 dt:pb-10">
        <div aria-hidden className="pointer-events-none absolute -left-32 top-10 hidden h-[460px] w-[460px] rounded-full border border-gold/15 dt:block" />
        <Container className="flex flex-col items-center gap-6 text-center">
          <div className="order-1 max-w-[760px] text-center">
            <AccentHeading as="h1" before={content.heroHead!.before} accent={content.heroHead!.accent} className="text-[28px] leading-[1.18] text-navy dt:text-[42px]" />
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
              <Image src="/images/content-hero.png" alt="Umrah packages — Masjid al-Haram, Makkah" fill sizes="(max-width:900px) 300px, 420px" priority className="object-contain" />
            </div>
          </div>
        </Container>
      </Section>

      {/* Choose Your Umrah Package — cards on a soft, decorated backdrop. */}
      <Section bg="white" className="relative overflow-hidden bg-gradient-to-b from-ice via-white to-ice pt-9 pb-9 dt:pt-11 dt:pb-12">
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-16 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(219,183,37,0.1),transparent_70%)]" />
        <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(47,128,237,0.08),transparent_70%)]" />
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-10 hidden h-[560px] w-[560px] -translate-x-1/2 rounded-full border border-navy/[0.06] dt:block" />
        <Container className="relative">
          <div className="mx-auto mb-12 max-w-[760px] text-center dt:max-w-[980px]">
            <Eyebrow className="mb-4">{content.packages.eyebrow ?? "Our packages"}</Eyebrow>
            <AccentHeading as="h2" before={content.packages.headingBefore} accent={content.packages.headingAccent} className="text-[27px] leading-tight text-navy dt:text-[38px]" />
            {content.packages.description && (
              <ClampScroll lines={4} linesDt={3} className="mx-auto mt-4 max-w-[640px] text-[15.5px] leading-[1.7] text-navy/80 dt:max-w-[900px] dt:text-[16.5px]">
                <p className="font-light text-pretty">{content.packages.description}</p>
              </ClampScroll>
            )}
          </div>

          <div className="space-y-14">
            {TIERS.map((tier, ti) => (
              <div key={tier.slug}>
                <div className="mb-6 flex flex-col items-center gap-3 dt:flex-row dt:items-end dt:justify-between">
                  <div className="text-center dt:text-left">
                    <div className="mb-1.5 flex items-center justify-center gap-0.5 dt:justify-start">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} size={16} className={s < tier.stars ? "fill-gold text-gold" : "fill-navy/10 text-navy/10"} />
                      ))}
                    </div>
                    <h3 className="font-serif text-[22px] font-bold text-navy dt:text-[26px]">{tier.star} Umrah Package</h3>
                    <p className="mt-1 text-[14px] text-navy/70">December · January · Ramadan · 7, 10 &amp; 14-night stays</p>
                  </div>
                  <Link
                    href={`${PATH}${tier.slug}/`}
                    className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-5 py-2.5 text-[13.5px] font-bold text-navy shadow-[0_10px_26px_-18px_rgba(26,62,110,0.6)] transition-colors hover:border-gold hover:text-gold"
                  >
                    Explore all {tier.star}
                    <ArrowRight size={16} aria-hidden />
                  </Link>
                </div>
                <PackageRow
                  cards={offersByStar(tier.stars as StarCount).map((o, oi) =>
                    offerCard(o, img.cards[(ti * 9 + oi) % img.cards.length] ?? img.hero, {
                      href: `${PATH}${o.month}/`,
                      withMonth: true,
                    }),
                  )}
                />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Why choose us → Explore → Spiritual highlights → CTA → FAQ */}
      <UmrahPackagesCommon
        highlightImage={img.highlight ?? img.hero}
        exploreImages={img.explore}
        custom={content.custom}
        why={content.why}
        explore={content.explore}
        highlights={content.highlights}
        faq={content.faq}
        cta={content.cta}
        exploreClamp={{ lines: 3 }}
      />
    </PageShell>
  );
}
