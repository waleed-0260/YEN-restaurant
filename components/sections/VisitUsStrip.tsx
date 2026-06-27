import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Camera, MessageCircle } from "lucide-react";
import { FadeReveal } from "@/components/shared/FadeReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

const hours = [
  { days: "Mon–Thu", time: "12:00pm–2:30pm & 6:00pm–10:00pm" },
  { days: "Friday", time: "12:00pm–2:30pm & 6:00pm–10:30pm" },
  { days: "Saturday", time: "11:30am–3:00pm & 6:00pm–10:30pm" },
  { days: "Sunday", time: "11:30am–3:00pm & 6:00pm–10:00pm" },
];

export function VisitUsStrip() {
  return (
    <section className="bg-yen-ink py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeReveal>
          <SectionHeading
            label="Find Us"
            title="Visit YEN"
            subtitle="Inside W Kuala Lumpur at 121 Jalan Ampang — a landmark address in the heart of the city."
            light
          />
        </FadeReveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Info column */}
          <FadeReveal delay={0.1} className="space-y-8">
            <div className="flex gap-4">
              <MapPin className="size-5 text-yen-gold flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yen-ivory mb-1 text-sm tracking-wide">Address</h3>
                <address className="not-italic text-yen-ivory/60 text-sm leading-relaxed">
                  W Kuala Lumpur<br />
                  121 Jalan Ampang<br />
                  50450 Kuala Lumpur, Malaysia
                </address>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="size-5 text-yen-gold flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yen-ivory mb-1 text-sm tracking-wide">Phone</h3>
                <a href="tel:+60327868888" className="text-yen-ivory/60 hover:text-yen-gold text-sm transition-colors">
                  +603 2786 8888
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="size-5 text-yen-gold flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-yen-ivory mb-1 text-sm tracking-wide">Email</h3>
                <a href="mailto:reservations.yenkl@whotels.com" className="text-yen-ivory/60 hover:text-yen-gold text-sm transition-colors break-all">
                  reservations.yenkl@whotels.com
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex gap-3 pt-1">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="YEN Instagram" className="p-2 border border-yen-gold/20 text-yen-gold/60 hover:text-yen-gold hover:border-yen-gold/60 transition-colors rounded-sm">
                  <Camera className="size-4" />
                </a>
                <a href="https://wa.me/60327868888" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="p-2 border border-yen-gold/20 text-yen-gold/60 hover:text-yen-gold hover:border-yen-gold/60 transition-colors rounded-sm">
                  <MessageCircle className="size-4" />
                </a>
              </div>
            </div>
          </FadeReveal>

          {/* Hours column */}
          <FadeReveal delay={0.2}>
            <div className="flex gap-4">
              <Clock className="size-5 text-yen-gold flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-yen-ivory mb-4 text-sm tracking-wide">Opening Hours</h3>
                <ul className="space-y-4">
                  {hours.map((h) => (
                    <li key={h.days} className="flex flex-col gap-0.5">
                      <span className="text-yen-gold text-xs tracking-wide font-semibold uppercase">{h.days}</span>
                      <span className="text-yen-ivory/60 text-sm">{h.time}</span>
                    </li>
                  ))}
                </ul>
                <div className="yen-gold-line mt-6 mb-6" />
                <Link
                  href="/contact-location"
                  className="inline-block px-6 py-3 bg-yen-crimson hover:bg-yen-crimson-light text-yen-ivory text-xs font-semibold tracking-[0.15em] uppercase transition-colors rounded-sm"
                >
                  Reserve a Table
                </Link>
              </div>
            </div>
          </FadeReveal>

          {/* Map placeholder */}
          <FadeReveal delay={0.3}>
            <div className="h-72 lg:h-full min-h-64 bg-yen-ink-light border border-yen-gold/15 rounded-sm overflow-hidden relative flex items-center justify-center">
              <div className="text-center">
                <MapPin className="size-8 text-yen-gold mx-auto mb-3" />
                <p className="text-yen-ivory/60 text-sm mb-4">W Kuala Lumpur</p>
                <a
                  href="https://maps.google.com/?q=W+Kuala+Lumpur,+121+Jalan+Ampang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-4 py-2 border border-yen-gold/30 text-yen-gold text-xs font-semibold tracking-wider uppercase hover:bg-yen-gold hover:text-yen-ink transition-all rounded-sm"
                >
                  Open in Maps
                </a>
              </div>
            </div>
          </FadeReveal>
        </div>
      </div>
    </section>
  );
}
