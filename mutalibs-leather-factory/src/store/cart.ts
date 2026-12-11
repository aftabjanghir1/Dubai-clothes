import { create } from "zustand";
import { persist } from "zustand/middleware";
export type CartItem = { id: string; name: string; price: number; image: string; quantity: number; size?: string; color?: string };
type CartState = { items: CartItem[]; add: (item: CartItem) => void; remove: (id: string) => void; update: (id: string, quantity: number) => void; clear: () => void };
export const useCart = create<CartState>()(persist((set) => ({
  items: [],
  add: (item) => set((s) => { const found = s.items.find(x => x.id === item.id && x.size === item.size && x.color === item.color); return { items: found ? s.items.map(x => x === found ? { ...x, quantity: x.quantity + item.quantity } : x) : [...s.items, item] }; }),
  remove: (id) => set(s => ({ items: s.items.filter(x => x.id !== id) })),
  update: (id, quantity) => set(s => ({ items: s.items.map(x => x.id === id ? { ...x, quantity: Math.max(1, quantity) } : x) })),
  clear: () => set({ items: [] })
}), { name: "mutalibs-cart" }));