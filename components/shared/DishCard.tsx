"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { useUIStore } from "@/lib/store";
import type { MenuItem } from "@/types";

interface DishCardProps {
  item: MenuItem;
  className?: string;
}

export function DishCard({ item, className }: DishCardProps) {
  const { addItem, removeItem, orderItems, setOrderSidebarOpen } = useUIStore();
  const orderItem = orderItems.find((o) => o.item.id === item.id);
  const qty = orderItem?.quantity ?? 0;

  const handleAdd = () => {
    addItem(item);
    setOrderSidebarOpen(true);
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group bg-yen-ink-light border border-yen-gold/15 rounded-sm overflow-hidden flex flex-col",
        "hover:border-yen-gold/40 hover:shadow-lg hover:shadow-yen-gold/5 transition-all duration-300",
        qty > 0 && "border-yen-gold/35 ring-1 ring-yen-gold/20",
        className
      )}
    >
      {/* Image placeholder */}
      <div className="relative h-44 overflow-hidden flex-shrink-0 bg-gradient-to-br from-yen-ink via-yen-jade/15 to-yen-ink">
        {/* Lattice pattern */}
        <div className="absolute inset-0 yen-lattice-bg opacity-40" />

        {/* Subtle inner glow */}
        <div className="absolute inset-0 bg-radial-[ellipse_60%_50%_at_50%_50%] from-yen-gold/8 to-transparent" />

        {/* Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <UtensilsCrossed className="size-10 text-yen-gold/20 group-hover:text-yen-gold/35 transition-colors duration-300" />
        </div>

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          {item.isSignature && (
            <span className="bg-yen-crimson/90 text-yen-ivory text-[10px] font-bold tracking-[0.15em] uppercase px-2.5 py-1 rounded-sm">
              Signature
            </span>
          )}
          {item.isVegetarian && (
            <span className="bg-yen-jade/80 text-yen-ivory text-[10px] font-bold tracking-[0.15em] uppercase px-2.5 py-1 rounded-sm">
              Veg
            </span>
          )}
        </div>

        {/* Quantity indicator */}
        {qty > 0 && (
          <div className="absolute top-3 right-3">
            <span className="bg-yen-gold text-yen-ink text-xs font-black px-2 py-0.5 rounded-sm tabular-nums">
              ×{qty}
            </span>
          </div>
        )}

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-yen-ink-light to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Names */}
        <div>
          <h3 className="font-display font-semibold text-yen-ivory group-hover:text-yen-gold transition-colors duration-200 text-base leading-snug">
            {item.nameEn}
          </h3>
          {item.nameCh && (
            <span className="text-yen-ivory/35 text-sm font-body tracking-wide block mt-0.5">
              {item.nameCh}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-yen-ivory/55 text-sm leading-relaxed line-clamp-2 flex-1">
          {item.description}
        </p>

        {/* Divider */}
        <div className="yen-gold-line" />

        {/* Price + Add button */}
        <div className="flex items-center justify-between gap-3">
          <span className="font-display font-bold text-yen-gold text-base whitespace-nowrap">
            {item.price}
          </span>

          <AnimatePresence mode="wait" initial={false}>
            {qty === 0 ? (
              <motion.button
                key="add"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.15 }}
                onClick={handleAdd}
                className="flex items-center gap-1.5 px-3 py-2 bg-yen-crimson hover:bg-yen-crimson-light text-yen-ivory text-xs font-semibold tracking-wider uppercase transition-colors duration-200 rounded-sm"
                aria-label={`Add ${item.nameEn} to order`}
              >
                <Plus className="size-3.5" />
                Add
              </motion.button>
            ) : (
              <motion.div
                key="controls"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1"
              >
                <button
                  onClick={() => removeItem(item.id)}
                  className="w-8 h-8 flex items-center justify-center border border-yen-gold/40 text-yen-ivory/70 hover:text-yen-gold hover:border-yen-gold transition-colors rounded-sm"
                  aria-label="Decrease quantity"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="w-8 text-center text-yen-gold font-bold text-sm tabular-nums">
                  {qty}
                </span>
                <button
                  onClick={() => addItem(item)}
                  className="w-8 h-8 flex items-center justify-center border border-yen-gold/40 text-yen-ivory/70 hover:text-yen-gold hover:border-yen-gold transition-colors rounded-sm"
                  aria-label="Increase quantity"
                >
                  <Plus className="size-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  );
}
