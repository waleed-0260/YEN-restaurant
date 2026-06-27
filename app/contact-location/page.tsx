import type { Metadata } from "next";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { ReservationForm } from "@/components/shared/ReservationForm";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { MapPin, Phone, Mail, Clock, Camera, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Reservations",
  description:
    "Reserve a table at YEN, W Kuala Lumpur. Contact us for reservations, private dining inquiries, and all things YEN.",
};

const hours = [
  { days: "Monday–Thursday", time: "12:00pm–2:30pm & 6:00pm–10:00pm" },
  { days: "Friday", time: "12:00pm–2:30pm & 6:00pm–10:30pm" },
  { days: "Saturday", time: "11:30am–3:00pm & 6:00pm–10:30pm" },
  { days: "Sunday", time: "11:30am–3:00pm & 6:00pm–10:00pm" },
];

export default function ContactLocationPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero strip */}
        <section className="bg-yen-ink pt-32 pb-16 border-b border-yen-gold/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <span className="inline-block text-yen-gold text-xs tracking-[0.3em] uppercase font-semibold mb-4">
                We Look Forward to Welcoming You
              </span>
              <h1 className="font-display font-black text-yen-ivory text-5xl sm:text-6xl lg:text-7xl leading-tight">
                Reserve<br />
                <span className="text-yen-gold">a Table</span>
              </h1>
            </FadeReveal>
          </div>
        </section>

        {/* Main content */}
        <section className="bg-yen-ink py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
              {/* Form */}
              <FadeReveal direction="right" className="lg:col-span-3">
                <div className="bg-white/3 border border-yen-gold/15 rounded-sm p-7 sm:p-10">
                  <h2 className="font-display font-bold text-yen-ivory text-2xl mb-2">
                    Reservation Request
                  </h2>
                  <p className="text-yen-ivory/50 text-sm mb-8">
                    Complete the form below and our team will confirm within 24 hours.
                    For immediate assistance, please call{" "}
                    <a href="tel:+60327868888" className="text-yen-gold hover:underline">
                      +603 2786 8888
                    </a>.
                  </p>
                  <ReservationForm />
                </div>
              </FadeReveal>

              {/* Info */}
              <FadeReveal direction="left" delay={0.15} className="lg:col-span-2">
                <div className="space-y-10">
                  <div>
                    <h2 className="font-display font-bold text-yen-ivory text-2xl mb-6">
                      Visit Us
                    </h2>
                    <div className="space-y-6">
                      <div className="flex gap-4">
                        <MapPin className="size-5 text-yen-gold flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="text-xs tracking-[0.15em] uppercase text-yen-gold font-semibold block mb-1">Address</span>
                          <address className="not-italic text-yen-ivory/60 text-sm leading-relaxed">
                            W Kuala Lumpur<br />
                            121 Jalan Ampang<br />
                            50450 Kuala Lumpur<br />
                            Malaysia
                          </address>
                          <a
                            href="https://maps.google.com/?q=W+Kuala+Lumpur+121+Jalan+Ampang"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block mt-2 text-xs text-yen-gold hover:underline"
                          >
                            Open in Google Maps →
                          </a>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <Phone className="size-5 text-yen-gold flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="text-xs tracking-[0.15em] uppercase text-yen-gold font-semibold block mb-1">Phone</span>
                          <a href="tel:+60327868888" className="text-yen-ivory/60 hover:text-yen-gold text-sm transition-colors">
                            +603 2786 8888
                          </a>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <Mail className="size-5 text-yen-gold flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="text-xs tracking-[0.15em] uppercase text-yen-gold font-semibold block mb-1">Email</span>
                          <a href="mailto:reservations.yenkl@whotels.com" className="text-yen-ivory/60 hover:text-yen-gold text-sm transition-colors break-all">
                            reservations.yenkl@whotels.com
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex gap-4">
                      <Clock className="size-5 text-yen-gold flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <span className="text-xs tracking-[0.15em] uppercase text-yen-gold font-semibold block mb-4">Opening Hours</span>
                        <ul className="space-y-3">
                          {hours.map((h) => (
                            <li key={h.days}>
                              <span className="text-yen-ivory/40 text-xs block">{h.days}</span>
                              <span className="text-yen-ivory/70 text-sm">{h.time}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <span className="text-xs tracking-[0.15em] uppercase text-yen-gold font-semibold block mb-4">Connect</span>
                    <div className="flex gap-3">
                      <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="YEN Instagram"
                        className="flex items-center gap-2 px-4 py-2 border border-yen-gold/25 text-yen-ivory/60 hover:text-yen-gold hover:border-yen-gold/50 text-xs font-semibold tracking-wider uppercase transition-colors rounded-sm"
                      >
                        <Camera className="size-4" />
                        Instagram
                      </a>
                      <a
                        href="https://wa.me/60327868888"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp YEN"
                        className="flex items-center gap-2 px-4 py-2 border border-yen-gold/25 text-yen-ivory/60 hover:text-yen-gold hover:border-yen-gold/50 text-xs font-semibold tracking-wider uppercase transition-colors rounded-sm"
                      >
                        <MessageCircle className="size-4" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </FadeReveal>
            </div>
          </div>
        </section>

        {/* Map placeholder */}
        <section className="bg-yen-ink pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeReveal>
              <div className="h-72 bg-yen-ink-light border border-yen-gold/15 rounded-sm overflow-hidden flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="size-10 text-yen-gold mx-auto mb-4" />
                  <p className="text-yen-ivory font-display font-semibold text-xl mb-1">W Kuala Lumpur</p>
                  <p className="text-yen-ivory/50 text-sm mb-5">121 Jalan Ampang, 50450 KL</p>
                  <a
                    href="https://maps.google.com/?q=W+Kuala+Lumpur+121+Jalan+Ampang"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-2.5 bg-yen-gold text-yen-ink font-bold text-xs tracking-widest uppercase hover:bg-yen-gold-light transition-colors rounded-sm"
                  >
                    Open Google Maps
                  </a>
                </div>
              </div>
            </FadeReveal>
          </div>
        </section>

        {/* Private dining callout */}
        <section className="bg-yen-jade py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeReveal>
              <span className="text-yen-gold text-xs tracking-[0.25em] uppercase font-semibold block mb-3">
                Private & Corporate
              </span>
              <h2 className="font-display font-black text-yen-ivory text-3xl sm:text-4xl mb-5">
                Planning a Private Event?
              </h2>
              <p className="text-yen-ivory/70 text-base max-w-xl mx-auto mb-8">
                YEN&rsquo;s private dining team specialises in bespoke dinners, corporate events,
                and celebrations. Contact us directly for a personalised proposal.
              </p>
              <a
                href="mailto:reservations.yenkl@whotels.com"
                className="inline-block px-8 py-4 bg-yen-ivory text-yen-jade font-bold tracking-[0.15em] uppercase text-sm hover:bg-yen-gold hover:text-yen-ink transition-colors rounded-sm"
              >
                Private Dining Enquiry
              </a>
            </FadeReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
