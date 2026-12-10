"use client";

import { Info } from "lucide-react";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) {
    return null;
  }

  return (
    <div
      className="toast pointer-events-none fixed bottom-24 left-1/2 z-[100] flex max-w-[90vw] -translate-x-1/2 items-start gap-2 rounded-2xl border border-[rgba(var(--fg-rgb),0.1)] bg-[rgba(var(--panel-rgb),0.92)] px-4 py-3 text-xs leading-5 text-[rgba(var(--fg-rgb),0.78)] shadow-2xl backdrop-blur-xl"
      role="status"
      aria-live="polite"
    >
      <Info size={15} className="mt-0.5 shrink-0" style={{ color: "var(--accent)" }} />
      <span>{message}</span>
    </div>
  );
}
