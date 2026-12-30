import Image from "next/image";
import Link from "next/link";
import { Star, ArrowRight, Moon, Crown } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { ClampScroll } from "@/components/ui/ClampScroll";
import { HeroEnquiryForm } from "@/components/home/hero/HeroEnquiryForm";
import { PackageGrid } from "@/components/home/packages/PackageGrid";
import { PackagesShowcase } from "@/components/home/packages/PackagesShowcase";
import { FormSection } from "@/components/home/form/FormSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FeatureBento } from "./FeatureBento";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { pageImages } from "@/lib/umrahImages";
import { offersByMonth, offerCard, STAR_SLUG } from "@/data/packages/offers";
import type { PackageCard } from "@/data/home/packageCards";
import { RAMADAN } from "@/data/packages/ramadanContent";

const PATH = "/umrah-packages/ramadan/";
const CROWD = { Moderate: 1, High: 2, Peak: 3 } as const;
const HARAM = "/images/content-hero.png";
const MADINAH = "/images/transport-madinah-section.png";
const KAABA_CLOCK = "/images/umrah/pages/index/highlight.png";
const CLOCK = "/images/contact-hero.png";
const PICK_IMG = [HARAM, MADINAH, KAABA_CLOCK];
const ASHRA_IMG = [HARAM, KAABA_CLOCK, MADINAH];

