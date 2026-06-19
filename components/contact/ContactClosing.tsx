"use client";

import { useI18n } from "@/components/providers/LanguageProvider";

export default function ContactClosing() {
  const { t } = useI18n();
  const closing = t.contact.closing;
  const mailtoHref = `mailto:${t.contact.email}?subject=${encodeURIComponent(t.contact.cta.subject)}&body=${t.contact.cta.body}`;

  return (
    <section className="contact-closing" aria-label="Email invitation">
      <div className="container">
        <div className="contact-closing-panel">
          <div>
            <p className="contact-closing-eyebrow mb-2">{closing.eyebrow}</p>
            <h2 className="contact-closing-title mb-2">{t.contact.intro.headline}</h2>
            <p className="contact-closing-text mb-0">{closing.text}</p>
          </div>
          <div className="contact-closing-actions">
            <a href={mailtoHref} className="btn btn-primary rounded-pill px-4">
              <i className="bi bi-envelope-fill me-2" aria-hidden="true" />
              {t.contact.cta.label}
            </a>
            <a href={`mailto:${t.contact.email}`} className="btn btn-outline-dark rounded-pill px-4">
              {t.contact.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
