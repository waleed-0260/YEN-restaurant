import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";

export const metadata: Metadata = {
  title: "About YEN",
  description:
    "The story behind YEN — timeless traditions, fearlessly reimagined. Cantonese fine dining inside W Kuala Lumpur.",
};

const pillars = [
  {
    label: "Heritage",
    title: "Rooted in Canton",
    body: "Every dish at YEN begins with a deep respect for Cantonese culinary tradition — the precise steam, the wok's breath of fire, the layered architecture of a great broth. These are not techniques we teach; they are disciplines we inherit.",
  },
  {
    label: "Innovation",
    title: "Fearlessly Reimagined",
    body: "Chef Tan Kim Weng's kitchen is in constant creative dialogue with the past. Time-honoured recipes are deconstructed, rebalanced, and rebuilt for the contemporary table — without ever losing the soul of what they were.",
  },
  {
    label: "Ingredient",
    title: "Locally Sourced, Globally Inspired",
    body: "We work with the finest local producers — kampung farmers, sustainable fishers, heritage-breed rearers — alongside premium imports sourced for their singular quality. The best ingredient always wins.",
  },
  {
    label: "Space",
    title: "Sleek Yet Nostalgic",
    body: "W Hotel's signature design language — bold, sculptural, dramatic — is in conversation here with the warmth and ceremony of Cantonese hospitality. The result is a space you feel before you even sit down.",
  },
];

export default function AboutUsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative min-h-[60vh] flex items-end bg-yen-ink pt-32 pb-16 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/placeholder-hero.svg"
              alt="YEN restaurant — interior"
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-40"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-b from-yen-ink/50 to-yen-ink" />
            <div className="absolute inset-0 yen-lattice-bg opacity-20" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <span className="inline-block text-yen-gold text-xs tracking-[0.3em] uppercase font-semibold mb-4">
                Our Philosophy
              </span>
              <h1 className="font-display font-black text-yen-ivory text-5xl sm:text-6xl lg:text-7xl leading-tight">
                Timeless<br />
                <span className="text-yen-gold">Traditions,</span><br />
                Fearlessly<br />Reimagined.
              </h1>
            </FadeReveal>
          </div>
        </section>

        {/* Intro narrative */}
        <section className="bg-yen-ivory py-20 lg:py-28">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-yen-ink leading-relaxed text-center">
                YEN is not a restaurant that happened to be inside a hotel. YEN is a
                destination — one that exists at the precise intersection of Cantonese
                culinary excellence and W Hotel&rsquo;s unflinching design ambition.
              </p>
            </FadeReveal>
            <FadeReveal delay={0.1}>
              <div className="yen-gold-line mt-10 mb-10 mx-auto" />
            </FadeReveal>
            <FadeReveal delay={0.15}>
              <div className="space-y-6 text-yen-ink/70 text-base leading-relaxed">
                <p>
                  When W Hotels arrived at 121 Jalan Ampang, it brought with it a design
                  philosophy that refuses to be ignored — bold geometry, dramatic lighting,
                  the sense that every room is a stage. YEN was conceived to match that
                  energy, while channelling something altogether more ancient: the
                  extraordinary, centuries-refined craft of Cantonese cooking.
                </p>
                <p>
                  The result is a dining experience that holds two seemingly opposite
                  energies in tension. On one hand, the precise discipline of dim sum —
                  each fold in a har gow wrapper placed with the care of a calligrapher.
                  On the other, the fearless creativity of a chef who has spent a career
                  studying tradition so deeply that he knows exactly where to break it.
                </p>
                <p>
                  Chef Tan Kim Weng leads this kitchen with two decades of Cantonese mastery
                  and a restless creative instinct. His dishes honour the canon — the
                  double-boiled soups, the lacquered roasts, the handcrafted dim sum — while
                  reimagining each through the lens of the finest local ingredients and
                  contemporary culinary technique.
                </p>
                <p>
                  This is &ldquo;sleek yet nostalgic&rdquo; not as a marketing line, but as
                  a lived experience: the warmth of Cantonese hospitality inside W Hotel&rsquo;s
                  most dramatic dining room. A place where the past is present, and the
                  present is fearless.
                </p>
              </div>
            </FadeReveal>
          </div>
        </section>

        {/* Four pillars */}
        <section className="bg-yen-ink py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <SectionHeading
                label="What We Stand For"
                title="The YEN Pillars"
                light
              />
            </FadeReveal>
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pillars.map((p, i) => (
                <FadeReveal key={p.label} delay={i * 0.1}>
                  <div className="p-8 border border-yen-gold/15 rounded-sm hover:border-yen-gold/30 transition-colors h-full">
                    <span className="text-yen-gold text-xs tracking-[0.25em] uppercase font-semibold block mb-3">
                      {p.label}
                    </span>
                    <h3 className="font-display font-bold text-yen-ivory text-2xl mb-4">
                      {p.title}
                    </h3>
                    <p className="text-yen-ivory/60 text-sm leading-relaxed">{p.body}</p>
                  </div>
                </FadeReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Image + CTA */}
        <section className="bg-yen-ivory py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <FadeReveal direction="right">
                <div className="relative h-96 lg:h-[500px] rounded-sm overflow-hidden">
                  <Image
                    src="/images/placeholder-landscape.svg"
                    alt="YEN private dining room"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    unoptimized
                  />
                </div>
              </FadeReveal>
              <FadeReveal direction="left" delay={0.15}>
                <div className="space-y-6">
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-yen-jade">
                    Experience YEN
                  </span>
                  <h2 className="font-display font-black text-yen-ink text-4xl sm:text-5xl leading-tight">
                    Dine, Celebrate,<br />
                    <span className="text-yen-jade">Remember.</span>
                  </h2>
                  <p className="text-yen-ink/60 text-base leading-relaxed">
                    Whether you&rsquo;re arriving for a weekday lunch escape, an Imperial Champagne
                    Brunch, or a private dinner for twenty, YEN&rsquo;s team will ensure your
                    experience is as memorable as the food. Our service is celebrated as some
                    of the most knowledgeable and genuinely warm in Kuala Lumpur.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      href="/contact-location"
                      className="px-7 py-4 bg-yen-crimson hover:bg-yen-crimson-light text-yen-ivory font-semibold tracking-[0.15em] uppercase text-sm transition-colors rounded-sm text-center"
                    >
                      Reserve a Table
                    </Link>
                    <Link
                      href="/meet-the-chef"
                      className="px-7 py-4 border border-yen-jade text-yen-jade hover:bg-yen-jade hover:text-yen-ivory font-semibold tracking-[0.15em] uppercase text-sm transition-all rounded-sm text-center"
                    >
                      Meet Chef Tan
                    </Link>
                  </div>
                </div>
              </FadeReveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
