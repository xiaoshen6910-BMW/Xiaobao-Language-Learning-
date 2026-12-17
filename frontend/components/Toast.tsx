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
      className="toast-inline pointer-events-none flex shrink-0 items-start gap-2 border-b border-[rgba(var(--fg-rgb),0.07)] bg-[rgba(var(--panel-rgb),0.96)] px-3 py-2 text-[11px] leading-5 text-[rgba(var(--fg-rgb),0.78)] sm:px-5"
      role="status"
      aria-live="polite"
    >
      <Info
        size={14}
        className="mt-0.5 shrink-0"
        style={{ color: "var(--accent)" }}
      />
      <span className="min-w-0 flex-1 break-words">{message}</span>
    </div>
  );
}
