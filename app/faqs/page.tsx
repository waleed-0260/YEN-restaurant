import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { faqs } from "@/lib/data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about YEN — reservations, dress code, private dining, dietary requirements, and more.",
};

export default function FAQsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative min-h-[45vh] flex items-end bg-yen-ink pt-32 pb-16 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 yen-lattice-bg opacity-30" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <span className="inline-block text-yen-gold text-xs tracking-[0.3em] uppercase font-semibold mb-4">
                Everything You Need to Know
              </span>
              <h1 className="font-display font-black text-yen-ivory text-5xl sm:text-6xl leading-tight">
                Frequently<br /><span className="text-yen-gold">Asked Questions</span>
              </h1>
            </FadeReveal>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-yen-ink py-20 lg:py-28">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((faq, i) => (
                  <AccordionItem
                    key={faq.id}
                    value={faq.id}
                    className="border border-yen-gold/15 rounded-sm px-6 hover:border-yen-gold/30 transition-colors data-[state=open]:border-yen-gold/40 data-[state=open]:bg-white/3"
                  >
                    <AccordionTrigger className="text-yen-ivory text-left font-display font-semibold text-base py-5 hover:text-yen-gold hover:no-underline transition-colors">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-yen-ivory/65 text-sm leading-relaxed pb-5">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </FadeReveal>
          </div>
        </section>

        {/* Still have questions */}
        <section className="bg-yen-ivory py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <SectionHeading
                label="Still Have Questions?"
                title="We're Here to Help"
                subtitle="Our team is happy to assist with any queries about reservations, private dining, dietary requirements, or anything else."
              />
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: "Call Us", detail: "+603 2786 8888", href: "tel:+60327868888", cta: "Call Now" },
                  { label: "Email Us", detail: "reservations.yenkl@whotels.com", href: "mailto:reservations.yenkl@whotels.com", cta: "Send Email" },
                  { label: "WhatsApp", detail: "Quick responses via WhatsApp", href: "https://wa.me/60327868888", cta: "Message Us" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-6 bg-yen-ink text-yen-ivory rounded-sm border border-yen-gold/15 text-center"
                  >
                    <p className="text-yen-gold text-xs tracking-[0.2em] uppercase font-semibold mb-2">
                      {item.label}
                    </p>
                    <p className="text-yen-ivory/60 text-sm mb-4 break-all">{item.detail}</p>
                    <a
                      href={item.href}
                      className="inline-block px-5 py-2 border border-yen-gold/40 text-yen-gold text-xs font-semibold tracking-wider uppercase hover:bg-yen-gold hover:text-yen-ink transition-all rounded-sm"
                    >
                      {item.cta}
                    </a>
                  </div>
                ))}
              </div>
            </FadeReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
