import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { localeMeta, supportedLocales, useI18n, type Locale } from "@/i18n";

const localeCodes: Record<Locale, string> = {
  en: "EN",
  de: "DE",
  fa: "FA",
};

export default function LanguageDropdown() {
  const { locale, setLocale, t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pendingFocusIndex = useRef<number | null>(null);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || pendingFocusIndex.current === null) return;

    optionRefs.current[pendingFocusIndex.current]?.focus();
    pendingFocusIndex.current = null;
  }, [isOpen]);

  const openAndFocus = (index: number) => {
    if (isOpen) {
      optionRefs.current[index]?.focus();
      return;
    }

    pendingFocusIndex.current = index;
    setIsOpen(true);
  };

  const handleTriggerKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openAndFocus(0);
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      openAndFocus(supportedLocales.length - 1);
    }
  };

  const handleOptionKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown") {
      nextIndex = (index + 1) % supportedLocales.length;
    } else if (event.key === "ArrowUp") {
      nextIndex =
        (index - 1 + supportedLocales.length) % supportedLocales.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = supportedLocales.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      optionRefs.current[nextIndex]?.focus();
    }
  };

  const selectLocale = (nextLocale: Locale) => {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", nextLocale);
    window.history.replaceState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );

    setLocale(nextLocale);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div className="language-dropdown" ref={rootRef}>
      <button
        ref={triggerRef}
        className="language-dropdown__trigger"
        type="button"
        aria-label={`${t("language.selectorLabel")}: ${localeMeta[locale].label}`}
        aria-haspopup="menu"
        aria-controls={menuId}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={handleTriggerKeyDown}
      >
        <span>{localeCodes[locale]}</span>
        <svg
          className="language-dropdown__chevron"
          viewBox="0 0 12 12"
          aria-hidden="true"
        >
          <path d="m2.5 4.5 3.5 3 3.5-3" />
        </svg>
      </button>

      <div
        id={menuId}
        className="language-dropdown__menu"
        role="menu"
        aria-hidden={!isOpen}
        data-open={isOpen}
      >
        {supportedLocales.map((optionLocale, index) => {
          const isSelected = locale === optionLocale;

          return (
            <button
              key={optionLocale}
              ref={(element) => {
                optionRefs.current[index] = element;
              }}
              className="language-dropdown__option"
              type="button"
              role="menuitemradio"
              aria-checked={isSelected}
              tabIndex={isOpen ? 0 : -1}
              onClick={() => selectLocale(optionLocale)}
              onKeyDown={(event) => handleOptionKeyDown(event, index)}
            >
              <span className="language-dropdown__code">
                {localeCodes[optionLocale]}
              </span>
              <span
                className="language-dropdown__label"
                lang={optionLocale}
                dir={localeMeta[optionLocale].direction}
              >
                {localeMeta[optionLocale].label}
              </span>
              <span
                className="language-dropdown__selected-dot"
                aria-hidden="true"
                data-visible={isSelected}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
