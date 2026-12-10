interface BrowserSpeechRecognitionEvent extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultList;
}

interface BrowserSpeechRecognitionErrorEvent extends Event {
  readonly error: string;
  readonly message: string;
}

interface BrowserSpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  maxAlternatives: number;
  onend: ((this: BrowserSpeechRecognition, event: Event) => void) | null;
  onerror:
    | ((this: BrowserSpeechRecognition, event: BrowserSpeechRecognitionErrorEvent) => void)
    | null;
  onresult:
    | ((this: BrowserSpeechRecognition, event: BrowserSpeechRecognitionEvent) => void)
    | null;
  onstart: ((this: BrowserSpeechRecognition, event: Event) => void) | null;
  abort(): void;
  start(): void;
  stop(): void;
}

interface BrowserSpeechRecognitionConstructor {
  new (): BrowserSpeechRecognition;
}

interface Window {
  SpeechRecognition?: BrowserSpeechRecognitionConstructor;
  webkitSpeechRecognition?: BrowserSpeechRecognitionConstructor;
}
