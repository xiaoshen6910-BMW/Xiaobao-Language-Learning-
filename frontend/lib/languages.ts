import type { Lang } from "@/lib/types";

export interface WeekTheme {
  native: string;
  zh: string;
}

export interface LanguageMeta {
  code: Lang;
  label: string;
  native: string;
  short: string;
  speechLocale: string;
  accent: string;
  accentRgb: string;
  accentAlt: string;
  lightAccent: string;
  lightAccentRgb: string;
  lightAccentAlt: string;
  weekThemes: WeekTheme[];
}

export const LANGUAGE_META: Record<Lang, LanguageMeta> = {
  ko: {
    code: "ko",
    label: "韩语",
    native: "한국어",
    short: "KO",
    speechLocale: "ko-KR",
    accent: "#ff9a86",
    accentRgb: "255, 154, 134",
    accentAlt: "#ffd18a",
    lightAccent: "#b8402f",
    lightAccentRgb: "184, 64, 47",
    lightAccentAlt: "#9a6700",
    weekThemes: [
      { native: "첫 만남", zh: "破冰与自我介绍" },
      { native: "숫자와 시간", zh: "数字、时间与求助" },
      { native: "길 찾기", zh: "交通与问路" },
      { native: "편의점과 마트", zh: "便利店与超市" },
      { native: "카페와 식당", zh: "咖啡店与餐厅" },
      { native: "숙소", zh: "酒店与住宿" },
      { native: "건강", zh: "医疗与身体" },
      { native: "쇼핑과 서비스", zh: "购物与服务" },
      { native: "사교", zh: "社交与邀约" },
      { native: "생활 행정", zh: "银行、邮局与租房" },
      { native: "직장과 비상", zh: "轻职场与应急" },
      { native: "마지막 미션", zh: "90 天综合实战" },
    ],
  },
  en: {
    code: "en",
    label: "英语",
    native: "English",
    short: "EN",
    speechLocale: "en-US",
    accent: "#66e4c4",
    accentRgb: "102, 228, 196",
    accentAlt: "#8ab8ff",
    lightAccent: "#0f766e",
    lightAccentRgb: "15, 118, 110",
    lightAccentAlt: "#1d4ed8",
    weekThemes: [
      { native: "First Encounters", zh: "破冰与自我介绍" },
      { native: "Numbers & Time", zh: "数字、时间与求助" },
      { native: "Getting Around", zh: "交通与问路" },
      { native: "Convenience & Groceries", zh: "便利店与超市" },
      { native: "Cafés & Restaurants", zh: "咖啡店与餐厅" },
      { native: "Accommodation", zh: "酒店与住宿" },
      { native: "Health", zh: "医疗与身体" },
      { native: "Shopping & Services", zh: "购物与服务" },
      { native: "Socializing", zh: "社交与邀约" },
      { native: "Everyday Admin", zh: "银行、邮局与租房" },
      { native: "Work & Emergencies", zh: "轻职场与应急" },
      { native: "Final Missions", zh: "90 天综合实战" },
    ],
  },
};

export function languageLabel(lang: Lang): string {
  return LANGUAGE_META[lang].native;
}
