"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ChevronRight } from "lucide-react";
import type { ExperienceItem } from "@/types";

interface ExperienceCardProps {
  experience: ExperienceItem;
  index?: number;
}

export function ExperienceCard({ experience, index = 0 }: ExperienceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="group relative bg-yen-ink-light border border-yen-gold/15 rounded-sm overflow-hidden flex flex-col"
    >
      {/* Image */}
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <Image
          src={experience.image}
          alt={experience.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-yen-ink via-yen-ink/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-yen-gold text-xs tracking-[0.2em] uppercase font-semibold mb-2">
          {experience.subtitle}
        </p>
        <h3 className="font-display text-xl font-bold text-yen-ivory mb-3 group-hover:text-yen-gold transition-colors">
          {experience.title}
        </h3>
        <p className="text-yen-ivory/60 text-sm leading-relaxed mb-4 flex-1">
          {experience.description}
        </p>
        <div className="space-y-3 mb-6">
          <div className="flex items-start gap-2">
            <Clock className="size-3.5 text-yen-gold mt-0.5 flex-shrink-0" />
            <span className="text-yen-ivory/70 text-xs leading-tight">{experience.timing}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-yen-ivory font-semibold text-sm">{experience.price}</span>
            {experience.priceNote && (
              <span className="text-yen-ivory/40 text-xs">{experience.priceNote.split(".")[0]}</span>
            )}
          </div>
        </div>
        <div className="yen-gold-line mb-5" />
        <Link
          href={`/experiences#${experience.id}`}
          className="flex items-center justify-center gap-2 py-3 border border-yen-gold/30 text-yen-gold text-xs font-semibold tracking-[0.15em] uppercase hover:bg-yen-gold hover:text-yen-ink transition-all duration-200 rounded-sm group/btn"
        >
          Reserve This Experience
          <ChevronRight className="size-3.5 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.article>
  );
}
