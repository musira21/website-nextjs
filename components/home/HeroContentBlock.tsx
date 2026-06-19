"use client";

import Link from "next/link";
import { useI18n } from "@/components/providers/LanguageProvider";

export default function HeroContentBlock() {
  const { t } = useI18n();
  const hero = t.hero;

  return (
    <div className="hero-content hero-animate hero-animate-delay-2">
      <p className="hero-eyebrow">
        <i className="bi bi-patch-check-fill" aria-hidden="true" />
        {hero.eyebrow}
      </p>

      <h1 id="hero-title" className="hero-title">
        {hero.name}
      </h1>

      <div className="hero-roles">
        {hero.roles.map((role) => (
          <span key={role} className="hero-role-chip">
            {role}
          </span>
        ))}
      </div>

      <p className="hero-headline">{hero.headline}</p>
      <p className="hero-summary">{hero.summary}</p>
      <p className="hero-value">{hero.valueProposition}</p>

      <div className="hero-tag-row" aria-label="Core expertise areas">
        {hero.expertiseTags.map((tag) => (
          <span key={tag.label} className="hero-tag">
            <i className={`bi ${tag.icon}`} aria-hidden="true" />
            {tag.label}
          </span>
        ))}
      </div>

      <div className="hero-credentials" aria-label="Career highlights">
        {hero.credentials.map((item) => (
          <div key={item.label} className="hero-credential">
            <span className="hero-credential-value">{item.value}</span>
            <span className="hero-credential-label">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="hero-actions">
        <Link
          href="/projects"
          className="btn btn-primary btn-lg hero-cta rounded-pill px-4"
        >
          <i className="bi bi-briefcase-fill me-2" aria-hidden="true" />
          {t.common.viewProjects}
        </Link>
        <Link
          href="/contact"
          className="btn btn-outline-dark btn-lg hero-cta rounded-pill px-4"
        >
          <i className="bi bi-envelope-fill me-2" aria-hidden="true" />
          {t.common.contactMe}
        </Link>
      </div>
    </div>
  );
}
