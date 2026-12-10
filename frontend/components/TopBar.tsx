"use client";

import {
  AudioLines,
  BookOpenCheck,
  Languages,
  Map,
  Moon,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";

import { LanguageSwitch } from "@/components/LanguageSwitch";
import type { Lang } from "@/lib/types";

interface TopBarProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  autoRead: boolean;
  onToggleAutoRead: () => void;
  ttsSupported: boolean;
  dueCount: number;
  onOpenScenarios: () => void;
  onOpenReview: () => void;
  onOpenPronunciation: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  disabled?: boolean;
}

export function TopBar({
  lang,
  onLangChange,
  autoRead,
  onToggleAutoRead,
  ttsSupported,
  dueCount,
  onOpenScenarios,
  onOpenReview,
  onOpenPronunciation,
  theme,
  onToggleTheme,
  disabled,
}: TopBarProps) {
  return (
    <header className="topbar relative z-30 flex h-16 shrink-0 items-center gap-2 border-b border-[rgba(var(--fg-rgb),0.07)] px-3 sm:px-5 lg:h-[72px] lg:px-6">
      <button
        type="button"
        onClick={onOpenScenarios}
        className="icon-button lg:hidden"
        aria-label="打开场景地图"
      >
        <Map size={18} />
      </button>

      <div className="flex min-w-0 items-center gap-2.5">
        <div className="brand-mark relative flex size-9 shrink-0 items-center justify-center rounded-[13px] sm:size-10">
          <AudioLines size={19} strokeWidth={2.2} />
          <span className="brand-dot" />
        </div>
        <div className="hidden min-w-0 sm:block">
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-bold tracking-[0.12em] text-[var(--fg)]">
              MINGLE 90
            </span>
            <span className="rounded-full border border-[rgba(var(--fg-rgb),0.1)] bg-[rgba(var(--fg-rgb),0.04)] px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.14em] text-[rgba(var(--fg-rgb),0.45)]">
              BETA
            </span>
          </div>
          <p className="text-[10px] tracking-[0.16em] text-[rgba(var(--fg-rgb),0.36)]">
            SURVIVAL SPEAKING LAB
          </p>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        <LanguageSwitch lang={lang} onChange={onLangChange} disabled={disabled} />

        <button
          type="button"
          onClick={onOpenPronunciation}
          className="icon-button md:w-auto md:gap-1.5 md:px-3"
          aria-label="打开发音速查"
          title="第 0 关 · 发音速查"
        >
          <Languages size={16} />
          <span className="hidden text-[10px] font-semibold md:inline">
            发音速查
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className="icon-button md:w-auto md:gap-1.5 md:px-3"
          aria-label={`当前${theme === "light" ? "浅色" : "深色"}主题，切换到${
            theme === "light" ? "深色" : "浅色"
          }主题`}
          title={`当前${theme === "light" ? "浅色" : "深色"}主题`}
        >
          {theme === "light" ? <Sun size={16} /> : <Moon size={15} />}
          <span className="hidden text-[10px] font-semibold md:inline">
            {theme === "light" ? "浅色" : "深色"}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleAutoRead}
          className={`icon-button ${autoRead ? "icon-button-active" : ""}`}
          aria-label={autoRead ? "关闭自动朗读" : "开启自动朗读"}
          aria-pressed={autoRead}
          title={
            ttsSupported
              ? autoRead
                ? "自动朗读已开启"
                : "自动朗读已关闭"
              : "当前浏览器不支持语音合成"
          }
        >
          {autoRead ? <Volume2 size={17} /> : <VolumeX size={17} />}
          {autoRead && <span className="status-dot" />}
        </button>

        <button
          type="button"
          onClick={onOpenReview}
          className="icon-button relative xl:hidden"
          aria-label={`打开今日复习，共 ${dueCount} 个到期词`}
          title="今日复习"
        >
          <BookOpenCheck size={18} />
          {dueCount > 0 && (
            <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-[var(--accent)] text-[9px] font-black text-[var(--on-accent)]">
              {dueCount > 9 ? "9+" : dueCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
