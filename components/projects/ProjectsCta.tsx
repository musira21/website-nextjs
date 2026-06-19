"use client";

import Link from "next/link";
import { useI18n } from "@/components/providers/LanguageProvider";

export default function ProjectsCta() {
  const { t } = useI18n();
  const cta = t.projects.cta;

  return (
    <section className="projects-cta" aria-label="Project inquiry">
      <div className="container">
        <div className="projects-cta-panel">
          <div>
            <p className="projects-cta-eyebrow mb-2">{cta.eyebrow}</p>
            <h2 className="projects-cta-title mb-2">{cta.title}</h2>
            <p className="projects-cta-text mb-0">{cta.text}</p>
          </div>
          <div className="projects-cta-actions">
            <Link href="/contact" className="btn btn-primary rounded-pill px-4">
              <i className="bi bi-envelope-fill me-2" aria-hidden="true" />
              {t.common.contactMe}
            </Link>
            <Link href="/expertise" className="btn btn-outline-dark rounded-pill px-4">
              <i className="bi bi-stars me-2" aria-hidden="true" />
              {t.common.viewExpertise}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
