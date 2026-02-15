"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { GalleryImage } from "@/lib/gallery";

interface MasonryGridProps {
  images: GalleryImage[];
  columns?: number;
}

function GalleryItem({
  image,
  index,
}: {
  image: GalleryImage;
  index: number;
}) {
  const content = (
    <>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="w-full h-auto object-cover transition-[transform,filter] duration-700 group-hover:scale-[1.04] group-hover:brightness-110"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-xs text-text-primary/90">{image.alt}</p>
      </div>
    </>
  );

  const className = "group block relative overflow-hidden rounded-sm";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.1, 0.3),
        ease: "easeOut",
      }}
    >
      <div className={className}>{content}</div>
    </motion.div>
  );
}

export default function MasonryGrid({
  images,
  columns = 3,
}: MasonryGridProps) {
  const columnArrays: GalleryImage[][] = Array.from(
    { length: columns },
    () => []
  );

  images.forEach((image, index) => {
    columnArrays[index % columns].push(image);
  });

  const gridClass =
    columns >= 4
      ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4";

  return (
    <div className={gridClass}>
      {columnArrays.map((column, colIndex) => (
        <div key={colIndex} className="flex flex-col gap-4">
          {column.map((image, imgIndex) => (
            <GalleryItem key={image.src} image={image} index={imgIndex} />
          ))}
        </div>
      ))}
    </div>
  );
}
