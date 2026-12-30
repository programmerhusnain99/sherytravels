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
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { pageImages } from "@/lib/umrahImages";
import { offersByMonth, offerCard, STAR_SLUG } from "@/data/packages/offers";
import type { PackageCard } from "@/data/home/packageCards";
import { RAMADAN } from "@/data/packages/ramadanContent";

const PATH = "/umrah-packages/ramadan/";
const CROWD = { Moderate: 1, High: 2, Peak: 3 } as const;

/** Redesigned, bespoke Ramadan Umrah page — every section a distinct layout. */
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
      <Section bg="white" className="relative overflow-hidden bg-gradient-to-b from-ice to-white pt-10 dt:pt-12">
        <div aria-hidden className="pointer-events-none absolute -left-32 top-10 hidden h-[460px] w-[460px] rounded-full border border-gold/15 dt:block" />
        <Container className="flex flex-col items-center gap-6 text-center">
          <div className="order-1 max-w-[720px] text-center">
            <Eyebrow align="center" className="mb-4">Ramadan 2027 · from £899</Eyebrow>
            <AccentHeading as="h1" before={RAMADAN.hero.before} accent={RAMADAN.hero.accent} className="text-[28px] leading-[1.18] text-navy dt:text-[44px]" />
          </div>
          <div className="order-3 max-w-[680px] text-center dt:max-w-[960px]">
            <ClampScroll lines={3} className="text-[15.5px] leading-[1.7] text-navy/80 dt:text-[16.5px]">
              {RAMADAN.hero.intro.map((p, i) => (
                <p key={i} className={`${i ? "mt-3 " : ""}font-light text-pretty`}>{p}</p>
              ))}
            </ClampScroll>
          </div>
          <div className="order-4 w-full"><HeroEnquiryForm /></div>
          <div className="relative order-2 flex justify-center">
            <div className="hero-float relative h-[400px] w-[340px] dt:h-[500px] dt:w-[540px]">
              <Image src="/images/content-hero.png" alt="Ramadan Umrah — Masjid al-Haram, Makkah" fill sizes="(max-width:900px) 300px, 420px" priority className="object-contain" />
            </div>
          </div>
        </Container>
      </Section>

      {/* ───────── NEW #1 · Inside Each Ashra — price-transparency timeline ───────── */}
      <Section bg="navy" className="relative overflow-hidden py-12 dt:py-16">
        <div aria-hidden className="pointer-events-none absolute left-1/2 -top-24 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(219,183,37,0.14),transparent_70%)]" />
        <Container className="relative">
          <div className="mx-auto mb-11 max-w-[760px] text-center">
            <Eyebrow align="center" tone="white" className="mb-4">{RAMADAN.ashras.eyebrow}</Eyebrow>
            <AccentHeading as="h2" before={RAMADAN.ashras.before} accent={RAMADAN.ashras.accent} className="text-[27px] leading-tight text-white dt:text-[38px]" />
            <p className="mx-auto mt-4 max-w-[620px] text-[15px] font-light leading-relaxed text-white/70 dt:text-[16px]">{RAMADAN.ashras.intro}</p>
          </div>
          <div className="relative grid gap-5 dt:grid-cols-3 dt:gap-6">
            {/* connecting line (desktop) */}
            <div aria-hidden className="pointer-events-none absolute left-0 right-0 top-[42px] hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent dt:block" />
            {RAMADAN.ashras.steps.map((s) => (
              <div key={s.n} className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.015] p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="grid h-[52px] w-[52px] place-items-center rounded-full bg-gradient-to-br from-gold to-[#b4871a] font-serif text-[18px] font-bold text-navy shadow-[0_12px_26px_-10px_rgba(219,183,37,0.7)]">{s.n}</span>
                  <span className="inline-flex items-center gap-1" title={`Crowd: ${s.crowd}`}>
                    {Array.from({ length: 3 }).map((_, d) => (
                      <Moon key={d} size={14} className={d < CROWD[s.crowd as keyof typeof CROWD] ? "fill-gold text-gold" : "fill-white/10 text-white/20"} />
                    ))}
                  </span>
                </div>
                <h3 className="font-serif text-[21px] font-bold text-white">{s.name}</h3>
                <div className="mt-2 inline-flex rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[12.5px] font-semibold text-gold">{s.dates}</div>
                <p className="mt-2 text-[13px] font-medium uppercase tracking-wide text-white/50">{s.tone}</p>
                <p className="mt-3 text-[13.5px] font-light leading-relaxed text-white/70">{s.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────── NEW #2 · What sets us apart — alternating feature timeline ───────── */}
      <Section bg="white" className="relative overflow-hidden bg-gradient-to-b from-white via-ice/50 to-white py-11 dt:py-16">
        <div aria-hidden className="pointer-events-none absolute -right-24 top-24 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(219,183,37,0.1),transparent_70%)] blur-2xl" />
        <Container className="relative">
          <div className="mx-auto mb-10 max-w-[800px] text-center dt:mb-14">
            <Eyebrow align="center" className="mb-4">{RAMADAN.features.eyebrow}</Eyebrow>
            <AccentHeading as="h2" before={RAMADAN.features.before} accent={RAMADAN.features.accent} className="text-[27px] leading-tight text-navy dt:text-[38px]" />
            <ClampScroll lines={3} className="mx-auto mt-4 max-w-[680px] text-[15px] leading-relaxed text-navy/75 dt:text-[16px]">
              <p className="font-light text-pretty">{RAMADAN.features.intro}</p>
            </ClampScroll>
          </div>

          <div className="relative mx-auto max-w-[920px]">
            {/* central spine (desktop) */}
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-gold/10 via-gold/40 to-gold/10 dt:block" />
            <div className="flex flex-col gap-6 dt:gap-8">
              {RAMADAN.features.items.map(({ Icon, title, body }, i) => {
                const right = i % 2 === 1;
                return (
                  <div key={title} className={`relative dt:flex dt:items-center ${right ? "dt:flex-row-reverse" : ""}`}>
                    <div className="dt:w-1/2">
                      <div className={`group rounded-2xl border border-navy/10 bg-white p-5 shadow-[0_22px_48px_-30px_rgba(26,62,110,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/50 dt:p-6 ${right ? "dt:ml-7" : "dt:mr-7"}`}>
                        <div className="mb-2.5 flex items-center gap-3">
                          <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-gradient-to-br from-gold to-[#b4871a] text-navy shadow-[0_10px_22px_-10px_rgba(219,183,37,0.65)]"><Icon size={20} aria-hidden /></span>
                          <h3 className="font-serif text-[16.5px] font-bold leading-tight text-navy">{title}</h3>
                        </div>
                        <ClampScroll lines={4} className="text-[13.5px] leading-relaxed text-navy/70">
                          <p className="font-light text-pretty">{body}</p>
                        </ClampScroll>
                      </div>
                    </div>
                    {/* spine node */}
                    <span aria-hidden className="absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold bg-white dt:block" />
                    <div aria-hidden className="hidden dt:block dt:w-1/2" />
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </Section>

      {/* ───────── Packages cards (standard template, Ramadan heading only) ───────── */}
      <Section id="packages" bg="ice" className="scroll-mt-24 py-9 dt:py-12">
        <Container>
          <div className="mx-auto mb-10 max-w-[820px] text-center dt:mb-12">
            <Eyebrow align="center" className="mb-4">{RAMADAN.packages.eyebrow}</Eyebrow>
            <AccentHeading as="h2" before={RAMADAN.packages.before} accent={RAMADAN.packages.accent} className="text-[27px] leading-tight text-navy dt:text-[38px]" />
            <ClampScroll lines={3} className="mx-auto mt-4 max-w-[700px] text-[15px] leading-relaxed text-navy/75 dt:text-[16px]">
              <p className="font-light text-pretty">{RAMADAN.packages.intro}</p>
            </ClampScroll>
          </div>
          <PackageGrid cards={ramadanCards} initial={6} step={3} />
        </Container>
      </Section>

      {/* ───────── NEW #3 · Per-tier deep dive (hotels + deals) ───────── */}
      <Section bg="white" className="relative overflow-hidden py-11 dt:py-16">
        <Container>
          <div className="space-y-6 dt:space-y-8">
            {RAMADAN.tiers.map((tier) => (
              <div key={tier.star} className="overflow-hidden rounded-3xl border border-navy/10 bg-gradient-to-br from-ice/60 to-white shadow-[0_28px_60px_-40px_rgba(26,62,110,0.55)]">
                <div className="grid gap-0 dt:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
                  {/* tier header */}
                  <div className="relative flex flex-col justify-center gap-3 border-b border-navy/10 bg-navy p-6 text-white dt:border-b-0 dt:border-r dt:p-8">
                    <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(219,183,37,0.25),transparent_70%)]" />
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} size={16} className={s < tier.stars ? "fill-gold text-gold" : "fill-white/10 text-white/15"} />
                      ))}
                    </div>
                    <h3 className="font-serif text-[24px] font-bold dt:text-[28px]">{tier.star} Ramadan</h3>
                    <p className="text-[13.5px] font-light leading-relaxed text-white/70">{tier.intro}</p>
                    <Link href="/umrah-packages/" className="mt-1 inline-flex w-fit items-center gap-1.5 text-[13px] font-bold text-gold hover:text-white">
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
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Image src="/images/contact-hero.png" alt="" fill sizes="100vw" className="object-contain object-right opacity-20" />
        </div>
        <div aria-hidden className="pointer-events-none absolute -left-24 top-10 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(219,183,37,0.16),transparent_70%)]" />
        <Container className="relative">
          <div className="grid items-center gap-10 dt:grid-cols-2 dt:gap-14">
            <div>
              <Eyebrow align="left" tone="white" className="mb-4">{RAMADAN.vip.eyebrow}</Eyebrow>
              <AccentHeading as="h2" before={RAMADAN.vip.before} accent={RAMADAN.vip.accent} className="text-[27px] leading-tight text-white dt:text-[38px]" />
              <ClampScroll lines={4} className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-white/75 dt:text-[16px]">
                {RAMADAN.vip.body.map((p, i) => (
                  <p key={i} className={`${i ? "mt-3 " : ""}font-light text-pretty`}>{p}</p>
                ))}
              </ClampScroll>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {RAMADAN.vip.perks.map((perk) => (
                <div key={perk} className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] p-3.5">
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-lg bg-gradient-to-br from-gold to-[#b4871a] text-navy"><Crown size={16} aria-hidden /></span>
                  <span className="text-[13px] font-medium leading-tight text-white/90">{perk}</span>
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

      {/* ───────── NEW #5 · Which ten days are right for you? ───────── */}
      <Section bg="white" className="relative overflow-hidden bg-gradient-to-b from-ice to-white py-11 dt:py-14">
        <Container>
          <div className="mx-auto mb-9 max-w-[720px] text-center dt:mb-11">
            <Eyebrow align="center" className="mb-4">{RAMADAN.whichTenDays.eyebrow}</Eyebrow>
            <AccentHeading as="h2" before={RAMADAN.whichTenDays.before} accent={RAMADAN.whichTenDays.accent} className="text-[26px] leading-tight text-navy dt:text-[36px]" />
            <p className="mx-auto mt-4 max-w-[560px] text-[15px] font-light leading-relaxed text-navy/75">{RAMADAN.whichTenDays.intro}</p>
          </div>
          <div className="grid gap-4 dt:grid-cols-3 dt:gap-5">
            {RAMADAN.whichTenDays.picks.map((p) => (
              <Link key={p.title} href="/umrah-packages/ramadan/#packages" className="group relative overflow-hidden rounded-2xl border border-navy/10 bg-white p-6 shadow-[0_22px_48px_-32px_rgba(26,62,110,0.5)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50">
                <span aria-hidden className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold/0 blur-2xl transition-colors duration-300 group-hover:bg-gold/20" />
                <div className="relative">
                  <div className="inline-flex rounded-full bg-navy px-3 py-1 text-[11.5px] font-bold uppercase tracking-wide text-gold">{p.tag}</div>
                  <h3 className="mt-3 font-serif text-[19px] font-bold text-navy">{p.title}</h3>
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
