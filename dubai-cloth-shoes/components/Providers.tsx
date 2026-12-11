"use client";

import type { ReactNode } from "react";
import { StoreProvider } from "@/src/lib/store";
import CartDrawer from "./CartDrawer";
import CheckoutModal from "./CheckoutModal";
import ProductModal from "./ProductModal";
import Toast from "./Toast";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <StoreProvider>
      {children}
      <ProductModal />
      <CartDrawer />
      <CheckoutModal />
      <Toast />
    </StoreProvider>
  );
}
