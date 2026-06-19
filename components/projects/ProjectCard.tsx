"use client";

import { useState } from "react";
import { useI18n } from "@/components/providers/LanguageProvider";
import type { Dictionary } from "@/lib/i18n/types";

type ProjectItem = Dictionary["projects"]["items"][number];

type ProjectCardProps = {
  item: ProjectItem;
  index: number;
};

export default function ProjectCard({ item, index }: ProjectCardProps) {
  const { t } = useI18n();
  const [expanded, setExpanded] = useState(false);
  const panelId = `project-panel-${item.id}`;

  return (
    <article
      className={`project-card project-card--${item.accent}${expanded ? " is-expanded" : ""}`}
    >
      <div className="project-card-top">
        <div className="project-card-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </div>
        <div className="project-card-icon" aria-hidden="true">
          <i className={`bi ${item.icon}`} />
        </div>
        <div className="project-card-meta">
          <span className="project-card-domain">{item.domain}</span>
          <h3 className="project-card-title">{item.title}</h3>
          <p className="project-card-subtitle">{item.subtitle}</p>
        </div>
      </div>

      <div className="project-card-body">
        <div className="project-card-facts">
          <div className="project-fact">
            <span className="project-fact-label">{t.common.role}</span>
            <span className="project-fact-value">{item.role}</span>
          </div>
          <div className="project-fact">
            <span className="project-fact-label">{t.common.scope}</span>
            <span className="project-fact-value">{item.summary}</span>
          </div>
          <div className="project-fact project-fact--outcome">
            <span className="project-fact-label">{t.common.outcome}</span>
            <span className="project-fact-value">
              <i className="bi bi-check-circle-fill me-1" aria-hidden="true" />
              {item.outcome}
            </span>
          </div>
        </div>

        <button
          type="button"
          className="project-card-toggle"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? t.common.hideProgramDetails : t.common.viewProgramDetails}
          <i
            className={`bi ${expanded ? "bi-chevron-up" : "bi-chevron-down"}`}
            aria-hidden="true"
          />
        </button>

        <div
          id={panelId}
          className={`project-card-panel${expanded ? " is-open" : ""}`}
          hidden={!expanded}
        >
          <div className="row g-4">
            <div className="col-md-6">
              <h4 className="project-panel-heading">{t.common.programScope}</h4>
              <ul className="project-panel-list">
                {item.scope.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </div>
            <div className="col-md-6">
              <h4 className="project-panel-heading">{t.common.keyDeliverables}</h4>
              <ul className="project-panel-list">
                {item.deliverables.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
