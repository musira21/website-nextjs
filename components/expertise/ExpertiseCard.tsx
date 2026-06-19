"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n/types";

type ExpertiseItem = Dictionary["expertise"]["items"][number];

type ExpertiseCardProps = {
  item: ExpertiseItem;
};

export default function ExpertiseCard({ item }: ExpertiseCardProps) {
  const [expanded, setExpanded] = useState(false);
  const panelId = `expertise-panel-${item.id}`;

  return (
    <article
      className={`expertise-card expertise-card--${item.accent}${expanded ? " is-expanded" : ""}`}
    >
      <button
        type="button"
        className="expertise-card-toggle"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((prev) => !prev)}
      >
        <div className="expertise-card-icon" aria-hidden="true">
          <i className={`bi ${item.icon}`} />
        </div>
        <div className="expertise-card-heading">
          <h3 className="expertise-card-title">{item.title}</h3>
          <p className="expertise-card-subtitle">{item.subtitle}</p>
        </div>
        <span className="expertise-card-chevron" aria-hidden="true">
          <i className={`bi ${expanded ? "bi-chevron-up" : "bi-chevron-down"}`} />
        </span>
      </button>

      <div
        id={panelId}
        className={`expertise-card-panel${expanded ? " is-open" : ""}`}
        hidden={!expanded}
      >
        <p className="expertise-card-description">{item.description}</p>
        <ul className="expertise-card-highlights">
          {item.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
