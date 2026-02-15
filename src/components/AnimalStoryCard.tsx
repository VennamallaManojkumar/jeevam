"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Animal } from "@/lib/animals";

interface AnimalStoryCardProps {
  animal: Animal;
  index?: number;
}

export default function AnimalStoryCard({
  animal,
  index = 0,
}: AnimalStoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.1, ease: "easeOut" }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-sm aspect-[4/5]">
        <Image
          src={animal.mainImage}
          alt={animal.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p className="text-xs tracking-widest uppercase text-accent mb-2">
            {animal.location}
          </p>
          <h3 className="font-serif text-2xl text-text-primary mb-3">
            {animal.name}
          </h3>
          <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
            {animal.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
