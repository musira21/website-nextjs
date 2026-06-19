"use client";

import Image from "next/image";
import { useI18n } from "@/components/providers/LanguageProvider";

export default function HeroProfile() {
  const { t } = useI18n();
  const hero = t.hero;

  return (
    <div className="hero-profile-wrap hero-animate hero-animate-delay-1">
      <div className="hero-profile-frame">
        <div className="hero-profile-glow" aria-hidden="true" />
        <div className="hero-profile-image-shell">
          <Image
            src={hero.profileImage}
            alt={hero.profileAlt}
            width={520}
            height={650}
            priority
            className="hero-profile-image"
            sizes="(max-width: 991px) 280px, 420px"
          />
        </div>
        <div className="hero-experience-badge">
          <i className="bi bi-award-fill" aria-hidden="true" />
          <span>{hero.experienceBadge}</span>
        </div>
      </div>
      <p className="hero-profile-caption text-body-secondary">{hero.profileCaption}</p>
    </div>
  );
}
