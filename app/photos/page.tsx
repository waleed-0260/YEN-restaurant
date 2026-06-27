import type { Metadata } from "next";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { GalleryClient } from "@/components/sections/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photography from YEN — interiors, signature dishes, cocktails, and the Cantonese dining experience at W Kuala Lumpur.",
};

export default function PhotosPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative min-h-[45vh] flex items-end bg-yen-ink pt-32 pb-16 overflow-hidden">
          <div className="absolute inset-0 yen-lattice-bg opacity-30" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <span className="inline-block text-yen-gold text-xs tracking-[0.3em] uppercase font-semibold mb-4">
                Visual Portfolio
              </span>
              <h1 className="font-display font-black text-yen-ivory text-5xl sm:text-6xl leading-tight">
                Gallery &amp;<br /><span className="text-yen-gold">Photography</span>
              </h1>
            </FadeReveal>
          </div>
        </section>

        {/* Filter + Grid */}
        <section className="bg-yen-ink py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GalleryClient />
          </div>
        </section>

        {/* Placeholder notice */}
        <section className="bg-yen-ink pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="border border-yen-gold/20 rounded-sm p-5 text-center">
              <p className="text-yen-ivory/40 text-xs">
                ✦ Placeholder images shown. Professional photography to be supplied. Upload to{" "}
                <code className="text-yen-gold">/public/images/</code> and update{" "}
                <code className="text-yen-gold">lib/data.ts</code> gallery entries.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
