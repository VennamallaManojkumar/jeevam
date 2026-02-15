import type { Metadata } from "next";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import MasonryGrid from "@/components/MasonryGrid";
import SectionHeading from "@/components/SectionHeading";
import type { GalleryImage } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "My Village, Saidapur",
  description:
    "Life in Saidapur village, Karimnagar District, Telangana. Paddy fields, farming women, and the rhythms of rural India.",
};

const farmingImages: GalleryImage[] = [
  {
    src: "/images/saidapur/farming/PaddyInHands1.webp",
    alt: "Paddy held in hands, the harvest",
    width: 4000,
    height: 6000,
    location: "Saidapur, Telangana",
  },
  {
    src: "/images/saidapur/farming/WomenDoingPaddy2.webp",
    alt: "Women working in the paddy field",
    width: 4000,
    height: 6000,
    location: "Saidapur, Telangana",
  },
  {
    src: "/images/saidapur/farming/WomenDoingPaddyLandscape3.webp",
    alt: "Wide view of women farming in the paddy fields",
    width: 6000,
    height: 4000,
    location: "Saidapur, Telangana",
  },
  {
    src: "/images/saidapur/farming/WomenDoingPaddy5.webp",
    alt: "Women planting paddy in the field",
    width: 4000,
    height: 6000,
    location: "Saidapur, Telangana",
  },
  {
    src: "/images/saidapur/farming/GroupWomenDoingPaddy6.webp",
    alt: "Group of women farming paddy together",
    width: 6000,
    height: 4000,
    location: "Saidapur, Telangana",
  },
  {
    src: "/images/saidapur/farming/WomenDoingPaddy7.webp",
    alt: "Women bent over working in the rice field",
    width: 4000,
    height: 6000,
    location: "Saidapur, Telangana",
  },
  {
    src: "/images/saidapur/farming/WomenDoingPaddyLandscape8.webp",
    alt: "Landscape view of the paddy fields with workers",
    width: 6000,
    height: 4000,
    location: "Saidapur, Telangana",
  },
  {
    src: "/images/saidapur/farming/WomenDoingPaddyLandscape9.webp",
    alt: "Panoramic view of the farming fields",
    width: 6000,
    height: 4000,
    location: "Saidapur, Telangana",
  },
  {
    src: "/images/saidapur/farming/meWashingMyFace.webp",
    alt: "A moment by the fields",
    width: 4000,
    height: 6000,
    location: "Saidapur, Telangana",
  },
];

export default function VillagePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <Image
          src="/images/saidapur/farming/PaddyInHands1.webp"
          alt="Saidapur farming fields"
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
                Karimnagar District, Telangana
              </p>
              <h1 className="font-serif text-4xl md:text-6xl text-text-primary mb-3">
                Saidapur
              </h1>
              <p className="text-text-secondary text-lg max-w-2xl">
                My village in Telangana, where paddy fields stretch to the
                horizon, women work the land together, and life moves at the
                pace of the seasons.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 md:py-24 px-6">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <p className="text-text-secondary text-lg leading-relaxed mb-4">
              Saidapur is a small village in Saidapur Mandal, Karimnagar
              District, Telangana (505472). It&apos;s where I grew up,
              surrounded by open fields, farmers at work, and the simple beauty
              of rural life.
            </p>
            <p className="text-text-secondary leading-relaxed">
              During my visits home, I captured moments from the farming fields.
              Women planting paddy together, hands holding freshly harvested
              rice, and the quiet rhythm of a life connected to the land.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="pb-24 px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            label="The Fields"
            title="Farming Life"
            subtitle="Paddy fields and the women who work them. The backbone of Saidapur."
          />
          <MasonryGrid images={farmingImages} columns={3} />
        </div>
      </section>
    </>
  );
}
