"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag, Trash2, ChevronRight } from "lucide-react";
import { useUIStore } from "@/lib/store";
import { Badge } from "@/components/ui/badge";

export function OrderSidebar() {
  const {
    isOrderSidebarOpen,
    setOrderSidebarOpen,
    orderItems,
    addItem,
    removeItem,
    clearOrder,
    orderTotal,
  } = useUIStore();

  const total = orderTotal();
  const isEmpty = orderItems.length === 0;

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOrderSidebarOpen && (
          <motion.div
            key="order-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-yen-ink/70 backdrop-blur-sm"
            onClick={() => setOrderSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar panel */}
      <motion.aside
        initial={false}
        animate={isOrderSidebarOpen ? { x: 0 } : { x: "100%" }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[400px] bg-yen-ink border-l border-yen-gold/20 flex flex-col shadow-2xl"
        aria-label="Your order"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-yen-gold/15">
          <div className="flex items-center gap-3">
            <ShoppingBag className="size-5 text-yen-gold" />
            <div>
              <h2 className="font-display font-bold text-yen-ivory text-lg leading-none">
                Your Order
              </h2>
              <p className="text-yen-ivory/40 text-xs mt-0.5">
                {isEmpty
                  ? "No items yet"
                  : `${orderItems.reduce((s, o) => s + o.quantity, 0)} item${orderItems.reduce((s, o) => s + o.quantity, 0) === 1 ? "" : "s"}`}
              </p>
            </div>
          </div>
          <button
            onClick={() => setOrderSidebarOpen(false)}
            className="p-2 text-yen-ivory/50 hover:text-yen-gold transition-colors rounded-sm"
            aria-label="Close order panel"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto py-4 px-6">
          <AnimatePresence mode="popLayout">
            {isEmpty ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-full text-center py-16"
              >
                <div className="text-yen-gold/20 text-6xl mb-4">✦</div>
                <p className="text-yen-ivory/50 font-display text-lg mb-2">
                  No dishes selected yet
                </p>
                <p className="text-yen-ivory/30 text-sm">
                  Browse the menu and tap &ldquo;Add to Order&rdquo; to begin.
                </p>
              </motion.div>
            ) : (
              <>
                {orderItems.map((orderItem) => (
                  <motion.div
                    key={orderItem.item.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-start gap-4 py-4 border-b border-yen-gold/10 last:border-0"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start gap-2 flex-wrap">
                        <span className="font-semibold text-yen-ivory text-sm leading-snug">
                          {orderItem.item.nameEn}
                        </span>
                        {orderItem.item.nameCh && (
                          <span className="text-yen-ivory/30 text-xs leading-snug">
                            {orderItem.item.nameCh}
                          </span>
                        )}
                        {orderItem.item.isSignature && (
                          <Badge className="bg-yen-crimson/20 text-yen-crimson border-yen-crimson/30 text-[9px] tracking-wider uppercase px-1.5 py-0">
                            Sig
                          </Badge>
                        )}
                      </div>
                      <p className="text-yen-gold text-xs font-semibold mt-1">
                        {orderItem.item.price}
                      </p>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => removeItem(orderItem.item.id)}
                        className="w-7 h-7 flex items-center justify-center border border-yen-gold/25 text-yen-ivory/60 hover:text-yen-gold hover:border-yen-gold/50 transition-colors rounded-sm"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="size-3" />
                      </button>
                      <span className="w-6 text-center text-yen-ivory font-semibold text-sm tabular-nums">
                        {orderItem.quantity}
                      </span>
                      <button
                        onClick={() => addItem(orderItem.item)}
                        className="w-7 h-7 flex items-center justify-center border border-yen-gold/25 text-yen-ivory/60 hover:text-yen-gold hover:border-yen-gold/50 transition-colors rounded-sm"
                        aria-label="Increase quantity"
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>
                  </motion.div>
                ))}

                {/* Clear all */}
                <button
                  onClick={clearOrder}
                  className="flex items-center gap-2 mt-4 text-yen-ivory/30 hover:text-yen-crimson text-xs transition-colors group"
                >
                  <Trash2 className="size-3.5" />
                  Clear order
                </button>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Footer — checkout */}
        <div className="border-t border-yen-gold/20 px-6 py-6 space-y-4 bg-yen-ink">
          {/* Note */}
          <p className="text-yen-ivory/30 text-xs leading-relaxed">
            Prices shown are per-item nett estimates. Final bill subject to confirmation. Some items require advance ordering (e.g. YEN Golden Duck).
          </p>

          {/* Subtotal */}
          <div className="flex items-center justify-between py-3 border-t border-yen-gold/15">
            <span className="text-yen-ivory/60 text-sm">Estimated Subtotal</span>
            <span className="font-display font-bold text-yen-gold text-lg">
              {total}
            </span>
          </div>

          {/* Checkout CTA */}
          <button
            disabled={isEmpty}
            onClick={() => {
              setOrderSidebarOpen(false);
              window.location.href = "/contact-location";
            }}
            className="w-full flex items-center justify-center gap-2 py-4 bg-yen-crimson hover:bg-yen-crimson-light disabled:opacity-40 disabled:cursor-not-allowed text-yen-ivory font-semibold tracking-[0.15em] uppercase text-sm transition-colors rounded-sm group"
          >
            Reserve & Confirm Order
            <ChevronRight className="size-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <p className="text-yen-ivory/25 text-[11px] text-center">
            Or call us at{" "}
            <a href="tel:+60327868888" className="text-yen-gold/60 hover:text-yen-gold transition-colors">
              +603 2786 8888
            </a>
          </p>
        </div>
      </motion.aside>
    </>
  );
}
