"use client";

import Link from "next/link";
import { useI18n } from "@/components/providers/LanguageProvider";
import type { Dictionary } from "@/lib/i18n/types";

type ContactChannel = Dictionary["contact"]["channels"][number];

export default function ContactIntro() {
  const { t } = useI18n();
  const intro = t.contact.intro;
  const mailtoHref = `mailto:${t.contact.email}?subject=${encodeURIComponent(t.contact.cta.subject)}&body=${t.contact.cta.body}`;

  return (
    <section className="contact-intro">
      <div className="container">
        <div className="row g-5 align-items-start">
          <div className="col-lg-6">
            <p className="contact-eyebrow">
              <i className="bi bi-chat-dots-fill" aria-hidden="true" />
              {intro.eyebrow}
            </p>
            <h1 className="contact-title">{intro.title}</h1>
            <p className="contact-headline">{intro.headline}</p>
            <p className="contact-summary">{intro.summary}</p>
            <a href={mailtoHref} className="btn btn-primary btn-lg contact-primary-cta rounded-pill px-4">
              <i className="bi bi-send-fill me-2" aria-hidden="true" />
              {t.contact.cta.label}
            </a>
            <p className="contact-response-note">{intro.responseNote}</p>
          </div>

          <div className="col-lg-6">
            <div className="contact-channel-stack" aria-label="Contact channels">
              {t.contact.channels.map((channel) => (
                <ContactChannelCard key={channel.id} channel={channel} email={t.contact.email} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type ContactChannelCardProps = {
  channel: ContactChannel;
  email: string;
};

function ContactChannelCard({ channel, email }: ContactChannelCardProps) {
  const href =
    channel.id === "email" ? `mailto:${email}` : channel.id === "github" || channel.id === "linkedin" ? "" : "";

  const content = (
    <>
      <div className="contact-channel-icon" aria-hidden="true">
        <i className={`bi ${channel.icon}`} />
      </div>
      <div>
        <p className="contact-channel-label">{channel.label}</p>
        <p className="contact-channel-display">
          {channel.id === "email" ? email : channel.display}
        </p>
        <p className="contact-channel-description">{channel.description}</p>
      </div>
      {href ? (
        <span className="contact-channel-arrow" aria-hidden="true">
          <i className="bi bi-arrow-up-right" />
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <a href={href} className={`contact-channel-card contact-channel-card--${channel.id}`}>
        {content}
      </a>
    );
  }

  return (
    <div className={`contact-channel-card contact-channel-card--${channel.id} is-static`}>
      {content}
    </div>
  );
}

export function ContactQuickLinks() {
  const { t } = useI18n();

  return (
    <div className="contact-quick-links">
      <p className="contact-quick-links-label">{t.contact.engagement.beforeYouWrite}</p>
      <div className="d-flex flex-wrap gap-2">
        <Link href="/projects" className="contact-quick-link">
          {t.common.viewProjects}
        </Link>
        <Link href="/expertise" className="contact-quick-link">
          {t.common.viewExpertise}
        </Link>
        <Link href="/about" className="contact-quick-link">
          {t.common.viewAbout}
        </Link>
      </div>
    </div>
  );
}
