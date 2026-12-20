import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  defaultLocale,
  isLocale,
  localeMeta,
  messages,
  type Locale,
} from "./config";
import { I18nContext, type I18nContextValue } from "./I18nContext";

const STORAGE_KEY = "portfolio-locale";

function getInitialLocale(): Locale {
  if (typeof window === "undefined") return defaultLocale;

  const requestedLocale = new URLSearchParams(window.location.search).get(
    "lang",
  );
  if (isLocale(requestedLocale)) return requestedLocale;

  const storedLocale = window.localStorage.getItem(STORAGE_KEY);
  return isLocale(storedLocale) ? storedLocale : defaultLocale;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const direction = localeMeta[locale].direction;

  useEffect(() => {
    const root = document.documentElement;

    root.lang = locale;
    root.dir = direction;
    root.dataset.locale = locale;
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [direction, locale]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      direction,
      setLocale,
      t: (key) => messages[locale][key],
    }),
    [direction, locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
