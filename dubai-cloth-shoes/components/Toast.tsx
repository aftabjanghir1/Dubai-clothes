"use client";

import { CheckCircle2, AlertCircle } from "lucide-react";
import { useStore } from "@/src/lib/store";

export default function Toast() {
  const { toast } = useStore();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4" role="status" aria-live="polite">
      {toast && (
        <div
          key={toast.id}
          className={`flex animate-rise-in items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-white shadow-lg ${
            toast.tone === "error" ? "bg-rose" : "bg-ink"
          }`}
        >
          {toast.tone === "error" ? <AlertCircle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4 text-marigold" />}
          {toast.message}
        </div>
      )}
    </div>
  );
}
