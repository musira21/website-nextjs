"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useI18n } from "@/components/providers/LanguageProvider";

const pageTitleKeys = {
  "/": "homeTitle",
  "/expertise": "expertiseTitle",
  "/projects": "projectsTitle",
  "/about": "aboutTitle",
  "/contact": "contactTitle",
} as const;

export default function DocumentTitleSync() {
  const { locale, t } = useI18n();
  const pathname = usePathname();

  useEffect(() => {
    const key = pageTitleKeys[pathname as keyof typeof pageTitleKeys];
    if (!key) {
      return;
    }

    document.title =
      key === "homeTitle"
        ? t.metadata.homeTitle
        : `${t.metadata[key]} | ${t.site.name}`;
  }, [locale, pathname, t]);

  return null;
}
