import Image from "next/image";
import { Users, HeartHandshake, Check, Landmark, Sparkles, CarFront, FileCheck2, Target, Eye } from "lucide-react";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { ClampScroll } from "@/components/ui/ClampScroll";
import { FormSection } from "@/components/home/form/FormSection";
import { HeroEnquiryForm } from "@/components/home/hero/HeroEnquiryForm";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

const PATH = "/about/";

/** About-page hero copy — home and other pages keep the shared HERO_DESCRIPTION. */
const ABOUT_HERO_DESCRIPTION =
  "Shery Travels is a renowned Umrah & Hajj travel partner of British Muslims for more than 10 years, handling everything start to finish, seamlessly. Our name has spread across London, Birmingham, Manchester, Bradford, and other big cities of the United Kingdom because of our user-first policy. Whether you plan a trip with the elderly, diabetics, the disabled, or infants, we streamline every process and let you focus on Ibadah.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Shery Travels: Most reliable Hajj & Umrah Travel Agency in UK",
  description:
    "Shery Travels provides travel assistance for Hajj and Umrah pilgrims. It presents 3-, 4- and 5-star, customised and VIP packages for British Muslims with flexible payment options.",
  ogType: "article",
});

const SERVICES = [
  {
    Icon: Landmark,
    title: "Seamless Hajj Services",
    body: "We handle every logistical detail of Hajj with dedicated on-ground support. Our Hajj packages are inclusive, budget-friendly and fully personalised — book by filling one form and paying the lowest initial deposit.",
  },
  {
    Icon: Sparkles,
    title: "Unmatched Umrah Solutions",
    body: "Outstanding Umrah packages that answer every concern of the Muslim community — 3-Star, 4-Star and 5-Star deals at reasonable prices, plus customisation and VIP options. Your preferences always come first.",
  },
  {
    Icon: CarFront,
    title: "Smooth & Sacred Travels",
    body: "Travel between Jeddah, Makkah and Madinah in modern, air-conditioned vehicles with experienced drivers — punctual airport pickups, Ziyarat tours and stress-free inter-city transfers on your schedule.",
  },
  {
    Icon: FileCheck2,
    title: "Easy Visa & Documentation",
    body: "No more worrying about embassy requirements and paperwork. We handle the entire visa application accurately and efficiently, keeping you updated at every step so your documents are ready right on time.",
  },
];

const WHY = [
  {
    Icon: HeartHandshake,
    title: "Under-Promised, Overworked Policy",
    body: "Whatever we commit to, we try to deliver more. We ensure your trip stays hassle-free, and our professionally trained, spiritually aware operators keep providing support by any means.",
  },
  {
    Icon: Users,
    title: "Not Just a Booking — A Sacred Promise",
    body: "Unlike many other travel agencies in the UK, we do not relax once you book your Umrah or Hajj package with us. Instead, we connect with our clients, convey, serve, and assist them until they reach home.",
  },
];

const FAQ = [
  { q: "Is Shery Travels a UK-based Umrah travel agency?", a: "Yes, Shery Travels is a UK-based Umrah travel agency." },
  { q: "What types of Umrah packages are available?", a: "We offer 3-star, 4-star and 5-star Umrah packages, as well as customised, premium and VIP options." },
  { q: "Can I customise my Umrah package?", a: "Yes, you can specify your trip dates, which airline you would like to fly with and what hotel category to stay at, along with how you would like to be accommodated and the duration of your stay." },
  { q: "What deposit is needed to reserve an Umrah package?", a: "The booking terms start with a 30% deposit, and then you can pay in instalments." },
  { q: "Does the 30% low-deposit policy apply to Hajj packages?", a: "Prices vary and depend on multiple factors. To learn about Hajj packages, contact our team or see the relevant page." },
  { q: "Can I get Umrah packages with flights, hotels, transport & 24/7 active support?", a: "Yes, we provide flights, hotels, transport and on-ground 24/7 active support via WhatsApp, email, phone calls, texts, and social media in all our bundles." },
  { q: "Is wheelchair provision available for elderly or disabled pilgrims?", a: "Yes, accommodations for wheelchairs and appropriate transport can be arranged at the time of booking. Please let our team know ahead of time what you need." },
  { q: "When is the best time to make an Umrah package booking?", a: "Enquiries and pre-booking can be made up to 12 months in advance of travel dates, subject to availability and all booking conditions. This can also save you money." },
  { q: "How do I get an Umrah package through Shery Travels?", a: "The process is very simple: visit our site, fill in the form, and our experts will get back to you for confirmation and customisation if required." },
];

