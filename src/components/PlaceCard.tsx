"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface PlaceCardProps {
  image: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  index?: number;
}

export default function PlaceCard({
  image,
  title,
  subtitle,
  description,
  href,
  index = 0,
}: PlaceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
    >
      <Link href={href} className="group block">
        <div className="relative overflow-hidden rounded-sm aspect-[16/10]">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <p className="text-xs tracking-widest uppercase text-accent mb-2">
              {subtitle}
            </p>
            <h3 className="font-serif text-2xl md:text-3xl text-text-primary mb-2">
              {title}
            </h3>
            <p className="text-sm text-text-secondary line-clamp-2">
              {description}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
