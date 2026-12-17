"use client";

import {
  AudioLines,
  BookOpenText,
  LibraryBig,
  Lightbulb,
  MessagesSquare,
} from "lucide-react";

import type { Lang } from "@/lib/types";

export type AppView =
  | "practice"
  | "pronunciation"
  | "grammar"
  | "vocabulary"
  | "pos-guide";

interface ModuleNavProps {
  view: AppView;
  lang: Lang;
  onChange: (view: AppView) => void;
  disabled?: boolean;
}

const TABS: Array<{
  id: AppView;
  label: string;
  short: string;
  icon: typeof MessagesSquare;
  englishOnly?: boolean;
}> = [
  { id: "practice", label: "场景实战", short: "实战", icon: MessagesSquare },
  { id: "pronunciation", label: "发音全库", short: "发音", icon: AudioLines },
  { id: "grammar", label: "语法精讲", short: "语法", icon: BookOpenText },
  {
    id: "pos-guide",
    label: "词性指南",
    short: "词性",
    icon: Lightbulb,
    englishOnly: true,
  },
  { id: "vocabulary", label: "必备词库", short: "词库", icon: LibraryBig },
];

export function ModuleNav({ view, lang, onChange, disabled }: ModuleNavProps) {
  const visibleTabs = TABS.filter((tab) => !tab.englishOnly || lang === "en");
  return (
    <nav className="module-nav shrink-0 border-b border-[rgba(var(--fg-rgb),0.06)]">
      <div className="hide-scrollbar module-nav-track mx-auto flex w-full max-w-[1500px] overflow-x-auto px-2.5 py-2 sm:px-5 lg:px-6">
        {visibleTabs.map((tab) => {
          const Icon = tab.icon;
          const active = view === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              disabled={disabled}
              onClick={() => onChange(tab.id)}
              className={`module-tab ${active ? "module-tab-active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <Icon size={14} />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.short}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
