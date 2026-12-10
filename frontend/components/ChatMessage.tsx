"use client";

import { BookPlus, Mic, Sparkles, UserRound } from "lucide-react";

import { BlindReply } from "@/components/BlindReply";
import { CorrectionCard } from "@/components/CorrectionCard";
import type { ChatMessage as ChatMessageType, Lang } from "@/lib/types";

interface ChatMessageProps {
  message: ChatMessageType;
  lang: Lang;
  speakingKey: string | null;
  onSpeak: (text: string, rate: number, key: string, lang: Lang) => void;
}

function SpeakingBars() {
  return (
    <span className="speaking-bars" aria-label="正在朗读">
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}

export function ChatMessage({
  message,
  lang,
  speakingKey,
  onSpeak,
}: ChatMessageProps) {
  const isAssistant = message.role === "assistant";
  const isSpeaking = Boolean(
    speakingKey &&
      (speakingKey.startsWith(`ai:${message.id}:`) ||
        speakingKey.startsWith(`word:${message.id}:`)),
  );

  if (!isAssistant) {
    return (
      <div className="message-rise flex items-start justify-end gap-2.5">
        <div className="min-w-0 max-w-[88%] sm:max-w-[78%]">
          {message.inputMode === "voice" && (
            <div className="mb-1 flex items-center justify-end gap-1 text-[9px] font-medium tracking-wide text-[rgba(var(--fg-rgb),0.2)]">
              <Mic size={10} />
              浏览器语音识别
            </div>
          )}
          <div className="user-bubble rounded-[20px] rounded-tr-[7px] border border-[rgba(var(--fg-rgb),0.09)] px-4 py-3">
            <p className="whitespace-pre-wrap break-words text-[14px] leading-6 text-[rgba(var(--fg-rgb),0.82)] sm:text-[15px]">
              {message.content}
            </p>
          </div>

          {message.correction?.has_error && (
            <CorrectionCard
              correction={message.correction}
              original={message.content}
              messageId={message.id}
              lang={lang}
              speakingKey={speakingKey}
              onSpeak={onSpeak}
            />
          )}
        </div>

        <div className="mt-0.5 hidden size-8 shrink-0 items-center justify-center rounded-xl border border-[rgba(var(--fg-rgb),0.08)] bg-[rgba(var(--fg-rgb),0.035)] text-[rgba(var(--fg-rgb),0.4)] sm:flex">
          <UserRound size={14} />
        </div>
      </div>
    );
  }

  return (
    <div className="message-rise flex items-start gap-2.5 sm:gap-3">
      <div className="ai-avatar mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl sm:size-9">
        <Sparkles size={15} />
      </div>

      <div className="min-w-0 max-w-[calc(100%_-_42px)] flex-1 sm:max-w-[82%]">
        <div className="mb-1.5 flex items-center gap-2">
          <span className="text-[10px] font-bold tracking-[0.11em] text-[rgba(var(--fg-rgb),0.38)]">
            AI 场景伙伴
          </span>
          {isSpeaking ? (
            <SpeakingBars />
          ) : (
            <span className="flex items-center gap-1 text-[9px] text-[rgba(var(--fg-rgb),0.18)]">
              <span className="size-1 rounded-full bg-emerald-300/55" />
              口语回复
            </span>
          )}
        </div>

        <div className="ai-bubble rounded-[21px] rounded-tl-[7px] border border-[rgba(var(--fg-rgb),0.09)] px-4 py-3.5 sm:px-5 sm:py-4">
          <BlindReply
            message={message}
            lang={lang}
            speakingKey={speakingKey}
            onSpeak={onSpeak}
          />
        </div>

        {message.newVocab && message.newVocab.length > 0 && (
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="flex items-center gap-1 text-[9px] text-[rgba(var(--fg-rgb),0.22)]">
              <BookPlus size={10} />
              已入记忆库
            </span>
            {message.newVocab.map((vocab) => (
              <span
                key={vocab.term}
                className="rounded-full border border-[rgba(var(--fg-rgb),0.07)] bg-[rgba(var(--fg-rgb),0.03)] px-2 py-0.5 text-[9px] text-[rgba(var(--fg-rgb),0.35)]"
                title={vocab.meaning_zh}
              >
                {vocab.term}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
