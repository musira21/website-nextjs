"use client";

import { useI18n } from "@/components/providers/LanguageProvider";

export default function ProjectsIntro() {
  const { t } = useI18n();
  const intro = t.projects.intro;

  return (
    <section className="projects-intro">
      <div className="container">
        <p className="projects-eyebrow">
          <i className="bi bi-briefcase-fill" aria-hidden="true" />
          {intro.eyebrow}
        </p>
        <div className="row g-4 align-items-end">
          <div className="col-lg-7">
            <h1 className="projects-title">{intro.title}</h1>
            <p className="projects-headline">{intro.headline}</p>
          </div>
          <div className="col-lg-5">
            <p className="projects-summary">{intro.summary}</p>
          </div>
        </div>
        <div className="projects-metrics" aria-label="Project portfolio highlights">
          {intro.metrics.map((metric) => (
            <div key={metric.label} className="projects-metric">
              <span className="projects-metric-value">{metric.value}</span>
              <span className="projects-metric-label">{metric.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
