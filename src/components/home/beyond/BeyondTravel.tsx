import Image from "next/image";
import { Award, Users, Headset, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Button } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { DropBounce } from "@/components/motion/DropBounce";
import { ClampScroll } from "@/components/ui/ClampScroll";

const STATS = [
  { Icon: Award, value: "20,000+", label: "Smooth Journeys" },
  { Icon: Users, value: "50,000+", label: "Happy Pilgrims" },
  { Icon: Headset, value: "5000+", label: "Elders Served" },
];

/**
 * Navy band under the floating enquiry card. On desktop: copy + stats on the
 * left, an image on the right. On mobile: the same centered compact column
 * (image hidden).
 */
export function BeyondTravel() {
  return (
    <Section bg="navy" className="relative overflow-hidden pb-10 pt-20 dt:pb-16 dt:pt-24">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(219,183,37,0.14),transparent_70%)]" />

      <Container className="relative flex flex-col gap-10 dt:grid dt:grid-cols-[1.05fr_0.9fr] dt:items-center dt:gap-14">
        {/* Content (left on desktop; below the image on mobile) */}
        <div className="order-2 dt:order-1">
          <Reveal as="div" className="mx-auto max-w-[760px] text-center dt:mx-0 dt:text-left">
            <Eyebrow align="center" tone="white" className="mb-4 dt:justify-start">Ready for Umrah?</Eyebrow>
            <AccentHeading
              as="h2"
              before="From Your UK Doorstep to the Haram — Every Detail "
              accent="Sorted"
              className="text-[28px] leading-[1.16] text-white dt:text-[40px]"
            />
            <ClampScroll
              lines={4}
              linesDt={999}
              className="mx-auto mt-4 max-w-[600px] text-[15.5px] leading-[1.7] text-white/80 dt:mx-0 dt:text-[16.5px]"
            >
              <p className="font-light text-pretty">
                Your way to the House of Allah starts before you reach the Haram. It begins with
                diligent planning and a company you can rely on to handle the details. Understanding
                this need, our Umrah travel agents UK work around the clock to make your holy journey
                unforgettable. Our budget-friendly Umrah packages let you experience the peaceful
                focus on Ibadah.
              </p>
            </ClampScroll>
          </Reveal>

          <Stagger as="div" gap={0.12} delay={0.1} className="mx-auto mt-9 grid max-w-[640px] gap-4 sm:grid-cols-3 dt:mx-0">
            {STATS.map(({ Icon, value, label }) => (
              <StaggerItem
                as="div"
                key={label}
                direction="up"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 transition-colors hover:border-gold/40 sm:flex-col sm:gap-2 sm:py-5 sm:text-center"
              >
                <span className="grid h-12 w-12 flex-none place-items-center rounded-xl border border-gold/50 text-gold">
                  <Icon size={22} />
                </span>
                <div>
                  <div className="font-serif text-[26px] font-bold leading-none text-gold dt:text-[28px]">{value}</div>
                  <div className="mt-1.5 text-[12.5px] font-light text-white/80">{label}</div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <DropBounce className="mt-9 flex justify-center dt:justify-start">
            <Button href="/about/" variant="gold" size="lg" className="rounded-lg uppercase tracking-[0.06em]">
              Discover Shery Travels
              <ArrowRight size={18} aria-hidden />
            </Button>
          </DropBounce>
        </div>

        {/* Image — plain image, no frame. Above the content on mobile, right on desktop. */}
        <div className="order-1 relative mx-auto w-full max-w-[440px] dt:order-2">
          <div className="hero-float relative h-[320px] w-full dt:h-[460px]">
            <Image src="/images/home/hajj-experiences.png" alt="Pilgrims on their journey with Shery Travels" fill sizes="440px" className="object-contain" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
