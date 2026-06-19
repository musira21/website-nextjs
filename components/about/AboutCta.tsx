"use client";

import Link from "next/link";
import { useI18n } from "@/components/providers/LanguageProvider";

export default function AboutCta() {
  const { t } = useI18n();
  const cta = t.about.cta;

  return (
    <section className="about-cta" aria-label="Explore portfolio">
      <div className="container">
        <div className="about-cta-panel">
          <div>
            <p className="about-cta-eyebrow mb-2">{cta.eyebrow}</p>
            <h2 className="about-cta-title mb-2">{cta.title}</h2>
            <p className="about-cta-text mb-0">{cta.text}</p>
          </div>
          <div className="about-cta-actions">
            <Link href="/projects" className="btn btn-primary rounded-pill px-4">
              <i className="bi bi-briefcase-fill me-2" aria-hidden="true" />
              {t.common.viewProjects}
            </Link>
            <Link href="/contact" className="btn btn-outline-dark rounded-pill px-4">
              <i className="bi bi-envelope-fill me-2" aria-hidden="true" />
              {t.common.contactMe}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
