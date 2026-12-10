"use client";

import { Sparkles } from "lucide-react";

export function TypingIndicator() {
  return (
    <div className="message-rise flex items-start gap-2.5 sm:gap-3">
      <div className="ai-avatar mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl sm:size-9">
        <Sparkles size={15} />
      </div>
      <div className="ai-bubble flex items-center gap-2 rounded-[20px] rounded-tl-[7px] border border-[rgba(var(--fg-rgb),0.08)] px-4 py-3.5">
        <span className="typing-dot" />
        <span className="typing-dot [animation-delay:140ms]" />
        <span className="typing-dot [animation-delay:280ms]" />
        <span className="ml-1 text-[10px] text-[rgba(var(--fg-rgb),0.28)]">正在组织场景回复</span>
      </div>
    </div>
  );
}