/** Redesigned, bespoke Ramadan Umrah page — every section a distinct, image-rich layout. */
export function RamadanPage() {
  const img = pageImages("ramadan");

  const ramadanCards: PackageCard[] = offersByMonth("ramadan").map((o, i) =>
    offerCard(o, img.cards[i % img.cards.length] ?? img.hero, {
      href: `/umrah-packages/${STAR_SLUG[o.star]}/`,
      withMonth: false,
    }),
  );

  const exploreSrc = [...offersByMonth("december"), ...offersByMonth("january")];
  const exploreCards: PackageCard[] = exploreSrc.map((o, i) =>
    offerCard(o, img.explore[i % img.explore.length] ?? img.hero, {
      href: `/umrah-packages/${o.month}/`,
      withMonth: true,
    }),
  );

  return (
    <PageShell active="/umrah-packages/" cta={false}>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Umrah Packages", path: "/umrah-packages/" },
          { name: "Ramadan", path: PATH },
        ])}
      />

      {/* ───────── Hero (standard template) ───────── */}
      <Section bg="white" className="relative overflow-hidden bg-gradient-to-b from-ice to-white pt-9 dt:pt-12">
        <div aria-hidden className="pointer-events-none absolute -left-32 top-10 hidden h-[460px] w-[460px] rounded-full border border-gold/15 dt:block" />
        <Container className="flex flex-col items-center gap-6 text-center">
          <div className="order-1 max-w-[720px] text-center">
            <Eyebrow align="center" className="mb-4">Ramadan 2027 · from £899</Eyebrow>
            <AccentHeading as="h1" before={RAMADAN.hero.before} accent={RAMADAN.hero.accent} className="text-[26px] leading-[1.18] text-navy dt:text-[44px]" />
          </div>
          <div className="order-3 max-w-[680px] text-center dt:max-w-[960px]">
            <ClampScroll lines={3} className="text-[15px] leading-[1.7] text-navy/80 dt:text-[16.5px]">
              {RAMADAN.hero.intro.map((p, i) => (
                <p key={i} className={`${i ? "mt-3 " : ""}font-light text-pretty`}>{p}</p>
              ))}
            </ClampScroll>
          </div>
          <div className="order-4 w-full"><HeroEnquiryForm /></div>
          <div className="relative order-2 flex justify-center">
            <div className="hero-float relative h-[300px] w-[270px] dt:h-[500px] dt:w-[540px]">
              <Image src={HARAM} alt="Ramadan Umrah — Masjid al-Haram, Makkah" fill sizes="(max-width:900px) 270px, 420px" priority className="object-contain" />
            </div>
          </div>
        </Container>
      </Section>

      {/* ───────── NEW #1 · Inside Each Ashra — price timeline with Madinah render ───────── */}
      <Section bg="navy" className="relative overflow-hidden py-11 dt:py-16">
        <div aria-hidden className="pointer-events-none absolute left-1/2 -top-24 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(219,183,37,0.14),transparent_70%)]" />
        {/* decorative crescent + stars */}
        <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="pointer-events-none absolute right-6 top-8 hidden h-24 w-24 text-gold/[0.07] dt:block"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
        <div aria-hidden className="pointer-events-none absolute left-[12%] top-14 hidden h-1.5 w-1.5 rotate-45 rounded-[1px] bg-gold/25 dt:block" />
        <div aria-hidden className="pointer-events-none absolute left-[22%] top-24 hidden h-1 w-1 rotate-45 rounded-[1px] bg-gold/20 dt:block" />
        <div aria-hidden className="pointer-events-none absolute right-[18%] bottom-16 hidden h-1.5 w-1.5 rotate-45 rounded-[1px] bg-gold/20 dt:block" />
        <Container className="relative">
          <div className="mb-9 grid items-center gap-8 dt:mb-12 dt:grid-cols-[minmax(0,1fr)_minmax(0,380px)] dt:gap-12">
            <div className="text-center dt:text-left">
              <Eyebrow align="center" tone="white" className="mb-4 dt:justify-start">{RAMADAN.ashras.eyebrow}</Eyebrow>
              <AccentHeading as="h2" before={RAMADAN.ashras.before} accent={RAMADAN.ashras.accent} className="text-[26px] leading-tight text-white dt:text-[38px]" />
              <p className="mx-auto mt-4 max-w-[560px] text-[15px] font-light leading-relaxed text-white/70 dt:mx-0 dt:text-[16px]">{RAMADAN.ashras.intro}</p>
            </div>
            <div className="relative mx-auto h-[220px] w-[300px] dt:h-[300px] dt:w-full">
              <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(219,183,37,0.22),transparent_70%)] dt:h-[300px] dt:w-[300px]" />
              <Image src={MADINAH} alt="Masjid an-Nabawi, Madinah" fill sizes="(max-width:900px) 300px, 380px" className="object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.45)]" />
            </div>
          </div>
          <div className="grid gap-5 dt:grid-cols-3 dt:gap-6">
            {RAMADAN.ashras.steps.map((s, i) => (
              <div key={s.n} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.1] to-white/[0.015] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40">
                <div aria-hidden className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 opacity-[0.13] transition-opacity duration-300 group-hover:opacity-25">
                  <Image src={ASHRA_IMG[i]} alt="" fill sizes="130px" className="object-contain object-bottom" />
                </div>
                <div className="relative mb-4 flex items-center justify-between">
                  <span className="grid h-[52px] w-[52px] place-items-center rounded-full bg-gradient-to-br from-gold to-[#b4871a] font-serif text-[18px] font-bold text-navy shadow-[0_12px_26px_-10px_rgba(219,183,37,0.7)]">{s.n}</span>
                  <span className="inline-flex items-center gap-1" title={`Crowd: ${s.crowd}`}>
                    {Array.from({ length: 3 }).map((_, d) => (
                      <Moon key={d} size={14} className={d < CROWD[s.crowd as keyof typeof CROWD] ? "fill-gold text-gold" : "fill-white/10 text-white/20"} />
                    ))}
                  </span>
                </div>
                <h3 className="relative font-serif text-[21px] font-bold text-white">{s.name}</h3>
                <div className="relative mt-2 inline-flex rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[12.5px] font-semibold text-gold">{s.dates}</div>
                <p className="relative mt-2 text-[13px] font-medium uppercase tracking-wide text-white/50">{s.tone}</p>
                <p className="relative mt-3 text-[13.5px] font-light leading-relaxed text-white/75">{s.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────── NEW #2 · What sets us apart — bento grid with render anchor ───────── */}
      <Section bg="white" className="relative overflow-hidden bg-gradient-to-b from-white via-ice/50 to-white py-11 dt:py-16">
        <div aria-hidden className="pointer-events-none absolute -right-24 top-24 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(219,183,37,0.1),transparent_70%)] blur-2xl" />
        <div aria-hidden className="pointer-events-none absolute -left-24 bottom-10 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(47,128,237,0.08),transparent_70%)] blur-2xl" />
        <Container className="relative">
          <div className="mx-auto mb-9 max-w-[780px] text-center dt:mb-12">
            <Eyebrow align="center" className="mb-4">{RAMADAN.features.eyebrow}</Eyebrow>
            <AccentHeading as="h2" before={RAMADAN.features.before} accent={RAMADAN.features.accent} className="text-[26px] leading-tight text-navy dt:text-[38px]" />
            <ClampScroll lines={3} className="mx-auto mt-4 max-w-[640px] text-[14.5px] leading-relaxed text-navy/70 dt:text-[16px]">
              <p className="font-light text-pretty">{RAMADAN.features.intro}</p>
            </ClampScroll>
          </div>

          <FeatureBento />
        </Container>
      </Section>

      {/* ───────── Packages cards (standard template, Ramadan heading only) ───────── */}
      <Section id="packages" bg="ice" className="scroll-mt-24 py-9 dt:py-12">
        <Container>
          <div className="mx-auto mb-9 max-w-[820px] text-center dt:mb-12">
            <Eyebrow align="center" className="mb-4">{RAMADAN.packages.eyebrow}</Eyebrow>
            <AccentHeading as="h2" before={RAMADAN.packages.before} accent={RAMADAN.packages.accent} className="text-[26px] leading-tight text-navy dt:text-[38px]" />
            <ClampScroll lines={3} className="mx-auto mt-4 max-w-[700px] text-[14.5px] leading-relaxed text-navy/75 dt:text-[16px]">
              <p className="font-light text-pretty">{RAMADAN.packages.intro}</p>
            </ClampScroll>
          </div>
          <PackageGrid cards={ramadanCards} initial={6} step={3} />
        </Container>
      </Section>

      {/* ───────── NEW #3 · Per-tier deep dive (hotels + deals, render in header) ───────── */}
      <Section bg="white" className="relative overflow-hidden py-11 dt:py-16">
        <Container>
          <div className="space-y-6 dt:space-y-8">
            {RAMADAN.tiers.map((tier) => (
              <div key={tier.star} className="overflow-hidden rounded-3xl border border-navy/10 bg-gradient-to-br from-ice/60 to-white shadow-[0_28px_60px_-40px_rgba(26,62,110,0.55)]">
                <div className="grid gap-0 dt:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
                  {/* tier header */}
                  <div className="relative flex flex-col justify-center gap-3 overflow-hidden border-b border-navy/10 bg-navy p-6 text-white dt:border-b-0 dt:border-r dt:p-8">
                    <div aria-hidden className="pointer-events-none absolute -bottom-6 -right-6 h-40 w-40 opacity-[0.16]">
                      <Image src={HARAM} alt="" fill sizes="160px" className="object-contain object-bottom" />
                    </div>
                    <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(219,183,37,0.25),transparent_70%)]" />
                    <div className="relative flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} size={16} className={s < tier.stars ? "fill-gold text-gold" : "fill-white/10 text-white/15"} />
                      ))}
                    </div>
                    <h3 className="relative font-serif text-[24px] font-bold dt:text-[28px]">{tier.star} Ramadan</h3>
                    <p className="relative text-[13.5px] font-light leading-relaxed text-white/70">{tier.intro}</p>
                    <Link href="/umrah-packages/" className="relative mt-1 inline-flex w-fit items-center gap-1.5 text-[13px] font-bold text-gold hover:text-white">
                      View all tiers <ArrowRight size={14} aria-hidden />
                    </Link>
                  </div>
                  {/* deals */}
                  <div className="grid gap-px bg-navy/10 sm:grid-cols-3">
                    {tier.deals.map((d) => (
                      <div key={d.name} className="flex flex-col bg-white p-5 transition-colors hover:bg-ice/50">
                        <div className="font-serif text-[16px] font-bold text-navy">{d.name}</div>
                        <div className="mt-1 text-[12px] font-medium text-navy/55">{d.nights}</div>
                        <div className="mt-2 inline-flex w-fit rounded-full bg-gold/15 px-2.5 py-1 text-[12.5px] font-bold text-navy">{d.from}</div>
                        <ClampScroll lines={4} className="mt-3 text-[12.5px] leading-relaxed text-navy/65">
                          <p className="font-light text-pretty">{d.body}</p>
                        </ClampScroll>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────── NEW #4 · VIP & customised (luxury band) ───────── */}
      <Section bg="navy" className="relative overflow-hidden py-12 dt:py-16">
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 dt:block">
          <Image src={CLOCK} alt="" fill sizes="50vw" className="object-contain object-right opacity-25" />
        </div>
        <div aria-hidden className="pointer-events-none absolute -left-24 top-10 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(219,183,37,0.16),transparent_70%)]" />
        <Container className="relative">
          <div className="grid items-center gap-9 dt:grid-cols-2 dt:gap-14">
            <div className="text-center dt:text-left">
              <Eyebrow align="center" tone="white" className="mb-4 dt:justify-start">{RAMADAN.vip.eyebrow}</Eyebrow>
              <AccentHeading as="h2" before={RAMADAN.vip.before} accent={RAMADAN.vip.accent} className="text-[26px] leading-tight text-white dt:text-[38px]" />
              <ClampScroll lines={4} className="mx-auto mt-4 max-w-[520px] text-[14.5px] leading-relaxed text-white/75 dt:mx-0 dt:text-[16px]">
                {RAMADAN.vip.body.map((p, i) => (
                  <p key={i} className={`${i ? "mt-3 " : ""}font-light text-pretty`}>{p}</p>
                ))}
              </ClampScroll>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {RAMADAN.vip.perks.map((perk) => (
                <div key={perk} className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-sm dt:p-3.5">
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-lg bg-gradient-to-br from-gold to-[#b4871a] text-navy"><Crown size={16} aria-hidden /></span>
                  <span className="text-[12.5px] font-medium leading-tight text-white/90 dt:text-[13px]">{perk}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ───────── Explore more (standard template, Ramadan text) ───────── */}
      <PackagesShowcase
        eyebrow="Keep exploring"
        headingBefore={RAMADAN.explore.before}
        headingAccent={RAMADAN.explore.accent}
        description={RAMADAN.explore.description}
        packages={exploreCards}
        viewAllHref="/umrah-packages/"
        bg="lightblue"
        py="py-10 dt:py-14"
      />

      {/* ───────── NEW #5 · Which ten days — image pick cards ───────── */}
      <Section bg="white" className="relative overflow-hidden bg-gradient-to-b from-ice to-white py-11 dt:py-14">
        <Container>
          <div className="mx-auto mb-8 max-w-[720px] text-center dt:mb-11">
            <Eyebrow align="center" className="mb-4">{RAMADAN.whichTenDays.eyebrow}</Eyebrow>
            <AccentHeading as="h2" before={RAMADAN.whichTenDays.before} accent={RAMADAN.whichTenDays.accent} className="text-[25px] leading-tight text-navy dt:text-[36px]" />
            <p className="mx-auto mt-4 max-w-[560px] text-[14.5px] font-light leading-relaxed text-navy/75 dt:text-[15.5px]">{RAMADAN.whichTenDays.intro}</p>
          </div>
          <div className="grid gap-5 dt:grid-cols-3">
            {RAMADAN.whichTenDays.picks.map((p, i) => (
              <Link key={p.title} href="/umrah-packages/ramadan/#packages" className="group flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_22px_48px_-32px_rgba(26,62,110,0.5)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50">
                <div className="relative h-[160px] overflow-hidden bg-gradient-to-b from-ice to-lightblue/50">
                  <Image src={PICK_IMG[i]} alt="" fill sizes="(max-width:900px) 90vw, 360px" className="object-contain object-bottom p-3 transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 inline-flex rounded-full bg-navy px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-gold">{p.tag}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-[18px] font-bold text-navy">{p.title}</h3>
                  <p className="mt-2 text-[13.5px] font-light leading-relaxed text-navy/70">{p.body}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-navy transition-colors group-hover:text-gold">See packages <ArrowRight size={14} aria-hidden /></span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────── Form / CTA (standard template, Ramadan text) ───────── */}
      <FormSection
        eyebrow={RAMADAN.cta.eyebrow}
        headingBefore={RAMADAN.cta.before}
        headingAccent={RAMADAN.cta.accent}
        description={RAMADAN.cta.description}
        clampDescription={{ lines: 3 }}
      />

      {/* ───────── FAQ (standard template, Ramadan Q&As) ───────── */}
      <FaqAccordion intro={RAMADAN.faqIntro} items={RAMADAN.faqs} />
    </PageShell>
  );
}
