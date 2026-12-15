export type Lang = "ko" | "en";

export interface WarmupPhrase {
  target: string;
  phonetic_hint: string;
  meaning_zh: string;
}

export interface Scenario {
  id: string;
  week: number;
  title: string;
  goal: string;
  ai_role: string;
  setting: string;
  warmup_phrases: Record<Lang, WarmupPhrase[]>;
}

export interface ScenarioFile {
  version: number;
  total_weeks: number;
  total_days: number;
  scenarios: Scenario[];
}

export interface ReadingHighlight {
  word: string;
  phonetic_hint: string;
  meaning_zh: string;
}

export interface Correction {
  has_error: boolean;
  user_intent_zh: string;
  natural_expression: string;
  tip_zh: string;
}

export interface NewVocab {
  term: string;
  meaning_zh: string;
  example_sentence: string;
}

export interface ChatTurnResponse {
  reply_target: string;
  reply_zh: string;
  correction: Correction;
  reading_highlights: ReadingHighlight[];
  next_prompt_hint_zh: string;
  suggested_reply_target: string;
  suggested_reply_zh: string;
  scenario_completed: boolean;
  completion_summary_zh: string;
  new_vocab_extracted: NewVocab[];
  lang: Lang;
  scenario_id: string;
  scenario_title: string;
  current_week: number;
  input_mode: "text" | "voice" | "opening";
  user_text: string;
  stt_provider: string | null;
  stt_detected_language: string | null;
}

export interface ChatHistoryItem {
  role: "user" | "assistant";
  content: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  translation?: string;
  correction?: Correction;
  highlights?: ReadingHighlight[];
  hint?: string;
  suggestedReplyTarget?: string;
  suggestedReplyZh?: string;
  scenarioCompleted?: boolean;
  completionSummaryZh?: string;
  newVocab?: NewVocab[];
  inputMode?: "text" | "voice";
  createdAt: number;
}

export interface DueVocabItem {
  id: number;
  lang: Lang;
  term: string;
  phonetic_hint: string | null;
  meaning_zh: string;
  example_sentence: string | null;
  stability: number;
  difficulty: number;
  next_review_at: string;
  created_at: string | null;
}

export interface DueVocabResponse {
  lang: Lang;
  as_of: string;
  count: number;
  items: DueVocabItem[];
}

export type ReviewAction = "again" | "remember";

export interface VocabReviewResponse {
  lang: Lang;
  item_id: number;
  action: ReviewAction;
  stability: number;
  difficulty: number;
  next_review_at: string;
  removed_from_due: boolean;
}

export interface VocabAddResponse {
  lang: Lang;
  item_id: number;
  term: string;
  added: boolean;
  already_exists: boolean;
  next_review_at: string;
}

export type VocabMasteryStatus = "learning" | "mastered";

export interface VocabMasterResponse {
  lang: Lang;
  item_id: number;
  term: string;
  mastered: boolean;
  already_existed: boolean;
  next_review_at: string;
}

export interface VocabTermStatus {
  term: string;
  status: VocabMasteryStatus;
}

export interface VocabTermsResponse {
  lang: Lang;
  count: number;
  terms: string[];
  items: VocabTermStatus[];
}

export interface GeneratedGrammarQuestion {
  id: string;
  prompt: string;
  stem: string;
  options: string[];
  answer: number;
  explanation: string;
  review_term: string;
  review_meaning_zh: string;
}

export interface GrammarPracticeResponse {
  lang: Lang;
  questions: GeneratedGrammarQuestion[];
}

export interface ScenarioCatalogResponse {
  lang: Lang;
  total_weeks: number;
  total_days: number;
  count: number;
  scenarios: (Omit<Scenario, "warmup_phrases"> & {
    warmup_phrases: WarmupPhrase[];
  })[];
}

export interface ProgressResponse {
  lang: Lang;
  current_week: number;
  completed_scenarios: string[];
  streak_days: number;
  updated_at?: string | null;
}

export type RescueTone = "continue" | "goodbye";

export interface RescueSuggestion {
  target: string;
  meaning_zh: string;
  tone: RescueTone;
}

export interface RescueResponse {
  suggestions: RescueSuggestion[];
}

