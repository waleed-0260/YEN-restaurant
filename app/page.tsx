import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Hero } from "@/components/sections/Hero";
import { AboutStrip } from "@/components/sections/AboutStrip";
import { ExperiencesShowcase } from "@/components/sections/ExperiencesShowcase";
import { MixologySection } from "@/components/sections/MixologySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { VisitUsStrip } from "@/components/sections/VisitUsStrip";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutStrip />
        <ExperiencesShowcase />
        <MixologySection />
        <TestimonialsSection />
        <VisitUsStrip />
      </main>
      <Footer />
    </>
  );
}
