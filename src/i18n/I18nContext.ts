import { createContext } from "react";
import type { Locale } from "./config";
import type { MessageKey } from "./locales/en";

export interface I18nContextValue {
  locale: Locale;
  direction: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey) => string;
}

export const I18nContext = createContext<I18nContextValue | null>(null);
