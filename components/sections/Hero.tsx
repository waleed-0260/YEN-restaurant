"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/placeholder-hero.svg"
          alt="YEN restaurant — Cantonese fine dining at W Kuala Lumpur"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-b from-yen-ink/60 via-yen-ink/40 to-yen-ink/90" />
        <div className="absolute inset-0 yen-lattice-bg opacity-20" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block text-xs font-semibold tracking-[0.35em] uppercase text-yen-gold mb-6">
            W Kuala Lumpur · 121 Jalan Ampang
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-black text-yen-ivory leading-[1.05] mb-6"
          style={{ fontSize: "clamp(2.8rem, 8vw, 6.5rem)" }}
        >
          Timeless<br />
          <span className="text-yen-gold">Traditions,</span><br />
          Fearlessly<br />Reimagined.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-yen-ivory/70 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10"
        >
          Modern Cantonese fine dining led by Executive Chinese Chef Tan Kim Weng,
          inside W Kuala Lumpur's sleek yet nostalgic signature restaurant.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/contact-location"
            className="px-8 py-4 bg-yen-crimson hover:bg-yen-crimson-light text-yen-ivory font-semibold tracking-[0.15em] uppercase text-sm transition-colors duration-200 rounded-sm w-full sm:w-auto text-center"
          >
            Reserve a Table
          </Link>
          <Link
            href="/menu"
            className="px-8 py-4 border border-yen-ivory/30 hover:border-yen-gold hover:text-yen-gold text-yen-ivory font-semibold tracking-[0.15em] uppercase text-sm transition-all duration-200 rounded-sm w-full sm:w-auto text-center"
          >
            View Menu
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.1 }}
          className="flex justify-center gap-8 mt-14 pt-10 border-t border-yen-ivory/10"
        >
          {[
            { label: "Cantonese Heritage", value: "Since 2015" },
            { label: "Michelin Recommended", value: "★★★★★" },
            { label: "Executive Chef", value: "Tan Kim Weng" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-yen-ivory font-display font-bold text-lg sm:text-xl mb-1">
                {stat.value}
              </div>
              <div className="text-yen-ivory/40 text-xs tracking-[0.12em] uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="size-6 text-yen-gold/50 animate-bounce" />
      </motion.div>
    </section>
  );
}
