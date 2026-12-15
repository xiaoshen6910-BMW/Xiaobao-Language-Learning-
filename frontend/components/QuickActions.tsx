"use client";

import { Flag, Lightbulb, LoaderCircle } from "lucide-react";

interface QuickActionsProps {
  disabled: boolean;
  ending: boolean;
  onRescue: () => void;
  onEnd: () => void;
}

export function QuickActions({
  disabled,
  ending,
  onRescue,
  onEnd,
}: QuickActionsProps) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-center gap-2 px-3 pt-2 sm:px-5">
      <button
        type="button"
        onClick={onRescue}
        disabled={disabled || ending}
        className="quick-action-pill"
      >
        <Lightbulb size={13} />
        没话说了，帮我接话
      </button>
      <button
        type="button"
        onClick={onEnd}
        disabled={disabled || ending}
        className="quick-action-pill quick-action-pill-danger"
      >
        {ending ? (
          <LoaderCircle size={13} className="animate-spin" />
        ) : (
          <Flag size={13} />
        )}
        结束并复盘
      </button>
    </div>
  );
}
