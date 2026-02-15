import type { Metadata } from "next";
import { animals } from "@/lib/animals";
import AnimalStoryCard from "@/components/AnimalStoryCard";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Stories",
  description:
    "Stories from the wild. One animal, one photograph, one moment. Discover the creatures of Bannerghatta National Park.",
};

export default function StoriesPage() {
  return (
    <section className="pt-32 pb-24 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Stories"
          title="Creatures of Bannerghatta"
          subtitle="Each animal has a story. One photograph, one encounter, one moment that stayed with me long after I left the park."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {animals.map((animal, index) => (
            <AnimalStoryCard key={animal.slug} animal={animal} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
