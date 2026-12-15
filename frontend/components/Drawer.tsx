"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  side: "left" | "right";
  children: ReactNode;
  panelWidthClass?: string;
}

export function Drawer({
  open,
  onClose,
  title,
  side,
  children,
  panelWidthClass = "max-w-[360px]",
}: DrawerProps) {
  const [mounted, setMounted] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 80);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!mounted || !open) {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        className="absolute inset-0 cursor-default drawer-overlay backdrop-blur-sm"
        onClick={onClose}
        aria-label="关闭面板"
      />
      <aside
        className={`drawer-panel absolute top-0 flex h-full w-[88vw] ${panelWidthClass} flex-col border-[rgba(var(--fg-rgb),0.08)] bg-[rgba(var(--panel-rgb),0.95)] shadow-2xl backdrop-blur-2xl ${
          side === "left"
            ? "left-0 border-r drawer-from-left"
            : "right-0 border-l drawer-from-right"
        }`}
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-[rgba(var(--fg-rgb),0.06)] px-4">
          <span className="text-xs font-bold tracking-[0.16em] text-[rgba(var(--fg-rgb),0.55)]">
            {title}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="icon-button"
            aria-label="关闭"
          >
            <X size={17} />
          </button>
        </div>
        <div className="min-h-0 flex-1">{children}</div>
      </aside>
    </div>,
    document.body,
  );
}
