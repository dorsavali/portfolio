import de from "./locales/de";
import en from "./locales/en";
import fa from "./locales/fa";

export const supportedLocales = ["en", "de", "fa"] as const;

export type Locale = (typeof supportedLocales)[number];
export type TextDirection = "ltr" | "rtl";

export const defaultLocale: Locale = "en";

export const localeMeta: Record<
  Locale,
  { direction: TextDirection; label: string }
> = {
  en: { direction: "ltr", label: "English" },
  de: { direction: "ltr", label: "Deutsch" },
  fa: { direction: "rtl", label: "فارسی" },
};

export const messages = { en, de, fa };

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" &&
    supportedLocales.includes(value as Locale)
  );
}
