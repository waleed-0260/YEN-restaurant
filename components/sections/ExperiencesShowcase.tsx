import Link from "next/link";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ExperienceCard } from "@/components/shared/ExperienceCard";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { experiences } from "@/lib/data";

export function ExperiencesShowcase() {
  return (
    <section className="bg-yen-ink py-20 lg:py-28 yen-lattice-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeReveal>
          <SectionHeading
            label="Signature Experiences"
            title="Curated for Every Occasion"
            subtitle="From leisurely weekday lunches to opulent champagne brunches and the timeless ritual of Yum Cha — every YEN experience is crafted to be remembered."
            light
          />
        </FadeReveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} experience={exp} index={i} />
          ))}
        </div>

        <FadeReveal delay={0.3}>
          <div className="mt-10 text-center">
            <Link
              href="/experiences"
              className="inline-flex items-center gap-2 text-yen-gold text-sm font-semibold tracking-[0.12em] uppercase hover:text-yen-gold-light transition-colors group"
            >
              View All Experiences
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </FadeReveal>
      </div>
    </section>
  );
}
