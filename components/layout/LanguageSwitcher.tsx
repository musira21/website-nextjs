"use client";

import type { Locale } from "@/lib/i18n/types";
import { useI18n } from "@/components/providers/LanguageProvider";

type LanguageSwitcherProps = {
  className?: string;
};

export default function LanguageSwitcher({ className = "" }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useI18n();

  const handleChange = (nextLocale: Locale) => {
    if (nextLocale !== locale) {
      setLocale(nextLocale);
    }
  };

  return (
    <div
      className={`language-switcher ${className}`.trim()}
      role="group"
      aria-label={t.language.label}
    >
      <button
        type="button"
        className={`language-switcher-btn${locale === "en" ? " is-active" : ""}`}
        aria-pressed={locale === "en"}
        onClick={() => handleChange("en")}
      >
        {t.language.en}
      </button>
      <button
        type="button"
        className={`language-switcher-btn${locale === "ko" ? " is-active" : ""}`}
        aria-pressed={locale === "ko"}
        onClick={() => handleChange("ko")}
      >
        {t.language.ko}
      </button>
    </div>
  );
}
