"use client";

import ExpertiseApproach from "@/components/expertise/ExpertiseApproach";
import ExpertiseCta from "@/components/expertise/ExpertiseCta";
import ExpertiseGrid from "@/components/expertise/ExpertiseGrid";
import ExpertiseIntro from "@/components/expertise/ExpertiseIntro";
import { useI18n } from "@/components/providers/LanguageProvider";
import "./expertise.css";

export default function ExpertiseSection() {
  const { t } = useI18n();

  return (
    <>
      <ExpertiseIntro />
      <section className="expertise-grid-section" aria-label="Expertise areas">
        <div className="container">
          <div className="expertise-grid-header">
            <h2 className="expertise-grid-title">{t.expertise.grid.title}</h2>
            <p className="expertise-grid-lead">{t.expertise.grid.lead}</p>
          </div>
          <ExpertiseGrid />
        </div>
      </section>
      <ExpertiseApproach />
      <ExpertiseCta />
    </>
  );
}
