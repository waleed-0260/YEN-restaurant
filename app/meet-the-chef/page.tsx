import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { ChefProfileCard } from "@/components/shared/ChefProfileCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { teamMembers } from "@/lib/data";

export const metadata: Metadata = {
  title: "Meet the Chef",
  description:
    "Executive Chinese Chef Tan Kim Weng — the culinary mind behind YEN's fearlessly reimagined Cantonese cuisine.",
};

const headChef = teamMembers[0];
const supportChefs = teamMembers.slice(1);

const philosophy = [
  {
    icon: "✦",
    title: "Mastery Over Trend",
    body: "Chef Tan believes that a dish earns the right to be deconstructed only once its maker understands it completely. Every innovation at YEN is grounded in decades of technique.",
  },
  {
    icon: "✦",
    title: "The Local Ingredient as Centrepiece",
    body: "Where others import what they could source locally, Chef Tan works backward from the ingredient — building dishes around what is freshest, most exceptional, and most of this place.",
  },
  {
    icon: "✦",
    title: "Fearless but Never Reckless",
    body: "Innovation at YEN is disciplined. Every change to a classic dish must prove itself through tasting, refinement, and genuine improvement. The tradition is never broken casually.",
  },
];

export default function MeetTheChefPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-end bg-yen-ink pt-32 pb-16 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/placeholder-hero.svg"
              alt="YEN kitchen"
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-30"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-b from-yen-ink/60 to-yen-ink" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <span className="inline-block text-yen-gold text-xs tracking-[0.3em] uppercase font-semibold mb-4">
                The Kitchen
              </span>
              <h1 className="font-display font-black text-yen-ivory text-5xl sm:text-6xl leading-tight">
                Meet the<br /><span className="text-yen-gold">Chef</span>
              </h1>
            </FadeReveal>
          </div>
        </section>

        {/* Executive Chef Profile */}
        <section className="bg-yen-ivory py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <ChefProfileCard chef={headChef} featured />
            </FadeReveal>
            <FadeReveal delay={0.2}>
              <div className="mt-8 bg-yen-ink/5 border border-yen-jade/20 rounded-sm p-5 max-w-2xl">
                <p className="text-yen-ink/40 text-xs tracking-wide italic">
                  ✦ Placeholder bio — client to confirm and replace with Chef Tan Kim Weng&apos;s authorised biography.
                </p>
              </div>
            </FadeReveal>
          </div>
        </section>

        {/* Philosophy */}
        <section className="bg-yen-ink py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <SectionHeading
                label="Culinary Philosophy"
                title="How Chef Tan Cooks"
                light
              />
            </FadeReveal>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              {philosophy.map((p, i) => (
                <FadeReveal key={p.title} delay={i * 0.12}>
                  <div className="p-7 border border-yen-gold/15 rounded-sm hover:border-yen-gold/30 transition-colors h-full">
                    <span className="text-yen-gold text-xl block mb-4">{p.icon}</span>
                    <h3 className="font-display font-bold text-yen-ivory text-xl mb-3">{p.title}</h3>
                    <p className="text-yen-ivory/60 text-sm leading-relaxed">{p.body}</p>
                  </div>
                </FadeReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Supporting chefs */}
        <section className="bg-yen-ivory py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <SectionHeading
                label="The Kitchen Team"
                title="Behind the Pass"
                subtitle="Every great chef is supported by a team of equally committed craftspeople. Meet those who keep YEN's kitchen at its highest."
              />
            </FadeReveal>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {supportChefs.map((chef, i) => (
                <FadeReveal key={chef.id} delay={i * 0.1}>
                  <ChefProfileCard chef={chef} />
                </FadeReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-yen-crimson py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeReveal>
              <p className="text-yen-ivory/70 text-xs tracking-[0.25em] uppercase font-semibold mb-4">
                Experience Their Craft
              </p>
              <h2 className="font-display font-black text-yen-ivory text-4xl sm:text-5xl mb-8">
                Reserve Your Table
              </h2>
              <Link
                href="/contact-location"
                className="inline-block px-10 py-4 bg-yen-ivory text-yen-crimson font-bold tracking-[0.15em] uppercase text-sm hover:bg-yen-gold hover:text-yen-ink transition-colors duration-200 rounded-sm"
              >
                Make a Reservation
              </Link>
            </FadeReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
