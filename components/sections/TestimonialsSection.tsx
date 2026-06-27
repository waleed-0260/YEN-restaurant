"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TestimonialCard } from "@/components/shared/TestimonialCard";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { testimonials } from "@/lib/data";

export function TestimonialsSection() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(testimonials.length / perPage);
  const visible = testimonials.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="bg-yen-jade py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 yen-lattice-bg opacity-30" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeReveal>
          <SectionHeading
            label="Guest Voices"
            title="What Our Guests Say"
            subtitle="The measure of any experience is in the memories it leaves. Here is what guests say about an evening at YEN."
            light
          />
        </FadeReveal>

        <div className="mt-12 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {visible.map((t) => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </motion.div>
          </AnimatePresence>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="p-2 border border-yen-ivory/20 text-yen-ivory/60 hover:text-yen-gold hover:border-yen-gold/40 disabled:opacity-30 transition-colors rounded-sm"
                aria-label="Previous testimonials"
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="flex gap-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === page ? "bg-yen-gold" : "bg-yen-ivory/30"
                    }`}
                    aria-label={`Go to page ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page === totalPages - 1}
                className="p-2 border border-yen-ivory/20 text-yen-ivory/60 hover:text-yen-gold hover:border-yen-gold/40 disabled:opacity-30 transition-colors rounded-sm"
                aria-label="Next testimonials"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
