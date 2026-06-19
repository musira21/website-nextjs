"use client";

import Link from "next/link";
import { useI18n } from "@/components/providers/LanguageProvider";

export default function ExpertiseCta() {
  const { t } = useI18n();
  const cta = t.expertise.cta;

  return (
    <section className="expertise-cta" aria-label="Next steps">
      <div className="container">
        <div className="expertise-cta-panel">
          <div>
            <p className="expertise-cta-eyebrow mb-2">{cta.eyebrow}</p>
            <h2 className="expertise-cta-title mb-2">{cta.title}</h2>
            <p className="expertise-cta-text mb-0">{cta.text}</p>
          </div>
          <div className="expertise-cta-actions">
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
