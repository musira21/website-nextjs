"use client";

import Link from "next/link";
import { useI18n } from "@/components/providers/LanguageProvider";

export default function HeroQuickNav() {
  const { t } = useI18n();
  const hero = t.hero;

  return (
    <section
      className="hero-quick-nav hero-animate hero-animate-delay-3"
      aria-label="Explore portfolio sections"
    >
      <div className="container">
        <div className="hero-quick-nav-header">
          <p className="hero-quick-nav-eyebrow mb-0">{hero.quickNavEyebrow}</p>
          <h2 className="hero-quick-nav-title mb-0">{hero.quickNavTitle}</h2>
        </div>
        <div className="row g-4">
          {hero.quickLinks.map((link) => (
            <div key={link.href} className="col-md-4">
              <Link
                href={link.href}
                className={`hero-quick-card hero-quick-card--${link.accent}`}
              >
                <div className="hero-quick-card-icon">
                  <i className={`bi ${link.icon}`} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="hero-quick-card-title">{link.title}</h3>
                  <p className="hero-quick-card-text">{link.description}</p>
                  <span className="hero-quick-card-link">
                    {t.common.learnMore}
                    <i className="bi bi-arrow-right-short" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
