import type { Metadata } from "next";
import { galleryImages } from "@/lib/gallery";
import MasonryGrid from "@/components/MasonryGrid";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A collection of wildlife photographs from Bannerghatta National Park. Moments of beauty, power, and fragility captured in the wild.",
};

export default function GalleryPage() {
  return (
    <section className="pt-32 pb-24 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Gallery"
          title="Through the Lens"
          subtitle="All photographs from Bannerghatta National Park, Bangalore. Each image is a window into a moment that will never repeat."
        />
        <MasonryGrid images={galleryImages} columns={4} />
      </div>
    </section>
  );
}
