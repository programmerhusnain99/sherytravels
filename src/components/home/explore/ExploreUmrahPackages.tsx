import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Button } from "@/components/ui/Button";
import { PackageRow } from "@/components/home/packages/PackageRow";
import { Reveal } from "@/components/motion/Reveal";
import { ClampScroll } from "@/components/ui/ClampScroll";
import type { PackageCard } from "@/data/home/packageCards";

const UMRAH: PackageCard[] = [
  {
    title: "3-Star Umrah",
    image: "/images/home/explore-umrah/umrah-pkg-1.jpg",
    highlights: ["7 Nights · 4 Makkah / 3 Madinah", "Comfortable hotels near the Haram", "Visa & Transport included"],
    price: "$940",
    href: "/umrah-packages/3-star/",
  },
  {
    title: "4-Star Umrah",
    image: "/images/home/explore-umrah/umrah-pkg-2.jpg",
    highlights: ["10 Nights · 5 Makkah / 5 Madinah", "Closer, premium-comfort hotels", "Visa & Transport included"],
    price: "$1,140",
    href: "/umrah-packages/4-star/",
  },
  {
    title: "5-Star Umrah",
    image: "/images/home/explore-umrah/umrah-pkg-3.jpg",
    highlights: ["6 Nights · 3 Makkah / 3 Madinah", "5★ Haram-view rooms", "Private transfers & guide"],
    price: "$1,670",
    href: "/umrah-packages/5-star/",
  },
];

/** Homepage: Umrah package tiers as 3 big cards (static), with a View-all button. */
export function ExploreUmrahPackages() {
  return (
    <Section bg="white" className="py-8 dt:py-12">
      <Container>
        <Reveal as="div" className="mx-auto mb-10 max-w-[760px] text-center dt:max-w-[980px]">
          <Eyebrow align="center" className="mb-4">Umrah Built Around You</Eyebrow>
          <AccentHeading
            as="h2"
            before="Family, Couple & Group Umrah — Done Your "
            accent="Way"
            className="text-[28px] leading-[1.16] text-navy dt:text-[42px]"
          />
          <ClampScroll
            lines={4}
            linesDt={999}
            className="mx-auto mt-4 max-w-[640px] text-[15.5px] leading-[1.68] text-navy/80 dt:max-w-[900px] dt:text-[16.5px]"
          >
            <p className="font-light text-pretty">
              At Shery Travels, flexibility is our policy, catering to the requirements of our
              customers, regardless of whether they are travelling with family, friends, or as a
              couple, to make your Umrah trip special. Select from short-term (one week) to long-term
              (two weeks) packages and enjoy our clear-cut Umrah packages with no hidden charges.
              Getting ready to go on vacation during Ramadan or school breaks? Contact our best Umrah
              travel agents and enjoy the best Umrah deals and customized advice.
            </p>
          </ClampScroll>
        </Reveal>

        <div className="mx-auto dt:max-w-[1040px]">
          <PackageRow cards={UMRAH} />
        </div>

        <div className="mt-10 flex justify-center">
          <Button href="/umrah-packages/" variant="gold" size="lg" className="rounded-lg uppercase tracking-[0.06em]">
            View all Umrah packages
            <ArrowRight size={18} aria-hidden />
          </Button>
        </div>
      </Container>
    </Section>
  );
}
