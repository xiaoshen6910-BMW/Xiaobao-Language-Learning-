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
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearPendingStart = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    const synth = window.speechSynthesis;
    if (!synth) {
      return;
    }

    setSupported(true);
    const loadVoices = () => {
      try {
        setVoices(synth.getVoices?.() ?? []);
      } catch {
        setVoices([]);
      }
    };
    loadVoices();
    try {
      synth.addEventListener?.("voiceschanged", loadVoices);
    } catch {
      // Some Android WebViews expose a partial speechSynthesis object.
    }

    return () => {
      try {
        synth.removeEventListener?.("voiceschanged", loadVoices);
      } catch {
        // Ignore partial WebView implementations during teardown.
      }
      runIdRef.current += 1;
      clearPendingStart();
      utteranceRef.current = null;
      try {
        synth.cancel?.();
      } catch {
        // Ignore cancellation errors from incomplete WebView TTS bridges.
      }
    };
  }, [clearPendingStart]);

  const cancel = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    const synth = window.speechSynthesis;
    runIdRef.current += 1;
    clearPendingStart();
    utteranceRef.current = null;
    try {
      synth?.cancel?.();
    } catch {
      // Ignore cancellation errors on partial WebView TTS implementations.
    }
    setSpeakingKey(null);
  }, [clearPendingStart]);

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

      const synth = window.speechSynthesis;
      if (!synth || typeof synth.speak !== "function") {
        return false;
      }
      const runId = runIdRef.current + 1;
      runIdRef.current = runId;
      clearPendingStart();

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
      const wasBusy =
        synth.speaking || synth.pending || utteranceRef.current !== null;

      utterance.onstart = () => {
        if (runIdRef.current === runId) {
          setSpeakingKey(key);
        }
      };
      utterance.onend = () => {
        if (utteranceRef.current === utterance) {
          utteranceRef.current = null;
        }
        if (runIdRef.current === runId) {
          setSpeakingKey(null);
        }
      };
      utterance.onerror = () => {
        if (utteranceRef.current === utterance) {
          utteranceRef.current = null;
        }
        if (runIdRef.current === runId) {
          setSpeakingKey(null);
        }
      };

      const startSpeaking = () => {
        if (runIdRef.current !== runId) {
          return;
        }
        utteranceRef.current = utterance;
        try {
          if (synth.paused) {
            synth.resume();
          }
          synth.speak(utterance);
        } catch {
          if (utteranceRef.current === utterance) {
            utteranceRef.current = null;
          }
          setSpeakingKey(null);
        }
      };

      if (wasBusy) {
        try {
          synth.cancel();
        } catch {
          // Ignore cancellation errors on partial WebView TTS implementations.
        }
        // Chrome/Safari may swallow a new utterance queued in the same tick
        // as cancel(); wait one short beat so the previous speech fully stops.
        timerRef.current = window.setTimeout(() => {
          timerRef.current = null;
          startSpeaking();
        }, 80);
      } else {
        startSpeaking();
      }
      return true;
    },
    [voices, clearPendingStart],
  );

  return { supported, voices, speakingKey, speak, cancel };
}
