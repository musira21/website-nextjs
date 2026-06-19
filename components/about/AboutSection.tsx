"use client";

import AboutCareerSummary from "@/components/about/AboutCareerSummary";
import AboutCta from "@/components/about/AboutCta";
import AboutIntro from "@/components/about/AboutIntro";
import AboutPillars from "@/components/about/AboutPillars";
import StatsCounter from "@/components/about/StatsCounter";
import { useI18n } from "@/components/providers/LanguageProvider";
import "./about.css";

export default function AboutSection() {
  const { t } = useI18n();

  return (
    <>
      <AboutIntro />
      <section className="about-stats-section" aria-label="Career statistics">
        <div className="container">
          <div className="about-stats-header">
            <h2 className="about-stats-title">{t.about.stats.title}</h2>
            <p className="about-stats-lead">{t.about.stats.lead}</p>
          </div>
          <StatsCounter />
        </div>
      </section>
      <AboutCareerSummary />
      <AboutPillars />
      <AboutCta />
    </>
  );
}
