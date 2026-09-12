export const locales = ["en", "ko", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, string> = {
  en: "EN",
  ko: "한국어",
  ru: "RU",
};

export const localeNames: Record<Locale, string> = {
  en: "English",
  ko: "Korean",
  ru: "Russian",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export type Dictionary = typeof import("../dictionaries/en.json");

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("../dictionaries/en.json").then((m) => m.default),
  ko: () => import("../dictionaries/ko.json").then((m) => m.default),
  ru: () => import("../dictionaries/ru.json").then((m) => m.default),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}
