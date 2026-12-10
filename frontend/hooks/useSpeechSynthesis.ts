"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface SpeakOptions {
  lang: string;
  rate?: number;
  key?: string;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function pickVoice(
  voices: SpeechSynthesisVoice[],
  lang: string,
): SpeechSynthesisVoice | undefined {
  const base = lang.split("-")[0].toLowerCase();
  const matching = voices.filter((voice) =>
    voice.lang.replace("_", "-").toLowerCase().startsWith(base),
  );
  if (!matching.length) {
    return undefined;
  }
  const preferred = matching.find((voice) =>
    /natural|neural|google|microsoft|siri|premium|enhanced/i.test(voice.name),
  );
  return preferred ?? matching.find((voice) => voice.localService) ?? matching[0];
}

export function useSpeechSynthesis() {
  const [supported, setSupported] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const runIdRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    setSupported(true);
    const loadVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };
    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
      runIdRef.current += 1;
      window.speechSynthesis.cancel();
    };
  }, []);

  const cancel = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    runIdRef.current += 1;
    window.speechSynthesis.cancel();
    setSpeakingKey(null);
  }, []);

  const speak = useCallback(
    (text: string, options: SpeakOptions): boolean => {
      const trimmed = text.trim();
      if (
        !trimmed ||
        typeof window === "undefined" ||
        !("speechSynthesis" in window)
      ) {
        return false;
      }

      const runId = runIdRef.current + 1;
      runIdRef.current = runId;
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(trimmed);
      utterance.lang = options.lang;
      utterance.rate = clamp(options.rate ?? 1, 0.5, 1.4);
      utterance.pitch = 1;
      utterance.volume = 1;

      const voice = pickVoice(voices, options.lang);
      if (voice) {
        utterance.voice = voice;
      }

      const key = options.key ?? `speech:${trimmed.slice(0, 32)}`;

      utterance.onstart = () => {
        if (runIdRef.current === runId) {
          setSpeakingKey(key);
        }
      };
      utterance.onend = () => {
        if (runIdRef.current === runId) {
          setSpeakingKey(null);
        }
      };
      utterance.onerror = () => {
        if (runIdRef.current === runId) {
          setSpeakingKey(null);
        }
      };

      try {
        window.speechSynthesis.speak(utterance);
      } catch {
        setSpeakingKey(null);
        return false;
      }
      return true;
    },
    [voices],
  );

  return { supported, voices, speakingKey, speak, cancel };
}
