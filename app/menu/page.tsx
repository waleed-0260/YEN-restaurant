import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChefHat, Clock, Users } from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { MenuTabs } from "@/components/sections/MenuTabs";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "YEN's full à la carte menu — dim sum, roasted meats, seafood, and desserts. Set lunch and signature experiences also available.",
};

const setMenus = [
  {
    tag: "Most Popular",
    title: "The Dim Sum Edit",
    desc: "A curated progression of YEN's finest handcrafted dim sum — from gossamer har gow to silken cheung fun — served in the timeless tradition of sharing.",
    timing: "Mon–Fri · 12pm–2:30pm",
    guests: "Min. 2 persons",
    price: "MYR 138",
    note: "nett per person",
    color: "from-yen-jade/30 to-yen-ink",
  },
  {
    tag: "Chef's Recommendation",
    title: "YEN's 8 Treasures Lunch Set",
    desc: "Eight celebrated Cantonese courses, each chosen for its heritage significance and the brilliance of Chef Tan Kim Weng's contemporary interpretation.",
    timing: "Mon–Fri · 12pm–2:30pm",
    guests: "Min. 2 persons",
    price: "MYR 158",
    note: "nett per person",
    color: "from-yen-crimson/25 to-yen-ink",
  },
  {
    tag: "Signature Add-On",
    title: "YEN Golden Duck",
    desc: "YEN's centrepiece roast — lychee wood-fired Peking-style duck, served in two magnificent courses: crispy skin with house hoisin, then wok-fried duck mince.",
    timing: "Pre-order recommended",
    guests: "Whole duck",
    price: "MYR 258",
    note: "nett per duck",
    color: "from-yen-gold/20 to-yen-ink",
  },
];

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* ── Hero ──────────────────────────────────────── */}
        <section className="relative min-h-[65vh] flex items-end bg-yen-ink overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/placeholder-hero.svg"
              alt="YEN kitchen — Cantonese fine dining"
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-35"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-b from-yen-ink/30 via-transparent to-yen-ink" />
            <div className="absolute inset-0 yen-lattice-bg opacity-25" />
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-16">
            <FadeReveal>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                <div>
                  <span className="inline-flex items-center gap-2 text-yen-gold text-xs tracking-[0.3em] uppercase font-semibold mb-4">
                    <ChefHat className="size-3.5" />
                    Chef Tan Kim Weng
                  </span>
                  <h1 className="font-display font-black text-yen-ivory leading-tight"
                      style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}>
                    The <span className="text-yen-gold">Menu</span>
                  </h1>
                  <p className="text-yen-ivory/60 text-base sm:text-lg max-w-md mt-4 leading-relaxed">
                    Modern Cantonese à la carte — all dishes designed to share,
                    in the finest tradition of the Cantonese table.
                  </p>
                </div>
                <div className="flex gap-6 sm:gap-10 pb-1">
                  {[
                    { n: "8", label: "Categories" },
                    { n: "35+", label: "Dishes" },
                    { n: "3", label: "Set Menus" },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <div className="font-display font-black text-yen-gold text-3xl">{s.n}</div>
                      <div className="text-yen-ivory/40 text-xs tracking-widest uppercase mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeReveal>
          </div>
        </section>

        {/* ── Set Menu Cards ──────────────────────────────── */}
        <section className="bg-yen-ivory py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <div className="flex items-center gap-4 mb-10">
                <div>
                  <span className="text-yen-jade text-xs tracking-[0.2em] uppercase font-semibold">
                    Weekday Lunch
                  </span>
                  <h2 className="font-display font-black text-yen-ink text-3xl sm:text-4xl mt-1">
                    Set Menus &amp; Signatures
                  </h2>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-yen-gold/40 to-transparent" />
              </div>
            </FadeReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {setMenus.map((set, i) => (
                <FadeReveal key={set.title} delay={i * 0.1}>
                  <div className="relative overflow-hidden rounded-sm border border-yen-gold/20 bg-yen-ink flex flex-col h-full group hover:border-yen-gold/40 transition-colors">
                    {/* Gradient accent */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${set.color} opacity-60 pointer-events-none`} />
                    <div className="absolute inset-0 yen-lattice-bg opacity-20 pointer-events-none" />

                    <div className="relative z-10 p-7 flex flex-col h-full">
                      {/* Tag */}
                      <span className="self-start text-[10px] font-bold tracking-[0.2em] uppercase bg-yen-gold/15 text-yen-gold border border-yen-gold/25 px-2.5 py-1 rounded-sm mb-5">
                        {set.tag}
                      </span>

                      <h3 className="font-display font-black text-yen-ivory text-xl leading-snug mb-3">
                        {set.title}
                      </h3>
                      <p className="text-yen-ivory/55 text-sm leading-relaxed flex-1 mb-6">
                        {set.desc}
                      </p>

                      {/* Meta */}
                      <div className="space-y-2 mb-6">
                        <div className="flex items-center gap-2 text-yen-ivory/50 text-xs">
                          <Clock className="size-3.5 text-yen-gold flex-shrink-0" />
                          {set.timing}
                        </div>
                        <div className="flex items-center gap-2 text-yen-ivory/50 text-xs">
                          <Users className="size-3.5 text-yen-gold flex-shrink-0" />
                          {set.guests}
                        </div>
                      </div>

                      <div className="yen-gold-line mb-5" />

                      <div className="flex items-end justify-between">
                        <div>
                          <span className="font-display font-black text-yen-gold text-3xl">{set.price}</span>
                          <span className="text-yen-ivory/40 text-xs ml-2">{set.note}</span>
                        </div>
                        <Link
                          href="/contact-location"
                          className="px-4 py-2.5 bg-yen-crimson hover:bg-yen-crimson-light text-yen-ivory text-xs font-semibold tracking-wider uppercase rounded-sm transition-colors"
                        >
                          Reserve
                        </Link>
                      </div>
                    </div>
                  </div>
                </FadeReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── À La Carte ─────────────────────────────────── */}
        <section className="bg-yen-ink py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <div className="flex items-center gap-4 mb-10">
                <div>
                  <span className="text-yen-gold text-xs tracking-[0.2em] uppercase font-semibold">
                    Full Menu
                  </span>
                  <h2 className="font-display font-black text-yen-ivory text-3xl sm:text-4xl mt-1">
                    À La Carte
                  </h2>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-yen-gold/30 to-transparent" />
              </div>
              <p className="text-yen-ivory/50 text-sm mb-2 max-w-lg leading-relaxed">
                Browse by category, build your table. Tap <strong className="text-yen-gold font-semibold">Add</strong> on any dish
                to add it to your order — then tap the cart in the header to review and confirm.
              </p>
            </FadeReveal>

            <div className="mt-8">
              <MenuTabs />
            </div>

            <FadeReveal delay={0.2}>
              <div className="mt-14 p-6 border border-yen-gold/15 rounded-sm max-w-2xl">
                <p className="text-yen-ivory/40 text-sm leading-relaxed">
                  <span className="text-yen-gold font-semibold">Please note:</span>{" "}
                  Menu items and prices are subject to seasonal availability. All prices are nett in MYR unless stated.
                  Please inform your captain of any dietary requirements or allergies.
                  Market-priced items are confirmed on the day.
                </p>
              </div>
            </FadeReveal>
          </div>
        </section>

        {/* ── CTA ────────────────────────────────────────── */}
        <section className="bg-yen-jade py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeReveal>
              <p className="text-yen-gold text-xs tracking-[0.25em] uppercase font-semibold mb-3">
                Ready to Dine?
              </p>
              <h2 className="font-display font-black text-yen-ivory text-4xl sm:text-5xl mb-8">
                Reserve Your Table
              </h2>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact-location"
                  className="px-10 py-4 bg-yen-crimson hover:bg-yen-crimson-light text-yen-ivory font-semibold tracking-[0.15em] uppercase text-sm transition-colors rounded-sm"
                >
                  Reserve a Table
                </Link>
                <Link
                  href="/experiences"
                  className="px-10 py-4 border border-yen-ivory/30 hover:border-yen-gold text-yen-ivory hover:text-yen-gold font-semibold tracking-[0.15em] uppercase text-sm transition-all rounded-sm"
                >
                  View Experiences
                </Link>
              </div>
            </FadeReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
