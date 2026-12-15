import type { GrammarGuide } from "./types";
import { koModule1 } from "./ko/module1";
import { koModule2 } from "./ko/module2";
import { koModule3 } from "./ko/module3";
import { koModule4 } from "./ko/module4";
import { koModule5 } from "./ko/module5";
import { koModule6 } from "./ko/module6";
import { koModule7 } from "./ko/module7";
import { koModule8 } from "./ko/module8";

export const KO_GRAMMAR: GrammarGuide = {
  lang: "ko",
  title: "韩语语法精讲",
  subtitle: "不背术语，先知道一句话为什么这么说。",
  chapters: [
    koModule1,
    koModule2,
    koModule3,
    koModule4,
    koModule5,
    koModule6,
    koModule7,
    koModule8,
  ],
};
