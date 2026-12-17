"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Capacitor, registerPlugin } from "@capacitor/core";

interface SpeakOptions {
  lang: string;
  rate?: number;
  key?: string;
}

interface NativeTtsPlugin {
  speak(options: {
    text: string;
    lang: string;
    rate: number;
  }): Promise<{ spoken?: boolean; reason?: string }>;
  stop(): Promise<void>;
  addListener(
    eventName: "ttsState",
    listener: (event: { state?: string } | null | undefined) => void,
  ): Promise<{ remove: () => Promise<void> | void }>;
}

const NativeTts = registerPlugin<NativeTtsPlugin>("NativeTts");

function isAndroidNative(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    return (
      Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android"
    );
  } catch {
    return false;
  }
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

function nativeTtsErrorMessage(reason?: string): string {
  if (reason === "language_unavailable") {
    return "系统语音引擎缺少对应语言的语音包，请在系统「文字转语音」设置中安装后重试。";
  }
  if (reason === "init_failed" || reason === "unavailable" || reason === "no_activity") {
    return "当前设备暂无可用语音朗读引擎，请在系统「文字转语音」设置中检查后重试。";
  }
  return "语音朗读启动失败，请检查系统「文字转语音」设置后重试。";
}

export function useSpeechSynthesis() {
  const [supported, setSupported] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const runIdRef = useRef(0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearPendingStart = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (isAndroidNative()) {
      setSupported(true);
      let disposed = false;
      let listenerHandle: { remove: () => Promise<void> | void } | null = null;
      try {
        void NativeTts.addListener("ttsState", (event) => {
          const state = event?.state;
          if (state !== "end" && state !== "error") {
            return;
          }
          clearPendingStart();
          setSpeakingKey(null);
          if (state === "error") {
            setError("语音朗读失败，请检查系统「文字转语音」设置后重试。");
          }
        })
          .then((handle) => {
            if (disposed) {
              void Promise.resolve(handle.remove()).catch(() => {});
            } else {
              listenerHandle = handle;
            }
          })
          .catch(() => {
            // The Android plugin is registered in MainActivity; ignore missing bridge in previews.
          });
      } catch {
        // Ignore partial native bridge implementations.
      }
      return () => {
        disposed = true;
        if (listenerHandle) {
          void Promise.resolve(listenerHandle.remove()).catch(() => {});
        }
        runIdRef.current += 1;
        clearPendingStart();
        try {
          void Promise.resolve(NativeTts.stop()).catch(() => {});
        } catch {
          // Ignore bridge teardown races.
        }
      };
    }

    if (!("speechSynthesis" in window)) {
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
    runIdRef.current += 1;
    clearPendingStart();
    utteranceRef.current = null;

    if (isAndroidNative()) {
      try {
        void Promise.resolve(NativeTts.stop()).catch(() => {});
      } catch {
        // Ignore cancellation errors from the native bridge.
      }
      setSpeakingKey(null);
      return;
    }

    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSpeakingKey(null);
      return;
    }
    const synth = window.speechSynthesis;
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
      if (!trimmed || typeof window === "undefined") {
        return false;
      }

      const rate = clamp(options.rate ?? 1, 0.5, 1.4);
      const key = options.key ?? `speech:${trimmed.slice(0, 32)}`;

      if (isAndroidNative()) {
        const runId = runIdRef.current + 1;
        runIdRef.current = runId;
        clearPendingStart();
        setError(null);
        setSpeakingKey(key);
        try {
          void Promise.resolve(
            NativeTts.speak({
              text: trimmed,
              lang: options.lang,
              rate,
            }),
          )
            .then((result) => {
              if (runIdRef.current !== runId) {
                return;
              }
              if (!result || result.spoken === false) {
                setSpeakingKey(null);
                setError(nativeTtsErrorMessage(result?.reason));
                return;
              }
              const estimatedMs = Math.min(
                20000,
                Math.max(2500, Math.round((trimmed.length * 115) / rate)),
              );
              timerRef.current = window.setTimeout(() => {
                timerRef.current = null;
                if (runIdRef.current === runId) {
                  setSpeakingKey(null);
                }
              }, estimatedMs);
            })
            .catch(() => {
              if (runIdRef.current !== runId) {
                return;
              }
              setSpeakingKey(null);
              setError(
                "当前设备暂无可用语音朗读引擎，请在系统「文字转语音」设置中检查后重试。",
              );
            });
        } catch {
          setSpeakingKey(null);
          setError(
            "当前设备暂无可用语音朗读引擎，请在系统「文字转语音」设置中检查后重试。",
          );
          return false;
        }
        return true;
      }

      if (!("speechSynthesis" in window)) {
        return false;
      }

      const synth = window.speechSynthesis;
      if (!synth || typeof synth.speak !== "function") {
        return false;
      }
      const runId = runIdRef.current + 1;
      runIdRef.current = runId;
      clearPendingStart();
      setError(null);

      const utterance = new SpeechSynthesisUtterance(trimmed);
      utterance.lang = options.lang;
      utterance.rate = rate;
      utterance.pitch = 1;
      utterance.volume = 1;

      const voice = pickVoice(voices, options.lang);
      if (voice) {
        utterance.voice = voice;
      }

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

  return { supported, voices, speakingKey, speak, cancel, error, clearError };
}
