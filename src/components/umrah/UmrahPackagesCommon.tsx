import { PackagesShowcase } from "@/components/home/packages/PackagesShowcase";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FormSection, type FormSectionProps } from "@/components/home/form/FormSection";
import { CustomPackageForm } from "@/components/inquiry/CustomPackageForm";
import { WhyChooseUs } from "./WhyChooseUs";
import { SpiritualHighlights, type Highlight } from "./SpiritualHighlights";
import { FAQ, type IconCard } from "@/data/umrah/packages";
import { PACKAGE_CARDS } from "@/data/home/packageCards";

type CustomContent = { title?: string; accent?: string; description?: string };
type WhyContent = {
  eyebrow?: string;
  headingBefore?: string;
  headingAccent?: string;
  description?: string;
  cards?: IconCard[];
};
type ExploreContent = {
  eyebrow?: string;
  headingBefore?: string;
  headingAccent?: string;
  description?: string;
};
type HighlightsContent = {
  eyebrow?: string;
  headingBefore?: string;
  headingAccent?: string;
  description?: string;
  items?: Highlight[];
};
type FaqContent = { intro?: string; items?: { q: string; a: string }[] };

/**
 * The shared lower half of every Umrah page (index + tier + seasonal pages):
 * Customise package → Why choose us → Explore more → Spiritual highlights →
 * enquiry CTA → FAQ. Each block falls back to shared copy, but every page can
 * pass its own content.
 */
export function UmrahPackagesCommon({
  cta,
  highlightImage,
  exploreImages,
  custom,
  why,
  explore,
  highlights,
  faq,
  exploreClamp,
}: {
  cta?: FormSectionProps;
  /** Arch image for the Spiritual Highlights section. */
  highlightImage?: string;
  /** Per-page images for the "Explore more packages" showcase. */
  exploreImages?: string[];
  custom?: CustomContent;
  why?: WhyContent;
  explore?: ExploreContent;
  highlights?: HighlightsContent;
  faq?: FaqContent;
  /** When set, the "Explore more" description shows this many lines then scrolls. */
  exploreClamp?: { lines: number; linesDt?: number };
}) {
  // One explore card per provided image (loops over ALL of them); card copy
  // cycles through the shared package blurbs.
  const exploreCards =
    exploreImages && exploreImages.length
      ? exploreImages.map((image, i) => ({
          ...PACKAGE_CARDS[i % PACKAGE_CARDS.length],
          image,
        }))
      : PACKAGE_CARDS;

  return (
    <>
      <CustomPackageForm
        title={custom?.title ?? "Customise Your Umrah Package"}
        accent={custom?.accent ?? "Umrah"}
        description={
          custom?.description ??
          "Enjoy the flexibility to customise your Umrah package with trusted support, quality hotels, and convenient flight options."
        }
        image="/images/home/home-umrah-haram.webp"
        variant="umrah"
        theme="pilgrimage"
      />

      <WhyChooseUs {...(why ?? {})} />

      <PackagesShowcase
        eyebrow={explore?.eyebrow ?? "Keep exploring"}
        headingBefore={explore?.headingBefore ?? "Explore more "}
        headingAccent={explore?.headingAccent ?? "packages"}
        description={
          explore?.description ??
          "Browse other Umrah packages — flights, visa, hotels near the Haram and transport, all arranged for you."
        }
        packages={exploreCards}
        clampDescription={exploreClamp}
        viewAllHref="/umrah-packages/"
        bg="lightblue"
        py="py-9 dt:py-12"
      />

      <SpiritualHighlights image={highlightImage} {...(highlights ?? {})} />

      <FormSection {...cta} />

      <FaqAccordion
        intro={
          faq?.intro ??
          "Find answers to common questions about our Umrah packages, visas, room options and support during your pilgrimage."
        }
        items={faq?.items ?? FAQ}
      />
    </>
  );
}
