import { PackagesShowcase } from "@/components/home/packages/PackagesShowcase";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FormSection, type FormSectionProps } from "@/components/home/form/FormSection";
import { CustomPackageForm } from "@/components/inquiry/CustomPackageForm";
import { WhyChooseUs } from "./WhyChooseUs";
import { SpiritualHighlights } from "./SpiritualHighlights";
import { FAQ } from "@/data/umrah/packages";
import { PACKAGE_CARDS } from "@/data/home/packageCards";

/**
 * The shared lower half of every Umrah page (index + tier pages):
 * Why choose us → Explore more → Spiritual highlights → enquiry CTA → FAQ.
 * The enquiry CTA ("Ready to begin your Umrah journey") sits above the FAQ.
 */
export function UmrahPackagesCommon({
  cta,
  highlightImage,
  exploreImages,
}: {
  cta?: FormSectionProps;
  /** Arch image for the Spiritual Highlights section. */
  highlightImage?: string;
  /** Per-page images for the "Explore more packages" showcase. */
  exploreImages?: string[];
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
        title="Customise Your Umrah Package"
        accent="Umrah"
        description="Enjoy the flexibility to customise your Umrah package with trusted support, quality hotels, and convenient flight options."
        image="/images/home/home-umrah-haram.webp"
        variant="umrah"
        theme="pilgrimage"
      />

      <WhyChooseUs />

      <PackagesShowcase
        eyebrow="Keep exploring"
        headingBefore="Explore more "
        headingAccent="packages"
        description="Browse other Umrah packages — flights, visa, hotels near the Haram and transport, all arranged for you."
        packages={exploreCards}
        viewAllHref="/umrah-packages/"
        bg="lightblue"
        py="py-9 dt:py-12"
      />

      <SpiritualHighlights image={highlightImage} />

      <FormSection {...cta} />

      <FaqAccordion
        intro="Find answers to common questions about our Umrah packages, visas, room options and support during your pilgrimage."
        items={FAQ}
      />
    </>
  );
}
