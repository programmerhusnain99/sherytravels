import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { ClampScroll } from "@/components/ui/ClampScroll";

/** "Our Hajj Services" — copy + Inquire CTA on the left, arch artwork on the right. */
export function HajjServices() {
  return (
    <Section bg="white" className="relative overflow-hidden pb-10 dt:pb-16">
      {/* Decorative ring */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-[280px] w-[280px] rounded-full border border-gold/15 dt:left-1/2 dt:right-auto dt:h-[1000px] dt:w-[1000px] dt:-translate-x-1/2 dt:-top-0"
      />

      <Container className="relative pt-12 dt:pt-[88px]">
        <div className="grid items-stretch gap-10 dt:grid-cols-[1fr_1.02fr] dt:gap-16">
          {/* Left — copy */}
          <div className="text-center dt:text-left">
            <Reveal as="div">
              <Eyebrow align="center" tone="navy" className="mb-4 dt:justify-start">
                The fifth pillar
              </Eyebrow>
              <AccentHeading
                as="h2"
                before="All Inclusive Umrah Packages From Across "
                accent="UK"
                className="mb-4 text-[30px] leading-[1.2] text-navy dt:text-[44px] dt:leading-[1.14]"
              />
            </Reveal>
            <div className="mx-auto max-w-[560px] dt:mx-0">
              <ClampScroll lines={4} className="text-[16px] leading-[1.68] text-navy/90 dt:text-[17px] dt:leading-[1.72]">
                <p className="font-light text-pretty">
                  Now Umrah bookings made more easy and accessible across UK with the help of Shery
                  Travels. Regardless of your location, you can avail our services without compromising
                  quality or safety &amp; budget. Whether you live in London, Manchester, Birmingham,
                  or Glasgow, with one call &amp; our services are at your doorstep.
                </p>
                <p className="mt-4 font-light text-pretty">
                  Stay worry-free even after arriving in the state of Ihram, during the Miqat (often on
                  the plane), performing Tawaf (seven circuits around the Kaaba), Sa&apos;i (walking
                  between Safa and Marwah), and during Ziyarat. Our pilgrims enjoy air-conditioned
                  vehicles, trained drivers, &amp; expert guidance on your terms.
                </p>
              </ClampScroll>
            </div>

            <div className="mt-8 flex justify-center dt:justify-start">
              <Button
                href="/contact/"
                variant="gold"
                size="lg"
                className="w-full tracking-[0.06em] uppercase sm:w-auto"
              >
                <MessageCircle size={18} aria-hidden />
                <span>Talk to Our Team</span>
              </Button>
            </div>
          </div>

          {/* Right — pre-styled Hajj image. Fills the column so its height
              matches the copy (instead of its full natural aspect ratio). */}
          <div className="relative mx-auto h-[280px] w-full max-w-[460px] dt:h-full dt:max-w-none">
            <Image
              src="/images/home/hajj-services.png"
              alt="Pilgrims performing Hajj"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className="object-contain object-center"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
