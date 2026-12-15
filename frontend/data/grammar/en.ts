import type { GrammarGuide } from "./types";
import { enModule1 } from "./en/module1";
import { enModule2 } from "./en/module2";
import { enModule3 } from "./en/module3";
import { enModule4 } from "./en/module4";
import { enModule5 } from "./en/module5";
import { enModule6 } from "./en/module6";
import { enModule7 } from "./en/module7";
import { enModule8 } from "./en/module8";

export const EN_GRAMMAR: GrammarGuide = {
  lang: "en",
  title: "英语语法精讲",
  subtitle: "把句子骨架说清楚，再用时间和语气补细节。",
  chapters: [
    enModule1,
    enModule2,
    enModule3,
    enModule4,
    enModule5,
    enModule6,
    enModule7,
    enModule8,
  ],
};