export default function AboutPage() {
  return (
    <PageShell active="/about/" cta={false}>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: PATH },
        ])}
      />

      {/* Intro */}
      <Section bg="white" className="relative overflow-hidden bg-gradient-to-b from-ice to-white pt-10 pb-12 dt:pt-12 dt:pb-16">
        <Container className="flex flex-col items-center text-center">
          <Eyebrow align="center" className="mb-4">More Than Travel. A Sacred Commitment</Eyebrow>
          <AccentHeading
            as="h1"
            before="Making Pilgrimage Journeys Easy and "
            accent="Comfortable"
            className="max-w-[760px] text-[30px] leading-[1.16] text-navy dt:text-[44px]"
          />
          <div className="relative mt-6 flex justify-center dt:mt-7">
            <div className="hero-float relative h-[400px] w-[340px] dt:h-[500px] dt:w-[540px]">
              <Image src="/images/content-hero.png" alt="Masjid al-Haram, Makkah" fill sizes="(max-width:900px) 290px, 380px" priority className="object-contain" />
            </div>
          </div>
          <ClampScroll lines={3} className="mx-auto mt-7 max-w-[620px] text-center text-[15.5px] leading-[1.7] text-navy/80 dt:max-w-[920px] dt:text-[16.5px]">
            <p className="font-light text-pretty">{ABOUT_HERO_DESCRIPTION}</p>
          </ClampScroll>
          <div className="mt-9 w-full"><HeroEnquiryForm /></div>
        </Container>
      </Section>

      {/* Our Founder's Inspiration | Mission & Vision */}
      <Section bg="white" className="relative overflow-hidden bg-gradient-to-b from-white to-ice/60 py-11 dt:py-16">
        <div aria-hidden className="pointer-events-none absolute -right-24 top-10 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(219,183,37,0.1),transparent_70%)] blur-2xl" />
        <Container className="relative">
          <div className="mx-auto max-w-[820px] text-center">
            <Eyebrow align="center" className="mb-4">Our Identity</Eyebrow>
            <AccentHeading as="h2" before="Our Founder&apos;s Inspiration, Mission &amp; " accent="Vision" className="text-[27px] leading-tight text-navy dt:text-[38px]" />
            <p className="mx-auto mt-5 max-w-[700px] text-[15.5px] font-light leading-[1.7] text-navy/80 dt:text-[16.5px]">
              Under the vision and leadership of our founder, <span className="font-semibold text-navy">Shaharryar Bilal</span>, we aim to build a platform grounded in customer care, dedication and sincere efforts. We intend to make every sacred journey memorable through personal attention and complete peace of mind — earning the trust of every pilgrim so they confidently return to Shery Travels and recommend us to their friends and family.
            </p>
          </div>
          <div className="mx-auto mt-8 grid max-w-[880px] gap-4 dt:mt-10 dt:grid-cols-2 dt:gap-5">
            {[
              { Icon: Target, title: "Our Mission", body: "To make every sacred journey memorable — delivering personal attention, complete peace of mind and faith-first care from the first enquiry to the safe return home." },
              { Icon: Eye, title: "Our Vision", body: "A platform grounded in customer care, dedication and sincere effort that every British Muslim trusts for Hajj & Umrah — and recommends to those they love." },
            ].map(({ Icon, title, body }) => (
              <div key={title} className="group relative overflow-hidden rounded-2xl border border-navy/10 bg-white p-6 shadow-[0_18px_44px_-30px_rgba(26,62,110,0.5)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50">
                <span aria-hidden className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold/0 blur-2xl transition-colors duration-300 group-hover:bg-gold/20" />
                <div className="relative mb-3 flex items-center gap-3">
                  <span className="grid h-12 w-12 flex-none place-items-center rounded-2xl bg-gradient-to-br from-gold to-[#b4871a] text-navy shadow-[0_12px_24px_-10px_rgba(219,183,37,0.7)] ring-4 ring-gold/10"><Icon size={22} /></span>
                  <h3 className="font-serif text-[18px] font-bold text-navy">{title}</h3>
                </div>
                <p className="relative text-[14px] font-light leading-relaxed text-navy/70">{body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Story — dark-blue band with image */}
      <Section bg="navy" className="relative overflow-hidden py-12 dt:py-16">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(219,183,37,0.12),transparent_70%)]" />
        <div aria-hidden className="pointer-events-none absolute -right-28 -bottom-24 hidden h-[420px] w-[420px] rounded-full border border-gold/15 dt:block" />
        <Container className="relative grid items-center gap-12 dt:grid-cols-2 dt:gap-16">
          <div className="relative order-2 mx-auto w-full max-w-[420px] dt:order-1">
            <div className="hero-float relative mx-auto h-[380px] w-[300px] dt:h-[480px] dt:w-full">
              <Image src="/images/about/about-2.png" alt="Pilgrims on their journey with Shery Travels" fill sizes="(max-width:900px) 300px, 440px" className="object-contain" />
            </div>
            <div className="absolute inset-x-0 -bottom-4 flex justify-center dt:inset-x-auto dt:left-[-20px] dt:block">
              <div className="flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-white px-5 py-3.5 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.5)]">
                <span className="font-serif text-[30px] font-bold leading-none text-navy">10+</span>
                <span className="text-left text-[12px] font-light leading-tight text-navy/70">years of<br />trusted service</span>
              </div>
            </div>
          </div>
          <div className="order-1 text-center dt:order-2 dt:text-left">
            <Eyebrow align="center" tone="white" className="mb-4 dt:justify-start">Our Identity</Eyebrow>
            <AccentHeading as="h2" before="Meet the Team Behind Your " accent="Journey" className="text-[28px] leading-[1.18] text-white dt:text-[40px]" />
            <ClampScroll lines={4} className="mx-auto mt-5 max-w-[540px] text-[15.5px] leading-[1.7] text-white/80 dt:mx-0 dt:text-[16.5px]">
              <p className="font-light text-pretty">
                Shery Travels came into existence on the idea of providing extraordinary travel experiences where pilgrims can spend worry-free time in Makkah &amp; Madinah. We offer clear, transparent and trustworthy services in visa processing, documentation, booking of comfortable hotels with Haram views, and convenient vehicles with English-speaking drivers. Faith-first guidance, end-to-end arrangements, exclusive deals &amp; discounts, and active 24/7 customer support are what our team does not compromise on.
              </p>
            </ClampScroll>
            <ul className="mx-auto mt-6 flex max-w-[520px] flex-col gap-2.5 text-left dt:mx-0 sm:flex-row sm:flex-wrap sm:gap-x-6">
              {["Faith-first guidance", "End-to-end arrangements", "Exclusive deals & discounts", "24/7 customer support"].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-[14.5px] font-medium text-white/90">
                  <span className="grid h-6 w-6 flex-none place-items-center rounded-full bg-gold/15 ring-1 ring-gold/30"><Check size={13} className="text-gold" /></span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* What we do — redesigned pillars (compact) */}
      <Section bg="lightblue" className="py-10 dt:py-14">
        <Container>
          <div className="mx-auto mb-9 max-w-[760px] text-center dt:mb-11">
            <Eyebrow className="mb-4">What we do</Eyebrow>
            <AccentHeading as="h2" before="Our Services at a " accent="Glance" className="text-[27px] leading-tight text-navy dt:text-[38px]" />
            <p className="mx-auto mt-4 max-w-[640px] text-[15.5px] font-light leading-[1.7] text-navy/80 dt:text-[16.5px]">
              We reform itineraries for our customers and ensure that travellers have their best time in KSA without any unpleasant experience. From hotel reservations to planning Ziyarat during Hajj &amp; Umrah, our team coordinates and makes your sacred journey smooth and easy.
            </p>
          </div>
          <div className="grid gap-4 dt:grid-cols-2 dt:gap-5">
            {SERVICES.map(({ Icon, title, body }, i) => (
              <div
                key={title}
                className="group relative overflow-hidden rounded-xl border border-navy/10 bg-white p-5 shadow-[0_16px_36px_-30px_rgba(26,62,110,0.45)] transition-transform duration-300 hover:-translate-y-1"
              >
                <span aria-hidden className="pointer-events-none absolute -right-1 -top-2 font-serif text-[48px] font-bold leading-none text-gold/15">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative mb-3 flex items-center gap-3">
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-gradient-to-br from-gold to-[#b4871a] text-navy shadow-[0_12px_26px_-12px_rgba(219,183,37,0.6)]">
                    <Icon size={21} />
                  </span>
                  <h3 className="font-serif text-[16.5px] font-bold leading-tight text-navy">{title}</h3>
                </div>
                <p className="relative text-[13.5px] font-light leading-relaxed text-navy/70">{body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Why Shery Travels — with image */}
      <Section bg="white" className="py-10 dt:py-14">
        <Container className="grid items-center gap-11 dt:grid-cols-2 dt:gap-16">
          <div className="order-1 text-center dt:text-left">
            <Eyebrow align="center" className="mb-4 dt:justify-start">Why Do Pilgrims Prefer Us?</Eyebrow>
            <AccentHeading as="h2" before="Every Detail Handled Before You " accent="Pack" className="text-[26px] leading-tight text-navy dt:text-[38px]" />
            <p className="mx-auto mt-5 max-w-[520px] text-[15.5px] font-light leading-[1.7] text-navy/80 dt:mx-0 dt:text-[16.5px]">
              Our clients&apos; positive, satisfied feedback, our reliability, and our tailor-made packages set us apart from the rest of the travel industry. The unmatched expertise and dedication of our Umrah and Hajj operators make every sacred trip a success. Our purpose is fulfilled when every pilgrim peacefully prays, stays, and praises us.
            </p>
            <div className="mt-7 flex flex-col gap-4 text-left">
              {WHY.map(({ Icon, title, body }) => (
                <div key={title} className="flex gap-4 rounded-2xl border border-navy/10 bg-ice p-5">
                  <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-gradient-to-br from-gold to-[#b4871a] text-navy shadow-[0_12px_26px_-12px_rgba(219,183,37,0.6)]">
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="mb-1 font-serif text-[17px] font-bold text-navy">{title}</h3>
                    <p className="text-[13.5px] font-light leading-relaxed text-navy/70">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative order-2 mx-auto w-full max-w-[440px]">
            <div className="relative mx-auto h-[380px] w-[300px] dt:h-[460px] dt:w-full">
              <Image src="/images/about/about-3.png" alt="The Shery Travels team" fill sizes="(max-width:900px) 300px, 440px" className="object-contain" />
            </div>
          </div>
        </Container>
      </Section>

      {/* Enquiry CTA (homepage design) */}
      <FormSection
        eyebrow="Stay Connected"
        headingBefore="Direct Flights. Handpicked Stays. Real Care. Let's "
        headingAccent="Start!"
        description="We don't just aim for excellence — we're ATOL protected and all our arrangements are Nusuk-supported. Registered in Saudi Arabia and UK Government compliant, we partner with top airlines including British Airways, Emirates, Qatar Airways and Etihad. Our expertise and services speak louder than our words — let's begin and connect with Allah."
        clampDescription={{ lines: 4 }}
      />

      {/* FAQ */}
      <FaqAccordion
        intro="Here are answers to a few common questions. You can contact our team in case of any confusion."
        items={FAQ}
      />
    </PageShell>
  );
}
