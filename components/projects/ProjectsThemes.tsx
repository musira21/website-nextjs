"use client";

import { useI18n } from "@/components/providers/LanguageProvider";

export default function ProjectsThemes() {
  const { t } = useI18n();
  const themes = t.projects.themes;

  return (
    <section className="projects-themes" aria-labelledby="projects-themes-title">
      <div className="container">
        <div className="projects-themes-header">
          <h2 id="projects-themes-title" className="projects-themes-title">
            {themes.title}
          </h2>
          <p className="projects-themes-summary">{themes.summary}</p>
        </div>
        <div className="row g-4">
          {themes.items.map((theme) => (
            <div key={theme.title} className="col-md-4">
              <article className="projects-theme-card">
                <div className="projects-theme-icon" aria-hidden="true">
                  <i className={`bi ${theme.icon}`} />
                </div>
                <h3 className="projects-theme-title">{theme.title}</h3>
                <p className="projects-theme-text">{theme.description}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
