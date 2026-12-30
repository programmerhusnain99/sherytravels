import { pageMetadata } from "@/lib/seo";
import { RamadanPage } from "@/components/umrah/RamadanPage";
import { RAMADAN } from "@/data/packages/ramadanContent";

export const metadata = pageMetadata({
  path: "/umrah-packages/ramadan/",
  title: RAMADAN.meta.title,
  description: RAMADAN.meta.description,
  ogType: "article",
});

export default function RamadanUmrahPackagePage() {
  return <RamadanPage />;
}
