'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CartItem = { productId: string; slug: string; name: string; price: number; image?: string; size: string; color?: string; qty: number };
export const itemKey = (i: Pick<CartItem, 'productId' | 'size' | 'color'>) => `${i.productId}|${i.size}|${i.color || ''}`;

type State = {
  items: CartItem[];
  add: (i: CartItem) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

export const useCart = create<State>()(persist((set) => ({
  items: [],
  add: (i) => set((s) => {
    const k = itemKey(i);
    const found = s.items.find((x) => itemKey(x) === k);
    return { items: found ? s.items.map((x) => (itemKey(x) === k ? { ...x, qty: x.qty + i.qty } : x)) : [...s.items, i] };
  }),
  setQty: (k, qty) => set((s) => ({ items: s.items.map((x) => (itemKey(x) === k ? { ...x, qty: Math.max(1, Math.min(20, qty)) } : x)) })),
  remove: (k) => set((s) => ({ items: s.items.filter((x) => itemKey(x) !== k) })),
  clear: () => set({ items: [] }),
}), { name: 'punjab-shoes-cart' }));
