"use client";

import { useI18n } from "@/components/providers/LanguageProvider";

export default function AboutCareerSummary() {
  const { t } = useI18n();
  const summary = t.about.summary;

  return (
    <section className="about-career" aria-labelledby="about-career-title">
      <div className="container">
        <div className="about-career-panel">
          <h2 id="about-career-title" className="about-career-title">
            {summary.title}
          </h2>
          <div className="about-career-copy">
            {summary.paragraphs.map((paragraph) => (
              <p key={paragraph} className="about-career-paragraph">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
