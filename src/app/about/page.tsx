import type { Metadata } from "next";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story behind Jeevam, a personal photography project capturing wildlife at Bannerghatta and rural life in Saidapur.",
};

export default function AboutPage() {
  return (
    <section className="pt-32 pb-24 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <FadeIn className="text-center mb-20">
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-4">
            About
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-text-primary mb-6">
            The Story Behind Jeevam
          </h1>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg leading-relaxed">
            A personal project born from a love for nature, wildlife, and the
            quiet beauty of the places I call home.
          </p>
        </FadeIn>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Image */}
          <FadeIn direction="left">
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
              <Image
                src="/images/manoj.webp"
                alt="Manoj, the photographer behind Jeevam"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </FadeIn>

          {/* Text */}
          <FadeIn direction="right" delay={0.2}>
            <div className="space-y-6">
              <h2 className="font-serif text-3xl text-text-primary">
                Where It Began
              </h2>
              <p className="text-text-secondary leading-relaxed">
                I&apos;m <span className="text-text-primary font-medium">Vennamalla Manoj Kumar</span>,
                son of Vennamalla Srinivas and Srilatha. Jeevam means &ldquo;life&rdquo; in
                Sanskrit. It started as a personal project to document the
                wildlife I encountered at Bannerghatta National Park in
                Bangalore. What began as casual photography during weekend
                visits turned into something more meaningful, a way of seeing
                and appreciating the animals that share our world.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Bannerghatta is the only wildlife park I&apos;ve visited so far,
                but it&apos;s been more than enough to fill me with wonder.
                Tigers, elephants, lions, crocodiles, cobras, zebras. Each
                visit revealed something new. Every photograph here comes from
                those trips.
              </p>

              <h2 className="font-serif text-3xl text-text-primary pt-4">
                My Village
              </h2>
              <p className="text-text-secondary leading-relaxed">
                Beyond the wildlife, Jeevam also captures life in Saidapur, my
                village in Karimnagar District, Telangana. The farming fields
                where wheat and rice grow, the cows and calves that graze beside
                the crops, the tractors preparing the soil for the next season,
                and the white birds that rise over the fields at dusk.
              </p>
              <p className="text-text-secondary leading-relaxed">
                These are the places and moments that shaped how I see the
                world. Jeevam is my way of sharing them.
              </p>

              <h2 className="font-serif text-3xl text-text-primary pt-4">
                The Philosophy
              </h2>
              <p className="text-text-secondary leading-relaxed">
                I&apos;m not a professional photographer, just someone who
                finds beauty in animals and nature. Every image in this
                collection was taken with respect for the subject and a genuine
                curiosity about the natural world. No perfect gear, no elaborate
                setups. Just patience and the willingness to observe.
              </p>
              <p className="text-text-secondary leading-relaxed">
                If a single photograph from this project makes someone pause and
                appreciate the world around them, then it was worth every
                moment.
              </p>

              {/* Gear section */}
              <div className="pt-8 mt-8 border-t border-white/10">
                <h3 className="text-xs tracking-widest uppercase text-text-secondary mb-6">
                  My Gear
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-text-secondary">Camera</p>
                    <p className="text-sm text-text-primary">
                      Sony Alpha 6400 (Mirrorless)
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary">Telephoto</p>
                    <p className="text-sm text-text-primary">
                      Sony E 55-210mm f/4.5-6.3 OSS
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-text-secondary">Kit Lens</p>
                    <p className="text-sm text-text-primary">
                      Sony E PZ 16-50mm f/3.5-5.6 OSS
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
