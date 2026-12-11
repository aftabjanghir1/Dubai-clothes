"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { getProduct, PRODUCTS } from "@/src/data/products";
import { DEFAULT_FILTERS } from "@/src/lib/catalog";
import type { CartLine, CatalogFilters, Product } from "@/src/types";

const STORAGE_KEY = "dubai-cloth-shoes-cart-v1";
export const MAX_QTY = 10;

export const lineKey = (l: Pick<CartLine, "productId" | "size" | "color">) =>
  `${l.productId}|${l.size}|${l.color}`;

export interface CartItem {
  key: string;
  line: CartLine;
  product: Product;
}

interface Toast {
  id: number;
  message: string;
  tone: "success" | "error";
}

interface StoreValue {
  // cart
  items: CartItem[];
  hydrated: boolean;
  itemCount: number;
  subtotal: number;
  addToCart: (line: CartLine) => void;
  updateQuantity: (key: string, quantity: number) => void;
  updateSize: (key: string, size: string) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  // overlays
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  checkoutOpen: boolean;
  setCheckoutOpen: (open: boolean) => void;
  quickViewId: string | null;
  openQuickView: (id: string) => void;
  closeQuickView: () => void;
  // catalog
  filters: CatalogFilters;
  setFilters: (patch: Partial<CatalogFilters>) => void;
  resetFilters: () => void;
  goToCatalog: (patch?: Partial<CatalogFilters>) => void;
  // feedback
  toast: Toast | null;
  notify: (message: string, tone?: Toast["tone"]) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

function isCartLine(v: unknown): v is CartLine {
  if (typeof v !== "object" || v === null) return false;
  const o = v as Record<string, unknown>;
  return (
    typeof o.productId === "string" &&
    typeof o.size === "string" &&
    typeof o.color === "string" &&
    typeof o.quantity === "number"
  );
}

const clampQty = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.floor(n) || 1));

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [filters, setFiltersState] = useState<CatalogFilters>(DEFAULT_FILTERS);
  const [toast, setToast] = useState<Toast | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load the saved cart once on the client.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setLines(
            parsed
              .filter(isCartLine)
              .filter((l) => getProduct(l.productId))
              .map((l) => ({ ...l, quantity: clampQty(l.quantity) })),
          );
        }
      }
    } catch {
      // Corrupt or blocked storage: start with an empty cart.
    }
    setHydrated(true);
  }, []);

  // Persist the cart after every change (once loaded).
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage may be full or disabled; the cart still works for this session.
    }
  }, [lines, hydrated]);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  const notify = useCallback((message: string, tone: Toast["tone"] = "success") => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, tone });
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const items = useMemo<CartItem[]>(
    () =>
      lines.flatMap((line) => {
        const product = getProduct(line.productId);
        return product ? [{ key: lineKey(line), line, product }] : [];
      }),
    [lines],
  );

  const itemCount = useMemo(() => items.reduce((n, i) => n + i.line.quantity, 0), [items]);
  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.line.quantity, 0),
    [items],
  );

  const addToCart = useCallback((line: CartLine) => {
    setLines((prev) => {
      const key = lineKey(line);
      const existing = prev.find((l) => lineKey(l) === key);
      if (existing) {
        return prev.map((l) =>
          lineKey(l) === key ? { ...l, quantity: clampQty(l.quantity + line.quantity) } : l,
        );
      }
      return [...prev, { ...line, quantity: clampQty(line.quantity) }];
    });
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    setLines((prev) =>
      quantity < 1
        ? prev.filter((l) => lineKey(l) !== key)
        : prev.map((l) => (lineKey(l) === key ? { ...l, quantity: clampQty(quantity) } : l)),
    );
  }, []);

  const updateSize = useCallback((key: string, size: string) => {
    setLines((prev) => {
      const target = prev.find((l) => lineKey(l) === key);
      if (!target || target.size === size) return prev;
      const updated: CartLine = { ...target, size };
      const newKey = lineKey(updated);
      const others = prev.filter((l) => lineKey(l) !== key);
      if (others.some((l) => lineKey(l) === newKey)) {
        // Same product, size and color already in the cart: merge the quantities.
        return others.map((l) =>
          lineKey(l) === newKey ? { ...l, quantity: clampQty(l.quantity + target.quantity) } : l,
        );
      }
      return prev.map((l) => (lineKey(l) === key ? updated : l));
    });
  }, []);

  const removeLine = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => lineKey(l) !== key));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const setFilters = useCallback(
    (patch: Partial<CatalogFilters>) => setFiltersState((prev) => ({ ...prev, ...patch })),
    [],
  );
  const resetFilters = useCallback(() => setFiltersState(DEFAULT_FILTERS), []);

  const goToCatalog = useCallback((patch: Partial<CatalogFilters> = {}) => {
    setFiltersState({ ...DEFAULT_FILTERS, ...patch });
    window.setTimeout(() => {
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 30);
  }, []);

  const openQuickView = useCallback((id: string) => setQuickViewId(id), []);
  const closeQuickView = useCallback(() => setQuickViewId(null), []);

  const value = useMemo<StoreValue>(
    () => ({
      items,
      hydrated,
      itemCount,
      subtotal,
      addToCart,
      updateQuantity,
      updateSize,
      removeLine,
      clearCart,
      cartOpen,
      setCartOpen,
      checkoutOpen,
      setCheckoutOpen,
      quickViewId,
      openQuickView,
      closeQuickView,
      filters,
      setFilters,
      resetFilters,
      goToCatalog,
      toast,
      notify,
    }),
    [
      items,
      hydrated,
      itemCount,
      subtotal,
      addToCart,
      updateQuantity,
      updateSize,
      removeLine,
      clearCart,
      cartOpen,
      checkoutOpen,
      quickViewId,
      openQuickView,
      closeQuickView,
      filters,
      setFilters,
      resetFilters,
      goToCatalog,
      toast,
      notify,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}

/** Total number of demo products, handy for category counts. */
export const PRODUCT_COUNT = PRODUCTS.length;
