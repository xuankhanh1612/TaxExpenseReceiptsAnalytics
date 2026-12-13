import React, { createContext, useContext, useEffect, useState } from "react";
import {
  type AppLanguage,
  LANGUAGE_STORAGE_KEY,
  TRANSLATIONS,
  type TranslationStrings,
  normalizeLanguage,
} from "../utils/i18n";

interface LanguageContextValue {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  t: TranslationStrings;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: "en",
  setLanguage: () => {},
  t: TRANSLATIONS.en,
});

function getInitialLanguage(): AppLanguage {
  if (typeof window === "undefined") return "en";
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "vi" || paramLang === "en") {
      return paramLang;
    }
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored) {
      return normalizeLanguage(stored);
    }
  } catch {
    // Ignore storage access failures
  }
  return "en";
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguageState] = useState<AppLanguage>(getInitialLanguage);

  const setLanguage = (next: AppLanguage) => {
    setLanguageState(next);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // Ignore storage access failures
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = TRANSLATIONS[language].documentTitle;
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: TRANSLATIONS[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useI18n(): LanguageContextValue {
  return useContext(LanguageContext);
}

interface LanguageToggleProps {
  theme?: "on-blue" | "on-white";
  className?: string;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  theme = "on-blue",
  className = "",
}) => {
  const { language, setLanguage, t } = useI18n();

  const containerBorder =
    theme === "on-blue" ? "border-white/40" : "border-[#006EFF]/35";
  const activeStyle =
    theme === "on-blue"
      ? "bg-white text-[#006EFF]"
      : "bg-[#006EFF] text-white";
  const inactiveStyle =
    theme === "on-blue"
      ? "bg-transparent text-white/85 hover:text-white hover:bg-white/10"
      : "bg-transparent text-[#006EFF]/80 hover:text-[#006EFF] hover:bg-[#006EFF]/8";

  return (
    <div
      role="group"
      aria-label={language === "vi" ? "Chọn ngôn ngữ" : "Select language"}
      className={`inline-flex items-center border ${containerBorder} shrink-0 select-none ${className}`}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setLanguage("vi");
        }}
        aria-label={t.toggleToViAria}
        aria-pressed={language === "vi"}
        className={`font-mono-badge px-2 py-1 text-[11px] leading-none cursor-pointer transition-colors duration-120 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${activeOrInactive(
          language === "vi",
          activeStyle,
          inactiveStyle
        )}`}
      >
        VI
      </button>
      <span
        aria-hidden="true"
        className={`w-[1px] h-3.5 ${
          theme === "on-blue" ? "bg-white/30" : "bg-[#006EFF]/25"
        }`}
      />
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setLanguage("en");
        }}
        aria-label={t.toggleToEnAria}
        aria-pressed={language === "en"}
        className={`font-mono-badge px-2 py-1 text-[11px] leading-none cursor-pointer transition-colors duration-120 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${activeOrInactive(
          language === "en",
          activeStyle,
          inactiveStyle
        )}`}
      >
        EN
      </button>
    </div>
  );
};

function activeOrInactive(
  isActive: boolean,
  activeStyle: string,
  inactiveStyle: string
): string {
  return isActive ? activeStyle : inactiveStyle;
}
