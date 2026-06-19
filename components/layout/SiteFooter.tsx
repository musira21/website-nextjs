import Link from "next/link";
import { Container } from "react-bootstrap";
import { navItems, siteConfig } from "@/lib/site-config";

export default function SiteFooter() {
  return (
    <footer className="border-top bg-body-tertiary mt-auto py-4">
      <Container className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
        <div className="text-body-secondary small">
          © {new Date().getFullYear()} {siteConfig.name}. {siteConfig.tagline}
        </div>
        <nav className="d-flex flex-wrap gap-3 small">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="link-secondary text-decoration-none"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
