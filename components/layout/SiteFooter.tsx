"use client";

import Link from "next/link";
import { Container } from "react-bootstrap";
import { useI18n } from "@/components/providers/LanguageProvider";

const navHrefs = [
  { href: "/", key: "home" as const },
  { href: "/expertise", key: "expertise" as const },
  { href: "/projects", key: "projects" as const },
  { href: "/about", key: "about" as const },
  { href: "/contact", key: "contact" as const },
];

export default function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="border-top bg-body-tertiary mt-auto py-4">
      <Container className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
        <div className="text-body-secondary small">
          © {new Date().getFullYear()} {t.site.name}. {t.site.tagline}
        </div>
        <nav className="d-flex flex-wrap gap-3 small">
          {navHrefs.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-secondary text-decoration-none"
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
