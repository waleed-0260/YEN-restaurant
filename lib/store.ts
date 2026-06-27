"use client";

import { create } from "zustand";
import type { MenuItem, OrderItem } from "@/types";

interface UIState {
  isMobileNavOpen: boolean;
  isReservationModalOpen: boolean;
  isOrderSidebarOpen: boolean;
  orderItems: OrderItem[];
  setMobileNavOpen: (open: boolean) => void;
  setReservationModalOpen: (open: boolean) => void;
  toggleMobileNav: () => void;
  setOrderSidebarOpen: (open: boolean) => void;
  toggleOrderSidebar: () => void;
  addItem: (item: MenuItem) => void;
  removeItem: (itemId: string) => void;
  clearOrder: () => void;
  orderCount: () => number;
  orderTotal: () => string;
}

function parsePrice(price: string): number {
  const match = price.match(/[\d,]+\.?\d*/);
  if (!match) return 0;
  return parseFloat(match[0].replace(/,/g, ""));
}

export const useUIStore = create<UIState>((set, get) => ({
  isMobileNavOpen: false,
  isReservationModalOpen: false,
  isOrderSidebarOpen: false,
  orderItems: [],

  setMobileNavOpen: (open) => set({ isMobileNavOpen: open }),
  setReservationModalOpen: (open) => set({ isReservationModalOpen: open }),
  toggleMobileNav: () =>
    set((state) => ({ isMobileNavOpen: !state.isMobileNavOpen })),

  setOrderSidebarOpen: (open) => set({ isOrderSidebarOpen: open }),
  toggleOrderSidebar: () =>
    set((state) => ({ isOrderSidebarOpen: !state.isOrderSidebarOpen })),

  addItem: (item) =>
    set((state) => {
      const existing = state.orderItems.find((o) => o.item.id === item.id);
      if (existing) {
        return {
          orderItems: state.orderItems.map((o) =>
            o.item.id === item.id ? { ...o, quantity: o.quantity + 1 } : o
          ),
        };
      }
      return { orderItems: [...state.orderItems, { item, quantity: 1 }] };
    }),

  removeItem: (itemId) =>
    set((state) => {
      const existing = state.orderItems.find((o) => o.item.id === itemId);
      if (!existing) return state;
      if (existing.quantity <= 1) {
        return { orderItems: state.orderItems.filter((o) => o.item.id !== itemId) };
      }
      return {
        orderItems: state.orderItems.map((o) =>
          o.item.id === itemId ? { ...o, quantity: o.quantity - 1 } : o
        ),
      };
    }),

  clearOrder: () => set({ orderItems: [] }),

  orderCount: () =>
    get().orderItems.reduce((sum, o) => sum + o.quantity, 0),

  orderTotal: () => {
    const total = get().orderItems.reduce((sum, o) => {
      const price = parsePrice(o.item.price);
      return sum + price * o.quantity;
    }, 0);
    return total > 0 ? `MYR ${total.toFixed(2)}` : "MYR 0.00";
  },
}));
