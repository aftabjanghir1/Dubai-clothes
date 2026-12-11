"use client";

import type { ReactNode } from "react";
import { useStore } from "@/src/lib/store";
import type { CatalogFilters } from "@/src/types";

interface CatalogLinkProps {
  patch?: Partial<CatalogFilters>;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
}

/** A button that applies catalog filters and scrolls to the shop section. */
export default function CatalogLink({ patch, className, children, onNavigate }: CatalogLinkProps) {
  const { goToCatalog } = useStore();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        goToCatalog(patch);
        onNavigate?.();
      }}
    >
      {children}
    </button>
  );
}
