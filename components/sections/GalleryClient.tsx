"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { galleryImages } from "@/lib/data";
import type { GalleryImage } from "@/types";

const categories = [
  { id: "all", label: "All" },
  { id: "interior", label: "Interior" },
  { id: "dishes", label: "Dishes" },
  { id: "cocktails", label: "Cocktails" },
  { id: "experiences", label: "Experiences" },
] as const;

type CategoryFilter = (typeof categories)[number]["id"];

export function GalleryClient() {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  const filtered =
    filter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === filter);

  return (
    <>
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`px-5 py-2 text-xs font-semibold tracking-[0.15em] uppercase transition-all rounded-sm ${
              filter === cat.id
                ? "bg-yen-gold text-yen-ink"
                : "border border-yen-gold/25 text-yen-ivory/60 hover:text-yen-gold hover:border-yen-gold/50"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
        >
          {filtered.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-sm border border-yen-gold/10 hover:border-yen-gold/30 transition-colors"
              onClick={() => setLightbox(img)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                unoptimized
              />
              <div className="absolute inset-0 bg-yen-ink/0 group-hover:bg-yen-ink/30 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="text-yen-gold text-2xl">⊕</div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-yen-ink/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-yen-ivory text-xs">{img.alt}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-yen-ink/95 backdrop-blur-sm p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 p-2 text-yen-ivory/60 hover:text-yen-gold transition-colors"
              aria-label="Close lightbox"
              onClick={() => setLightbox(null)}
            >
              <X className="size-6" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl max-h-[80vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                width={lightbox.width}
                height={lightbox.height}
                className="object-contain rounded-sm max-h-[75vh] w-auto"
                unoptimized
              />
              <div className="mt-3 text-center">
                <p className="text-yen-ivory/60 text-sm">{lightbox.alt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
