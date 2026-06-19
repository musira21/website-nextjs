"use client";

import { useI18n } from "@/components/providers/LanguageProvider";

export default function ExpertiseIntro() {
  const { t } = useI18n();
  const intro = t.expertise.intro;

  return (
    <section className="expertise-intro">
      <div className="container">
        <p className="expertise-eyebrow">
          <i className="bi bi-stars" aria-hidden="true" />
          {intro.eyebrow}
        </p>
        <div className="row g-4 align-items-end">
          <div className="col-lg-7">
            <h1 className="expertise-title">{intro.title}</h1>
            <p className="expertise-headline">{intro.headline}</p>
          </div>
          <div className="col-lg-5">
            <p className="expertise-summary">{intro.summary}</p>
          </div>
        </div>
        <div className="expertise-focus-row" aria-label="Engagement focus areas">
          {intro.focusAreas.map((area) => (
            <span key={area} className="expertise-focus-chip">
              <i className="bi bi-check2-circle" aria-hidden="true" />
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
