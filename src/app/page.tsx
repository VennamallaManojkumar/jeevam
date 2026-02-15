import Image from "next/image";
import Link from "next/link";
import { galleryImages } from "@/lib/gallery";
import MasonryGrid from "@/components/MasonryGrid";
import SectionHeading from "@/components/SectionHeading";
import PlaceCard from "@/components/PlaceCard";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  const previewImages = galleryImages.slice(0, 8);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero.webp"
          alt="Wildlife at Bannerghatta National Park"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-bg" />
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <FadeIn delay={0.2}>
            <p className="text-xs tracking-[0.4em] uppercase text-accent mb-6">
              Wildlife &amp; Nature Photography
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-text-primary mb-6 leading-tight">
              Jeevam
            </h1>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="text-text-secondary text-lg md:text-xl mb-10 leading-relaxed">
              Where nature speaks through the lens. From the wildlife of
              Bannerghatta to the farming fields of Saidapur. Moments captured
              in light and silence.
            </p>
          </FadeIn>
          <FadeIn delay={0.8}>
            <Link
              href="/gallery"
              className="inline-block border border-accent text-accent px-8 py-3 text-sm tracking-widest uppercase hover:bg-accent hover:text-bg transition-all duration-500"
            >
              Explore the Wild
            </Link>
          </FadeIn>
        </div>

        {/* Scroll indicator */}
        <FadeIn delay={1.2} className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-px h-16 bg-gradient-to-b from-transparent to-accent/50" />
        </FadeIn>
      </section>

      {/* Places Section */}
      <section className="py-24 md:py-32 px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            label="Places"
            title="Where I&rsquo;ve Been"
            subtitle="The places that shaped these photographs. Each one a world of its own."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PlaceCard
              image="/images/gallery/Tiger-main.webp"
              title="Bannerghatta National Park"
              subtitle="Bangalore, Karnataka"
              description="Home to tigers, elephants, lions, and a rich diversity of wildlife. All my animal photographs come from here."
              href="/places/bannerghatta"
              index={0}
            />
            <PlaceCard
              image="/images/saidapur/farming/PaddyInHands1.webp"
              title="Saidapur"
              subtitle="Karimnagar, Telangana"
              description="My village. Wheat and rice fields, farmers at work, cows grazing, and the quiet rhythms of rural Telangana."
              href="/village"
              index={1}
            />
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 md:py-32 px-6 bg-bg-secondary">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            label="Gallery"
            title="Through the Lens"
            subtitle="A selection of moments frozen in time. Each frame a fragment of a larger story."
          />
          <MasonryGrid images={previewImages} columns={4} />
          <FadeIn className="text-center mt-16">
            <Link
              href="/gallery"
              className="inline-block border border-accent text-accent px-8 py-3 text-sm tracking-widest uppercase hover:bg-accent hover:text-bg transition-all duration-500"
            >
              Full Gallery
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 md:py-32 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <FadeIn>
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-6">
              About
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-text-primary mb-8">
              The Story Behind the Lens
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed mb-6">
              Jeevam is a personal photography project, born from visits to
              Bannerghatta National Park and the farming fields of my village,
              Saidapur. Every photograph is an attempt to capture the beauty and
              quiet dignity of the natural world.
            </p>
            <Link
              href="/about"
              className="text-sm tracking-widest uppercase text-accent hover:text-accent-light transition-colors duration-300"
            >
              Read More
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
