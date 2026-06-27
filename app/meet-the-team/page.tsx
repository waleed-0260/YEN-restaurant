import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { TeamMemberCard } from "@/components/shared/TeamMemberCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { teamMembers, frontOfHouseTeam } from "@/lib/data";

export const metadata: Metadata = {
  title: "Meet the Team",
  description:
    "The people behind YEN — from the kitchen to the dining room, our team is celebrated for knowledge, warmth, and exceptional standards.",
};

export default function MeetTheTeamPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-end bg-yen-ink pt-32 pb-16 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/placeholder-hero.svg"
              alt="YEN team"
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
                The People of YEN
              </span>
              <h1 className="font-display font-black text-yen-ivory text-5xl sm:text-6xl leading-tight">
                Meet the<br /><span className="text-yen-gold">Team</span>
              </h1>
            </FadeReveal>
          </div>
        </section>

        {/* Intro */}
        <section className="bg-yen-ivory py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeReveal>
              <p className="font-display text-xl sm:text-2xl font-semibold text-yen-ink leading-relaxed">
                &ldquo;The food is extraordinary — but what you remember is the service.
                Staff who know every ingredient, every provenance, every technique.
                And who make you feel genuinely welcome.&rdquo;
              </p>
              <p className="mt-4 text-yen-ink/50 text-sm italic">— A YEN guest</p>
            </FadeReveal>
          </div>
        </section>

        {/* Kitchen Team */}
        <section className="bg-yen-ink py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <SectionHeading
                label="The Kitchen"
                title="Culinary Team"
                subtitle="The craft begins here — in the heat of the kitchen, under the discipline of Chef Tan Kim Weng's exacting standards."
                light
              />
            </FadeReveal>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {teamMembers.map((member, i) => (
                <FadeReveal key={member.id} delay={i * 0.1}>
                  <TeamMemberCard member={member} />
                </FadeReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Front of House */}
        <section className="bg-yen-ivory py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <SectionHeading
                label="Front of House"
                title="Service Team"
                subtitle="Our front-of-house team is the reason guests return. Knowledgeable, attentive, and genuinely passionate about the food they serve."
              />
            </FadeReveal>
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
              {frontOfHouseTeam.map((member, i) => (
                <FadeReveal key={member.id} delay={i * 0.08}>
                  <TeamMemberCard member={member} />
                </FadeReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Culture statement */}
        <section className="bg-yen-jade py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeReveal>
              <span className="text-yen-gold text-xs tracking-[0.25em] uppercase font-semibold block mb-4">
                Our Culture
              </span>
              <h2 className="font-display font-black text-yen-ivory text-3xl sm:text-4xl mb-6 leading-tight">
                Service as Craft
              </h2>
              <p className="text-yen-ivory/70 text-base leading-relaxed max-w-2xl mx-auto">
                At YEN, we believe great service is inseparable from great food.
                Our team trains with the same rigour as the kitchen — learning the provenance
                of every ingredient, the technique behind every dish, the story behind every
                cocktail. When you dine with us, you are in the hands of people who care
                as much as we do.
              </p>
            </FadeReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
