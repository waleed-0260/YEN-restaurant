import Image from "next/image";
import Link from "next/link";
import { FadeReveal } from "@/components/shared/FadeReveal";

export function AboutStrip() {
  return (
    <section className="bg-yen-ivory py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <FadeReveal direction="right">
            <div className="relative h-80 sm:h-96 lg:h-[520px] rounded-sm overflow-hidden">
              <Image
                src="/images/placeholder-landscape.svg"
                alt="YEN restaurant interior — a sleek yet nostalgic Cantonese space"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                unoptimized
              />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-yen-ink/90 backdrop-blur-sm border border-yen-gold/20 p-4 rounded-sm">
                  <p className="text-yen-gold text-xs tracking-[0.2em] uppercase font-semibold mb-1">
                    Executive Chinese Chef
                  </p>
                  <p className="font-display font-bold text-yen-ivory text-xl">
                    Tan Kim Weng
                  </p>
                </div>
              </div>
            </div>
          </FadeReveal>

          <FadeReveal direction="left" delay={0.15}>
            <div className="space-y-6">
              <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-yen-jade">
                Our Story
              </span>
              <h2 className="font-display font-black text-yen-ink text-4xl sm:text-5xl leading-tight">
                A Sleek Yet<br />
                <span className="text-yen-jade">Nostalgic</span> Space
              </h2>
              <div className="h-px bg-gradient-to-r from-yen-gold to-transparent w-16" />
              <p className="text-yen-ink/70 text-base leading-relaxed">
                YEN is W Kuala Lumpur&rsquo;s signature Cantonese restaurant — a place where time-honoured
                flavours meet fearless innovation. Under the guidance of Executive Chinese Chef Tan Kim Weng,
                our kitchen fuses the deep culinary heritage of Canton with contemporary technique and
                the finest locally sourced ingredients.
              </p>
              <p className="text-yen-ink/70 text-base leading-relaxed">
                Set within W Hotel&rsquo;s design-forward aesthetic, the dining room is at once theatrical
                and intimate — rich jewel tones, dramatic lighting, and sculptural forms that pay homage
                to Cantonese craft while speaking entirely in the language of now.
              </p>
              <p className="text-yen-ink/70 text-base leading-relaxed">
                Every detail — from the handcrafted dim sum to the cocktail program rooted in Chinese
                culinary philosophy — reflects a single guiding conviction: that the most exhilarating
                way to honour tradition is to reimagine it, fearlessly.
              </p>
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 text-yen-jade font-semibold text-sm tracking-[0.1em] uppercase hover:text-yen-crimson transition-colors group"
              >
                Our Full Story
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </FadeReveal>
        </div>
      </div>
    </section>
  );
}
