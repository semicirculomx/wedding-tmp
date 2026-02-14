import {
  The_Total_ExperienceFaq,
  The_Wedding_DayFaq,
  The_Wedding_EssenceFaq,
  TrainingFaq,
  Wedding_CoachingFaq,
  Wedding_MentoringFaq,
} from "tina/__generated__/types";

export type FaqSection =
  | TrainingFaq
  | The_Wedding_DayFaq
  | Wedding_CoachingFaq
  | Wedding_MentoringFaq
  | The_Wedding_EssenceFaq
  | The_Total_ExperienceFaq;
