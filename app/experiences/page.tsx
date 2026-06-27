import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { experiences } from "@/lib/data";
import { Clock, Users, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "YEN's signature dining experiences — Weekday Indulgence, Imperial Champagne Brunch, and Yum Cha at YEN.",
};

export default function ExperiencesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative min-h-[55vh] flex items-end bg-yen-ink pt-32 pb-16 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/placeholder-hero.svg"
              alt="YEN signature dining experiences"
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-40"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-b from-yen-ink/40 to-yen-ink" />
            <div className="absolute inset-0 yen-lattice-bg opacity-20" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <span className="inline-block text-yen-gold text-xs tracking-[0.3em] uppercase font-semibold mb-4">
                Curated for Every Occasion
              </span>
              <h1 className="font-display font-black text-yen-ivory text-5xl sm:text-6xl lg:text-7xl leading-tight">
                Signature<br /><span className="text-yen-gold">Experiences</span>
              </h1>
              <p className="mt-6 text-yen-ivory/70 text-base sm:text-lg max-w-xl">
                Three distinct rituals, each crafted to bring you closer to the
                heart of Cantonese dining culture — elevated for the W Hotel setting.
              </p>
            </FadeReveal>
          </div>
        </section>

        {/* Experiences */}
        <section className="bg-yen-ink py-8">
          {experiences.map((exp, i) => (
            <div
              key={exp.id}
              id={exp.id}
              className={`py-20 lg:py-28 ${i % 2 === 0 ? "bg-yen-ink" : "bg-yen-ink-light"}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i % 2 !== 0 ? "lg:grid-flow-dense" : ""}`}>
                  <FadeReveal direction={i % 2 === 0 ? "right" : "left"} className={i % 2 !== 0 ? "lg:col-start-2" : ""}>
                    <div className="relative h-[360px] sm:h-[440px] rounded-sm overflow-hidden border border-yen-gold/20">
                      <Image
                        src={exp.image}
                        alt={exp.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-yen-ink/60 to-transparent" />
                      <div className="absolute top-5 left-5">
                        <span className="bg-yen-gold/90 text-yen-ink text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-sm">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  </FadeReveal>

                  <FadeReveal direction={i % 2 === 0 ? "left" : "right"} delay={0.15} className={i % 2 !== 0 ? "lg:col-start-1 lg:row-start-1" : ""}>
                    <div className="space-y-6">
                      <div>
                        <p className="text-yen-gold text-xs tracking-[0.25em] uppercase font-semibold mb-3">
                          {exp.subtitle}
                        </p>
                        <h2 className="font-display font-black text-yen-ivory text-4xl sm:text-5xl leading-tight">
                          {exp.title}
                        </h2>
                      </div>
                      <div className="yen-gold-line w-12" />
                      <p className="text-yen-ivory/65 text-base leading-relaxed">
                        {exp.description}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-6 py-4">
                        <div className="flex items-start gap-3">
                          <Clock className="size-4 text-yen-gold flex-shrink-0 mt-0.5" />
                          <div>
                            <span className="text-yen-ivory/40 text-xs block mb-0.5">When</span>
                            <span className="text-yen-ivory text-sm">{exp.timing}</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Users className="size-4 text-yen-gold flex-shrink-0 mt-0.5" />
                          <div>
                            <span className="text-yen-ivory/40 text-xs block mb-0.5">Pricing</span>
                            <span className="text-yen-ivory font-semibold text-sm">{exp.price}</span>
                          </div>
                        </div>
                      </div>
                      {exp.highlights && (
                        <ul className="space-y-2.5">
                          {exp.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-3">
                              <CheckCircle className="size-4 text-yen-gold flex-shrink-0 mt-0.5" />
                              <span className="text-yen-ivory/70 text-sm">{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {exp.priceNote && (
                        <p className="text-yen-ivory/30 text-xs">{exp.priceNote}</p>
                      )}
                      <Link
                        href="/contact-location"
                        className="inline-block px-8 py-4 bg-yen-crimson hover:bg-yen-crimson-light text-yen-ivory font-semibold tracking-[0.15em] uppercase text-sm transition-colors rounded-sm"
                      >
                        Reserve This Experience
                      </Link>
                    </div>
                  </FadeReveal>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Private / Bespoke */}
        <section className="bg-yen-ivory py-20 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeReveal>
              <SectionHeading
                label="Beyond the Menu"
                title="Bespoke & Private Experiences"
                subtitle="Planning a celebration, corporate event, or private gathering? YEN's private dining team will curate a fully bespoke experience — from custom menus to champagne programming and full event management."
              />
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact-location"
                  className="px-8 py-4 bg-yen-crimson hover:bg-yen-crimson-light text-yen-ivory font-semibold tracking-[0.15em] uppercase text-sm transition-colors rounded-sm"
                >
                  Enquire About Private Dining
                </Link>
                <a
                  href="mailto:reservations.yenkl@whotels.com"
                  className="px-8 py-4 border border-yen-jade text-yen-jade hover:bg-yen-jade hover:text-yen-ivory font-semibold tracking-[0.15em] uppercase text-sm transition-all rounded-sm"
                >
                  Email Us Directly
                </a>
              </div>
            </FadeReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
