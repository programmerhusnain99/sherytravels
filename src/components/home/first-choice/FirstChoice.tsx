import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Reveal } from "@/components/motion/Reveal";
import { FEATURES } from "@/data/home/features";
import { FirstChoiceRail } from "./FirstChoiceRail";

/** "What makes Shery Travels the first choice" — station rail + navy stage. */
export function FirstChoice() {
  return (
    <section className="bg-lightblue py-12 dt:py-16">
      <Container>
        <Reveal as="div" className="mx-auto mb-10 max-w-[760px] text-center dt:mb-14">
          <Eyebrow className="mb-4">Why Pilgrims Choose Us</Eyebrow>
          <AccentHeading
            as="h2"
            before="More Than Travel. A Journey Planned Around "
            accent="You"
            className="text-[28px] leading-tight text-navy dt:text-[42px]"
          />
        </Reveal>
        <FirstChoiceRail features={FEATURES} />
      </Container>
    </section>
  );
}
