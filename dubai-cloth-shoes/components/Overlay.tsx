"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface OverlayProps {
  open: boolean;
  onClose: () => void;
  label: string;
  variant?: "center" | "right";
  children: ReactNode;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible dialog shell used by the cart drawer, product quick view and checkout.
 * Handles Escape, backdrop click, body scroll lock, focus trap and focus restore.
 */
export default function Overlay({ open, onClose, label, variant = "center", children }: OverlayProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeRef.current();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (nodes.length === 0) {
        e.preventDefault();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === panelRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  const isRight = variant === "right";

  return (
    <div className={`fixed inset-0 z-50 ${isRight ? "" : "flex items-end justify-center sm:items-center sm:p-4"}`}>
      <div className="absolute inset-0 animate-fade-in bg-ink/55 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={
          isRight
            ? "absolute right-0 top-0 flex h-full w-full max-w-md animate-slide-in flex-col bg-white shadow-2xl outline-none"
            : "relative max-h-[92vh] w-full max-w-4xl animate-rise-in overflow-y-auto rounded-t-3xl bg-white shadow-2xl outline-none sm:rounded-3xl"
        }
      >
        {children}
      </div>
    </div>
  );
}
