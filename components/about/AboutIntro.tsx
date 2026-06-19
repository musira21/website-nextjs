"use client";

import { useI18n } from "@/components/providers/LanguageProvider";

export default function AboutIntro() {
  const { t } = useI18n();
  const intro = t.about.intro;

  return (
    <section className="about-intro">
      <div className="container">
        <p className="about-eyebrow">
          <i className="bi bi-bar-chart-line-fill" aria-hidden="true" />
          {intro.eyebrow}
        </p>
        <div className="row g-4 align-items-end">
          <div className="col-lg-7">
            <h1 className="about-title">{intro.title}</h1>
            <p className="about-headline">{intro.headline}</p>
          </div>
          <div className="col-lg-5">
            <p className="about-summary">{intro.summary}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
