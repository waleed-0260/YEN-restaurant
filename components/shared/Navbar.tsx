"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X, Phone, ShoppingBag } from "lucide-react";
import { useUIStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/data";
import { OrderSidebar } from "@/components/shared/OrderSidebar";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const {
    isMobileNavOpen,
    toggleMobileNav,
    setMobileNavOpen,
    toggleOrderSidebar,
    orderItems,
  } = useUIStore();
  const pathname = usePathname();

  const cartCount = orderItems.reduce((s, o) => s + o.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname, setMobileNavOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-yen-ink/95 backdrop-blur-md border-b border-yen-gold/20 shadow-lg shadow-black/20"
            : "bg-gradient-to-b from-yen-ink/80 to-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 group">
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-2xl text-yen-ivory tracking-widest group-hover:text-yen-gold transition-colors duration-300">
                  YEN
                </span>
                <span className="text-[9px] tracking-[0.3em] uppercase text-yen-gold/80 font-body">
                  W Kuala Lumpur
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-xs tracking-[0.12em] uppercase font-medium transition-colors duration-200",
                    pathname === link.href
                      ? "text-yen-gold"
                      : "text-yen-ivory/80 hover:text-yen-gold"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA + Cart + Mobile Toggle */}
            <div className="flex items-center gap-2">
              <a
                href="tel:+60327868888"
                className="hidden sm:flex items-center gap-1.5 text-yen-gold/80 hover:text-yen-gold transition-colors text-xs"
                aria-label="Call YEN restaurant"
              >
                <Phone className="size-3" />
                <span className="tracking-wide hidden md:inline">+603 2786 8888</span>
              </a>

              {/* Cart icon */}
              <button
                onClick={toggleOrderSidebar}
                className="relative p-2 text-yen-ivory/70 hover:text-yen-gold transition-colors"
                aria-label={`Order — ${cartCount} item${cartCount !== 1 ? "s" : ""}`}
              >
                <ShoppingBag className="size-5" />
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-yen-crimson text-yen-ivory text-[10px] font-bold rounded-full flex items-center justify-center tabular-nums"
                  >
                    {cartCount > 9 ? "9+" : cartCount}
                  </motion.span>
                )}
              </button>

              <Link
                href="/contact-location"
                className="hidden lg:inline-flex items-center px-5 py-2.5 bg-yen-crimson hover:bg-yen-crimson-light text-yen-ivory text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-200 rounded-sm"
              >
                Reserve
              </Link>
              <button
                onClick={toggleMobileNav}
                className="lg:hidden p-2 text-yen-ivory hover:text-yen-gold transition-colors"
                aria-label={isMobileNavOpen ? "Close menu" : "Open menu"}
              >
                {isMobileNavOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Nav Overlay */}
      <MobileNav />

      {/* Order Sidebar */}
      <OrderSidebar />
    </>
  );
}

function MobileNav() {
  const { isMobileNavOpen, setMobileNavOpen } = useUIStore();
  const pathname = usePathname();

  return (
    <motion.div
      initial={false}
      animate={isMobileNavOpen ? "open" : "closed"}
      variants={{
        open: { opacity: 1, x: 0, pointerEvents: "auto" as const },
        closed: { opacity: 0, x: "100%", pointerEvents: "none" as const },
      }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-40 bg-yen-ink lg:hidden"
    >
      <div className="flex flex-col h-full pt-28 pb-12 px-8">
        <nav className="flex flex-col gap-1 flex-1">
          {navLinks.map((link, i) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, x: 20 }}
              animate={
                isMobileNavOpen
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: 20 }
              }
              transition={{ delay: i * 0.06, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                href={link.href}
                onClick={() => setMobileNavOpen(false)}
                className={cn(
                  "block py-4 text-2xl font-display font-semibold border-b border-yen-gold/10 transition-colors",
                  pathname === link.href
                    ? "text-yen-gold"
                    : "text-yen-ivory hover:text-yen-gold"
                )}
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </nav>
        <div className="mt-8 space-y-4">
          <Link
            href="/contact-location"
            onClick={() => setMobileNavOpen(false)}
            className="block w-full text-center py-4 bg-yen-crimson text-yen-ivory font-semibold tracking-[0.12em] uppercase text-sm rounded-sm"
          >
            Reserve a Table
          </Link>
          <a
            href="tel:+60327868888"
            className="flex items-center justify-center gap-2 text-yen-gold/80 text-sm"
          >
            <Phone className="size-4" />
            +603 2786 8888
          </a>
        </div>
      </div>
    </motion.div>
  );
}
