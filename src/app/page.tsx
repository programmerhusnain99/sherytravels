import { pageMetadata } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Hero } from "@/components/home/hero/Hero";
import { HeroEnquiry } from "@/components/home/hero/HeroEnquiry";
import { BeyondTravel } from "@/components/home/beyond/BeyondTravel";
import { PackagesShowcase } from "@/components/home/packages/PackagesShowcase";
import { UmrahSection } from "@/components/home/umrah/UmrahSection";
import { ExploreUmrahPackages } from "@/components/home/explore/ExploreUmrahPackages";
import { FirstChoice } from "@/components/home/first-choice/FirstChoice";
import { PerfectPackages } from "@/components/home/perfect/PerfectPackages";
import { TransportSection } from "@/components/home/transport/TransportSection";
import { HajjServices } from "@/components/home/hajj/HajjServices";
import { HajjExperiences } from "@/components/home/hajj/HajjExperiences";
import { HotelsSection } from "@/components/home/hotels/HotelsSection";
import { FormSection } from "@/components/home/form/FormSection";
import { CustomPackageForm } from "@/components/inquiry/CustomPackageForm";
import { FaqSection } from "@/components/home/faqs/FaqSection";
import { TrustStrip } from "@/components/home/trust/TrustStrip";

export const metadata = pageMetadata({
  path: "/",
  title: "Avail inclusive deals at best Umrah travel agency UK",
  description:
    "Shery Travels is the best Umrah travel agency UK that assists pilgrims with flights, visas, hotels, and transfers. Pilgrims enjoy a worry-free itinerary starting from £549.",
  ogType: "website",
});

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Header active="/" />
      <main>
        <Hero />
        <HeroEnquiry />
        <BeyondTravel />
        <PackagesShowcase
          layout="split"
          loop
          bg="white"
          eyebrow="Premium Package Deals"
          headingBefore="Grab Our Top Umrah Deals Before Peak Season Fills "
          headingAccent="Up"
          description="Peak season Umrah dates are booked early as they are in high demand. Under Shery Travels, discover the best Umrah packages that are supported by the industry's best credentials such as IATA accreditation, Nusuk authorisation, endorsement by the Ministry of Hajj & Umrah, and an MoU partnership with the Saudi Tourism Authority. These connections are indicative of our responsibilities for professional travel arrangements and pilgrim care."
          clampDescription={{ lines: 4 }}
        />
        <UmrahSection />
        <ExploreUmrahPackages />
        <CustomPackageForm
          title="Customise Your Umrah Package"
          accent="Umrah"
          description="Enjoy the flexibility to customise your Umrah package with trusted support, quality hotels, and convenient flight options."
          image="/images/home/home-hero-madinah.webp"
          variant="umrah"
        theme="home"
        />
        <FirstChoice />
        <PerfectPackages
          eyebrow="Guided Ziyarat Tours"
          headingBefore="Walk Through the Living History of "
          headingAccent="Islam"
          headingClassName="text-[24px] leading-[1.2] text-navy dt:text-[34px] dt:leading-[1.16]"
          clampLines={3}
          description="Get the opportunity to visit the most amazing destinations from Makkah to Madinah, whether they are sacred streets of Makkah and Madinah, misty rose valleys of Taif, the historic battlefields of Badr & Uhud, the ancient Nabataean heritage of AlUla, the coastal glamour of Jeddah, the heritage-rich Yanbu, the mountain escapes of Abha, the historic charm of Khaybar, the royal capital of Riyadh, or the Arabian Gulf heritage of Dammam. Choose any package and get the most strategic, beneficial partnership from us."
        />
        <TransportSection />
        <HajjServices />
        <HajjExperiences />
        <HotelsSection />
        <FormSection
          eyebrow="Plans to Execution — One Click Away"
          headingBefore="Effortless Umrah & Hajj Planning at One Certified "
          headingAccent="Place"
          description="Spending hours comparing flights, checking hotel distances, arranging transport, and coordinating drivers can make pilgrimage planning overwhelming. Save time and focus on what matters most. Simply share your preferred travel dates, departure city, and room requirements. Within 24 hours, our travel team will provide carefully curated, all-inclusive Umrah package options tailored to your needs."
          clampDescription={{ lines: 4 }}
        />
        <FaqSection />
        <TrustStrip />
      </main>
      <Footer />
    </>
  );
}
