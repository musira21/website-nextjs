"use client";

import { useI18n } from "@/components/providers/LanguageProvider";
import { ContactQuickLinks } from "@/components/contact/ContactIntro";

export default function ContactEngagement() {
  const { t } = useI18n();
  const engagement = t.contact.engagement;

  return (
    <section className="contact-engagement" aria-labelledby="contact-engagement-title">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <h2 id="contact-engagement-title" className="contact-engagement-title">
              {engagement.title}
            </h2>
            <p className="contact-engagement-lead">{engagement.lead}</p>
            <ContactQuickLinks />
          </div>
          <div className="col-lg-8">
            <div className="row g-4">
              {engagement.items.map((item) => (
                <div key={item.title} className="col-md-4">
                  <article className="contact-topic-card">
                    <div className="contact-topic-icon" aria-hidden="true">
                      <i className={`bi ${item.icon}`} />
                    </div>
                    <h3 className="contact-topic-title">{item.title}</h3>
                    <p className="contact-topic-text">{item.description}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
