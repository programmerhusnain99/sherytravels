import { ChevronDown } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AccentHeading } from "@/components/ui/AccentHeading";

// Homepage FAQ — verbatim client copy.
const FAQS = [
  {
    q: "What is the average cost of Umrah package UK at Shery Travels?",
    a: "Umrah package prices vary depending on travel dates, hotel ratings, flight options, and length of stay. At Shery Travels, it starts from £549.",
  },
  {
    q: "What is included in an Umrah package from the UK?",
    a: "Most packages cover return flights, hotel stays, assistance with visas, and ground transportation. Inclusions are subject to change with each package.",
  },
  {
    q: "What is the best time to make the pilgrimage to Makkah from the UK?",
    a: "It is advised to book early, particularly during Ramadan, school vacations, and high-demand periods, as it is possible to book up quickly.",
  },
  {
    q: "Is there a visa available for British citizens to do Umrah?",
    a: "British nationals require an appropriate visa or entry permission to enter Saudi Arabia. Requirements are based on the type of visa and the current laws.",
  },
  {
    q: "Is it possible to book a family Umrah package?",
    a: "Yes. Some family Umrah packages offer appropriate accommodations, flights and transportation to facilitate traveling with children.",
  },
  {
    q: "What is the average span of time of an Umrah package?",
    a: "Mostly, Umrah packages come in 7 days, 10 days, 14 days, or 21 days depending upon your travel plan and budget.",
  },
  {
    q: "May I stay in hotels close to Haram in Makkah and Madinah?",
    a: "Yes. Accommodation near Masjid al-Haram in Makkah and Madinah is available upon request, depending on the hotel package you choose.",
  },
  {
    q: "What is the difference between Hajj and Umrah packages?",
    a: "Hajj is a \"must\" for eligible Muslims and is undertaken on certain Islamic dates. It is possible to do Umrah during most of the year.",
  },
  {
    q: "Is it possible to avail an Umrah package on installments?",
    a: "You can contact the team at Shery Travels to see what payment options are available.",
  },
];

/**
 * Homepage FAQ. Server-rendered, JavaScript-free accordion built on native
 * <details>/<summary>. First item open. Gold chevron rotates on open.
 */
export function FaqSection() {
  return (
    <Section bg="ice" className="py-12 dt:py-16">
      <Container>
        {/* Header */}
        <div className="mx-auto mb-10 max-w-[700px] text-center dt:mb-12">
          <Eyebrow align="center" className="mb-4">
            Common questions
          </Eyebrow>
          <AccentHeading
            as="h2"
            before="Frequently Asked "
            accent="Questions"
            className="text-[28px] leading-[1.22] text-navy dt:text-[42px] dt:leading-[1.16]"
          />
          <p className="mx-auto mt-4 max-w-[640px] text-[15.5px] font-light leading-[1.65] text-navy/75">
            Find answers to common questions about our transportation, Umrah and Hajj services,
            documentation, customization options, or support during your pilgrimage.
          </p>
        </div>

        {/* Accordion — fixed-height scroll area: ~4 rows visible, scroll for the rest. */}
        <div className="mx-auto max-w-[760px]">
          <div className="max-h-[340px] overflow-y-auto pr-3 [scrollbar-color:theme(colors.gold)_transparent] [scrollbar-width:thin]">
          {FAQS.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              className="group border-b border-navy/12 py-5"
            >
              <summary className="flex cursor-pointer list-none select-none items-center justify-between gap-4 font-serif text-[16px] font-bold leading-[1.36] text-navy [&::-webkit-details-marker]:hidden dt:text-[17px]">
                <span>{item.q}</span>
                <ChevronDown
                  size={22}
                  aria-hidden
                  className="shrink-0 text-gold transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <p className="mt-3 pr-9 text-[14.5px] font-light leading-[1.6] text-navy/85 dt:text-[15px] dt:leading-[1.62]">
                {item.a}
              </p>
            </details>
          ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
