"use client";

import { useI18n } from "@/components/providers/LanguageProvider";

export default function ExpertiseApproach() {
  const { t } = useI18n();
  const approach = t.expertise.approach;

  return (
    <section className="expertise-approach" aria-labelledby="expertise-approach-title">
      <div className="container">
        <div className="expertise-approach-header">
          <h2 id="expertise-approach-title" className="expertise-approach-title">
            {approach.title}
          </h2>
          <p className="expertise-approach-summary">{approach.summary}</p>
        </div>
        <div className="row g-4">
          {approach.steps.map((step, index) => (
            <div key={step.title} className="col-md-4">
              <article className="expertise-step-card">
                <div className="expertise-step-index">{index + 1}</div>
                <div className="expertise-step-icon" aria-hidden="true">
                  <i className={`bi ${step.icon}`} />
                </div>
                <h3 className="expertise-step-title">{step.title}</h3>
                <p className="expertise-step-text">{step.description}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
