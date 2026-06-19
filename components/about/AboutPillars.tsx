"use client";

import { useI18n } from "@/components/providers/LanguageProvider";

export default function AboutPillars() {
  const { t } = useI18n();
  const pillars = t.about.pillars;

  return (
    <section className="about-pillars" aria-labelledby="about-pillars-title">
      <div className="container">
        <h2 id="about-pillars-title" className="about-pillars-title">
          {pillars.title}
        </h2>
        <div className="row g-4">
          {pillars.items.map((item) => (
            <div key={item.title} className="col-md-4">
              <article className="about-pillar-card">
                <div className="about-pillar-icon" aria-hidden="true">
                  <i className={`bi ${item.icon}`} />
                </div>
                <h3 className="about-pillar-heading">{item.title}</h3>
                <p className="about-pillar-text">{item.description}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
