import type { Metadata } from "next";
import Image from "next/image";
import { galleryImages } from "@/lib/gallery";
import MasonryGrid from "@/components/MasonryGrid";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Bannerghatta National Park",
  description:
    "Wildlife photography from Bannerghatta National Park, Bangalore. Home to tigers, elephants, lions, and a rich diversity of life.",
};

export default function BannerghattaPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <Image
          src="/images/gallery/Tiger-main.webp"
          alt="Bannerghatta National Park"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-bg" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="mx-auto max-w-7xl">
            <FadeIn>
              <p className="text-xs tracking-[0.3em] uppercase text-accent mb-4">
                Bangalore, Karnataka
              </p>
              <h1 className="font-serif text-4xl md:text-6xl text-text-primary mb-3">
                Bannerghatta National Park
              </h1>
              <p className="text-text-secondary text-lg max-w-2xl">
                A biological treasure just outside Bangalore. Home to tigers,
                elephants, lions, crocodiles, and dozens of species thriving in
                the forests of southern Karnataka.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* About the Park */}
      <section className="py-16 md:py-24 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <p className="text-text-secondary text-lg leading-relaxed mb-4">
              Bannerghatta National Park, established in 1971, spans over 104
              square kilometres of deciduous forests, scrublands, and rocky
              terrain. It houses a zoo, a butterfly park, and a safari area where
              animals roam in large, natural enclosures.
            </p>
            <p className="text-text-secondary leading-relaxed">
              All the wildlife photographs below were taken during my visits to
              this park. Each one a moment of connection with the incredible
              animals that call this place home.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="pb-24 px-6">
        <div className="mx-auto max-w-7xl">
          <MasonryGrid images={galleryImages} columns={4} />
        </div>
      </section>
    </>
  );
}
