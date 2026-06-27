import Link from "next/link";
import { Camera, MessageCircle, Star } from "lucide-react";
import { navLinks } from "@/lib/data";

const hours = [
  { days: "Mon–Thu", time: "12:00pm–2:30pm & 6:00pm–10:00pm" },
  { days: "Friday", time: "12:00pm–2:30pm & 6:00pm–10:30pm" },
  { days: "Saturday", time: "11:30am–3:00pm & 6:00pm–10:30pm" },
  { days: "Sunday", time: "11:30am–3:00pm & 6:00pm–10:00pm" },
];

export function Footer() {
  return (
    <footer className="bg-yen-ink border-t border-yen-gold/20">
      <div className="yen-lattice-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link href="/" className="inline-block mb-6">
                <div className="flex flex-col leading-none">
                  <span className="font-display font-bold text-3xl text-yen-ivory tracking-widest">
                    YEN
                  </span>
                  <span className="text-[9px] tracking-[0.3em] uppercase text-yen-gold/80 font-body mt-0.5">
                    W Kuala Lumpur
                  </span>
                </div>
              </Link>
              <p className="text-yen-ivory/50 text-sm leading-relaxed mb-6">
                Timeless traditions,<br />fearlessly reimagined.
              </p>
              <div className="flex items-center gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YEN on Instagram"
                  className="p-2 text-yen-ivory/50 hover:text-yen-gold transition-colors"
                >
                  <Camera className="size-5" />
                </a>
                <a
                  href="https://wa.me/60327868888"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp YEN"
                  className="p-2 text-yen-ivory/50 hover:text-yen-gold transition-colors"
                >
                  <MessageCircle className="size-5" />
                </a>
                <a
                  href="https://tripadvisor.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YEN on TripAdvisor"
                  className="p-2 text-yen-ivory/50 hover:text-yen-gold transition-colors"
                >
                  <Star className="size-5" />
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-yen-gold mb-6">
                Navigate
              </h3>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-yen-ivory/60 hover:text-yen-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/meet-the-team"
                    className="text-sm text-yen-ivory/60 hover:text-yen-gold transition-colors"
                  >
                    Meet the Team
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faqs"
                    className="text-sm text-yen-ivory/60 hover:text-yen-gold transition-colors"
                  >
                    FAQs
                  </Link>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-yen-gold mb-6">
                Opening Hours
              </h3>
              <ul className="space-y-3">
                {hours.map((h) => (
                  <li key={h.days} className="text-sm">
                    <span className="text-yen-ivory/40 block">{h.days}</span>
                    <span className="text-yen-ivory/80">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-yen-gold mb-6">
                Find Us
              </h3>
              <address className="not-italic text-sm text-yen-ivory/70 leading-relaxed space-y-4">
                <p>
                  W Kuala Lumpur<br />
                  121 Jalan Ampang<br />
                  50450 Kuala Lumpur<br />
                  Malaysia
                </p>
                <p>
                  <a
                    href="tel:+60327868888"
                    className="hover:text-yen-gold transition-colors"
                  >
                    +603 2786 8888
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:reservations.yenkl@whotels.com"
                    className="hover:text-yen-gold transition-colors break-all"
                  >
                    reservations.yenkl@whotels.com
                  </a>
                </p>
              </address>
              <Link
                href="/contact-location"
                className="inline-block mt-6 px-5 py-2.5 border border-yen-gold/40 text-yen-gold text-xs font-semibold tracking-[0.12em] uppercase hover:bg-yen-gold hover:text-yen-ink transition-all duration-200 rounded-sm"
              >
                Reserve a Table
              </Link>
            </div>
          </div>

          <div className="yen-gold-line mt-12 mb-8" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-yen-ivory/30">
            <p>© {new Date().getFullYear()} YEN, W Kuala Lumpur. All rights reserved.</p>
            <p className="text-center">
              Part of the{" "}
              <a
                href="https://www.marriott.com/en-us/hotels/kulwh-w-kuala-lumpur/dining/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yen-gold transition-colors"
              >
                W Hotels
              </a>{" "}
              portfolio — Marriott Bonvoy
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
