"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = {
  productSlug: string;
  productName: string;
  packId: string;
  packDays: number;
  unitPrice: number;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  add: (line: CartLine) => void;
  remove: (productSlug: string, packId: string) => void;
  setQty: (productSlug: string, packId: string, qty: number) => void;
  clear: () => void;
  count: () => number;
  subtotal: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      add: (line) =>
        set((s) => {
          const idx = s.lines.findIndex(
            (l) => l.productSlug === line.productSlug && l.packId === line.packId
          );
          if (idx >= 0) {
            const next = [...s.lines];
            next[idx] = { ...next[idx], qty: next[idx].qty + line.qty };
            return { lines: next };
          }
          return { lines: [...s.lines, line] };
        }),
      remove: (productSlug, packId) =>
        set((s) => ({
          lines: s.lines.filter((l) => !(l.productSlug === productSlug && l.packId === packId)),
        })),
      setQty: (productSlug, packId, qty) =>
        set((s) => ({
          lines: s.lines
            .map((l) =>
              l.productSlug === productSlug && l.packId === packId ? { ...l, qty: Math.max(1, qty) } : l
            ),
        })),
      clear: () => set({ lines: [] }),
      count: () => get().lines.reduce((n, l) => n + l.qty, 0),
      subtotal: () => get().lines.reduce((s, l) => s + l.unitPrice * l.qty, 0),
    }),
    { name: "brand-cart" }
  )
);
