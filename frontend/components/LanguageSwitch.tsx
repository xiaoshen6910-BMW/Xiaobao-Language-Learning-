"use client";

import { LANGUAGE_META } from "@/lib/languages";
import type { Lang } from "@/lib/types";

interface LanguageSwitchProps {
  lang: Lang;
  onChange: (lang: Lang) => void;
  disabled?: boolean;
}

export function LanguageSwitch({ lang, onChange, disabled }: LanguageSwitchProps) {
  return (
    <div
      className="language-switch grid grid-cols-2 rounded-full p-1"
      role="group"
      aria-label="切换目标语言"
    >
      {(["ko", "en"] as const).map((code) => {
        const meta = LANGUAGE_META[code];
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            disabled={disabled}
            aria-pressed={active}
            aria-label={`切换到${meta.label}（${meta.native}）`}
            onClick={() => onChange(code)}
            className={`relative flex min-w-0 items-center justify-center gap-1.5 rounded-full px-2.5 py-2 text-xs font-semibold tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 sm:px-4 ${
              active
                ? "text-[var(--on-accent)] shadow-[0_8px_30px_rgba(var(--accent-rgb),0.24)]"
                : "text-[rgba(var(--fg-rgb),0.58)] hover:text-[rgba(var(--fg-rgb),0.9)]"
            }`}
            style={active ? { background: "var(--accent)" } : undefined}
          >
            <span className="text-[10px] font-black opacity-65 min-[480px]:hidden sm:inline">
              {meta.short}
            </span>
            <span className="hidden truncate min-[480px]:inline">{meta.native}</span>
          </button>
        );
      })}
    </div>
  );
}
