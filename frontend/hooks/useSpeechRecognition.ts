"use client";

import { useCallback, useEffect, useRef, useState } from "react";

function mergeTranscript(finalText: string, interimText: string): string {
  return [finalText, interimText].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
}

function recognitionErrorMessage(code: string): string {
  switch (code) {
    case "not-allowed":
    case "service-not-allowed":
      return "麦克风权限被拒绝。请在浏览器允许麦克风，或使用键盘输入。";
    case "no-speech":
      return "没有听到语音，再按住麦克风说一次。";
    case "audio-capture":
      return "没有检测到可用麦克风，请检查设备设置。";
    case "network":
      return "浏览器语音识别网络异常，请稍后再试或使用键盘输入。";
    case "language-not-supported":
      return "当前浏览器不支持该语言的语音识别，请使用键盘输入。";
    default:
      return "语音识别暂时不可用，请改用键盘输入。";
  }
}

export function useSpeechRecognition(lang: string) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const finalRef = useRef("");
  const interimRef = useRef("");
  const transcriptRef = useRef("");

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    setSupported(Boolean(window.SpeechRecognition ?? window.webkitSpeechRecognition));
  }, []);

  const stop = useCallback(() => {
    const recognition = recognitionRef.current;
    if (recognition) {
      try {
        recognition.stop();
      } catch {
        // Some browsers throw if stop() is called before onstart.
      }
    }
    setListening(false);
  }, []);

  const reset = useCallback(() => {
    const recognition = recognitionRef.current;
    if (recognition) {
      try {
        recognition.abort();
      } catch {
        // Ignore stale recognisers.
      }
    }
    recognitionRef.current = null;
    finalRef.current = "";
    interimRef.current = "";
    transcriptRef.current = "";
    setTranscript("");
    setListening(false);
    setError(null);
  }, []);

  useEffect(() => {
    return () => {
      const recognition = recognitionRef.current;
      if (recognition) {
        try {
          recognition.abort();
        } catch {
          // Ignore teardown races.
        }
      }
    };
  }, []);

  useEffect(() => {
    const recognition = recognitionRef.current;
    if (recognition && listening) {
      try {
        recognition.abort();
      } catch {
        // Ignore.
      }
      recognitionRef.current = null;
      finalRef.current = "";
      interimRef.current = "";
      transcriptRef.current = "";
      setTranscript("");
      setListening(false);
    }
    // The language is intentionally the trigger here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const start = useCallback((): boolean => {
    if (typeof window === "undefined") {
      return false;
    }

    const Recognition =
      window.SpeechRecognition ?? window.webkitSpeechRecognition;
    if (!Recognition) {
      setSupported(false);
      setError("当前浏览器不支持原生语音识别，请使用键盘输入。");
      return false;
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore stale recognisers.
      }
    }

    const recognition = new Recognition();
    recognition.lang = lang;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    finalRef.current = "";
    interimRef.current = "";
    transcriptRef.current = "";
    setTranscript("");
    setError(null);

    recognition.onresult = (event) => {
      let finalText = finalRef.current;
      let interimText = "";

      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        const text = result[0]?.transcript?.trim() ?? "";
        if (!text) {
          continue;
        }
        if (result.isFinal) {
          finalText = mergeTranscript(finalText, text);
        } else {
          interimText = mergeTranscript(interimText, text);
        }
      }

      finalRef.current = finalText;
      interimRef.current = interimText;
      const combined = mergeTranscript(finalText, interimText);
      transcriptRef.current = combined;
      setTranscript(combined);
    };

    recognition.onerror = (event) => {
      if (event.error === "aborted") {
        return;
      }
      setError(recognitionErrorMessage(event.error));
      setListening(false);
    };

    recognition.onend = () => {
      if (recognitionRef.current === recognition) {
        recognitionRef.current = null;
      }
      setListening(false);
    };

    try {
      recognition.start();
    } catch {
      setError("无法启动麦克风，请检查浏览器权限后重试。");
      return false;
    }

    recognitionRef.current = recognition;
    setListening(true);
    return true;
  }, [lang]);

  const getTranscript = useCallback(() => transcriptRef.current, []);
  const clearError = useCallback(() => setError(null), []);

  return {
    supported,
    listening,
    transcript,
    error,
    start,
    stop,
    reset,
    getTranscript,
    clearError,
  };
}
