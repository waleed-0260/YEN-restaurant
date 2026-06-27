"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ShoppingBag, Star } from "lucide-react";
import { DishCard } from "@/components/shared/DishCard";
import { menuCategories } from "@/lib/data";
import { useUIStore } from "@/lib/store";

const categoryDescriptions: Record<string, string> = {
  "dim-sum": "Handcrafted daily by our dim sum team — each piece a study in precision and flavour.",
  "soups": "Slow-cooked broths and double-boiled stocks, built over hours to extract every layer of depth.",
  "roasted-bbq": "The art of the Cantonese roast master — lacquered, fired, and served at their absolute peak.",
  "seafood": "Live and day-fresh, sourced from sustainable suppliers. Cooked simply, to let the ingredient speak.",
  "poultry-meat": "Heritage breeds and premium cuts, treated with the restraint that great produce deserves.",
  "vegetables-tofu": "Seasonal, local, and full of character — the vegetable dishes here earn equal billing.",
  "rice-noodles": "The wok is everything. High heat, split-second timing, unmistakable flavour.",
  "desserts": "Classic Cantonese sweets and contemporary interpretations — a considered close to the meal.",
};

export function MenuTabs() {
  const [activeTab, setActiveTab] = useState(menuCategories[0].id);
  const tabsRef = useRef<HTMLDivElement>(null);
  const { orderItems, setOrderSidebarOpen } = useUIStore();
  const totalItems = orderItems.reduce((s, o) => s + o.quantity, 0);

  const activeCategory = menuCategories.find((c) => c.id === activeTab)!;
  const signatureItems = activeCategory.items.filter((i) => i.isSignature);
  const regularItems = activeCategory.items.filter((i) => !i.isSignature);

  const scrollTabs = (dir: "left" | "right") => {
    tabsRef.current?.scrollBy({ left: dir === "left" ? -180 : 180, behavior: "smooth" });
  };

  // Scroll active tab into view
  useEffect(() => {
    const container = tabsRef.current;
    const active = container?.querySelector<HTMLElement>("[data-active=true]");
    if (active && container) {
      const left = active.offsetLeft - container.offsetWidth / 2 + active.offsetWidth / 2;
      container.scrollTo({ left, behavior: "smooth" });
    }
  }, [activeTab]);

  return (
    <div className="space-y-8">
      {/* ── Tab bar ─────────────────────────────────────────── */}
      <div className="sticky top-20 z-30 bg-yen-ink/95 backdrop-blur-md py-4 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 border-b border-yen-gold/15">
        <div className="flex items-center gap-2">
          {/* Scroll left */}
          <button
            onClick={() => scrollTabs("left")}
            className="hidden sm:flex flex-shrink-0 w-8 h-8 items-center justify-center text-yen-ivory/40 hover:text-yen-gold transition-colors"
            aria-label="Scroll tabs left"
          >
            <ChevronLeft className="size-4" />
          </button>

          {/* Tabs */}
          <div
            ref={tabsRef}
            className="flex gap-2 overflow-x-auto scrollbar-hide flex-1"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {menuCategories.map((cat) => {
              const isActive = activeTab === cat.id;
              const catOrderCount = orderItems
                .filter((o) => cat.items.some((i) => i.id === o.item.id))
                .reduce((s, o) => s + o.quantity, 0);

              return (
                <button
                  key={cat.id}
                  data-active={isActive}
                  onClick={() => setActiveTab(cat.id)}
                  className={`
                    relative flex-shrink-0 flex items-center gap-2 px-4 py-2.5 text-xs font-semibold
                    tracking-[0.1em] uppercase rounded-sm transition-all duration-200 whitespace-nowrap
                    ${isActive
                      ? "bg-yen-gold text-yen-ink shadow-md shadow-yen-gold/20"
                      : "text-yen-ivory/60 hover:text-yen-gold border border-yen-gold/20 hover:border-yen-gold/40"
                    }
                  `}
                >
                  {/* Category label — trim to short form */}
                  {cat.label.split(" ")[0]}
                  {catOrderCount > 0 && (
                    <span className={`w-4 h-4 rounded-full text-[10px] font-black flex items-center justify-center tabular-nums ${isActive ? "bg-yen-ink text-yen-gold" : "bg-yen-crimson text-yen-ivory"}`}>
                      {catOrderCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Scroll right */}
          <button
            onClick={() => scrollTabs("right")}
            className="hidden sm:flex flex-shrink-0 w-8 h-8 items-center justify-center text-yen-ivory/40 hover:text-yen-gold transition-colors"
            aria-label="Scroll tabs right"
          >
            <ChevronRight className="size-4" />
          </button>

          {/* Order pill */}
          {totalItems > 0 && (
            <button
              onClick={() => setOrderSidebarOpen(true)}
              className="flex-shrink-0 flex items-center gap-2 px-3 py-2 bg-yen-crimson hover:bg-yen-crimson-light text-yen-ivory text-xs font-semibold rounded-sm transition-colors"
            >
              <ShoppingBag className="size-3.5" />
              {totalItems}
            </button>
          )}
        </div>
      </div>

      {/* ── Category content ─────────────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Category header */}
          <div className="mb-8">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h2 className="font-display font-black text-yen-ivory text-3xl sm:text-4xl leading-tight mb-2">
                  {activeCategory.label}
                </h2>
                <p className="text-yen-ivory/50 text-sm max-w-lg leading-relaxed">
                  {categoryDescriptions[activeCategory.id] ?? ""}
                </p>
              </div>
              <div className="flex items-center gap-3 text-yen-ivory/30 text-sm">
                <span>{activeCategory.items.length} dishes</span>
                {signatureItems.length > 0 && (
                  <span className="flex items-center gap-1 text-yen-crimson/70">
                    <Star className="size-3 fill-yen-crimson/50" />
                    {signatureItems.length} signature
                  </span>
                )}
              </div>
            </div>
            <div className="yen-gold-line mt-5" />
          </div>

          {/* Signature dishes — feature row */}
          {signatureItems.length > 0 && (
            <div className="mb-8">
              <p className="text-yen-gold text-xs tracking-[0.2em] uppercase font-semibold mb-4 flex items-center gap-2">
                <Star className="size-3 fill-yen-gold" />
                Chef&rsquo;s Signatures
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {signatureItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.35 }}
                  >
                    <DishCard item={item} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Regular dishes grid */}
          {regularItems.length > 0 && (
            <div>
              {signatureItems.length > 0 && (
                <p className="text-yen-ivory/40 text-xs tracking-[0.2em] uppercase font-semibold mb-4">
                  Also Available
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {regularItems.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: (signatureItems.length * 0.08) + i * 0.07,
                      duration: 0.35,
                    }}
                  >
                    <DishCard item={item} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
