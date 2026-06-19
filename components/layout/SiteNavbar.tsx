"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container, Navbar } from "react-bootstrap";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { useI18n } from "@/components/providers/LanguageProvider";

const navHrefs = [
  { href: "/", key: "home" as const },
  { href: "/expertise", key: "expertise" as const },
  { href: "/projects", key: "projects" as const },
  { href: "/about", key: "about" as const },
  { href: "/contact", key: "contact" as const },
];

export default function SiteNavbar() {
  const pathname = usePathname();
  const { t } = useI18n();

  return (
    <Navbar expand="lg" className="border-bottom bg-body sticky-top">
      <Container>
        <Link href="/" className="navbar-brand fw-semibold">
          {t.site.name}
        </Link>
        <Navbar.Toggle aria-controls="site-navbar" />
        <Navbar.Collapse id="site-navbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
            {navHrefs.map((item) => (
              <li key={item.href} className="nav-item">
                <Link
                  href={item.href}
                  className={`nav-link${pathname === item.href ? " active" : ""}`}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
            <li className="nav-item ms-lg-2">
              <LanguageSwitcher />
            </li>
          </ul>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
