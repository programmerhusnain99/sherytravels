import { Container } from "@/components/ui/Container";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { ClampScroll } from "@/components/ui/ClampScroll";
import { HeroArch } from "./HeroArch";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
/** Home-only hero copy — other pages keep the shared HERO_DESCRIPTION. */
const HOME_HERO_DESCRIPTION =
  "Finding a seamless, stress-free pilgrimage partner among multiple options has now become very easy. Here is the best Umrah Travel Agency UK that puts you first at every step. At Shery Travels, transparent prices, expert guidance, and trustworthy travel agents ensure safe flights, hotel bookings, comfortable accommodation within a walkable radius of the Haram in Makkah and Masjid an-Nabawi in Madinah, and airport & inter-city transfers. Moreover, pilgrims get affordable 3-star, 4-star and 5-star Umrah packages starting from just £549.";

/**
 * Homepage hero. Server-rendered content (heading, copy = SEO) with one client
 * island: the arch image cross-fade + rotating stat badges.
 * Order on every breakpoint: H1 title → image.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(to_bottom,#ffffff_0%,#ffffff_62%,#f2fdff_100%)]">
      <Container className="relative pb-32 pt-4 text-center dt:pb-28 dt:pt-7">
        <Stagger mount gap={0.14} className="relative flex flex-col items-center">
          <StaggerItem className="order-1 w-full">
            <AccentHeading
              as="h1"
              before="Begin Your Sacred "
              accent="Journey"
              className="mx-auto max-w-[640px] text-[30px] leading-[1.14] text-navy dt:text-[44px] dt:leading-[1.12]"
            />
          </StaggerItem>

          <StaggerItem className="order-2 mt-8 w-full dt:mt-10">
            <HeroArch />
          </StaggerItem>

          <StaggerItem className="order-3 mt-7 w-full dt:mt-9">
            <ClampScroll
              lines={3}
              className="mx-auto max-w-[680px] text-center text-[15.5px] leading-[1.7] text-navy/80 dt:max-w-[960px] dt:text-[16.5px]"
            >
              <p className="font-light text-pretty">{HOME_HERO_DESCRIPTION}</p>
            </ClampScroll>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
}
