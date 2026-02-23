import type { SignLanguage } from "../model/SignModel";
import { Languages } from "./languages";

export const bisindoData: SignLanguage[] = Array.from(
  { length: 26 },
  (_, i) => {
    const letter = String.fromCharCode(65 + i);
    return {
      id: letter,
      name: letter,
      imageUrl: `/signs/${Languages.BISINDO}/${letter}-Bisindo.jpg`,
      languages: Languages.BISINDO,
    };
  }
);