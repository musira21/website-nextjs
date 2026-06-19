"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container, Navbar } from "react-bootstrap";
import { navItems, siteConfig } from "@/lib/site-config";

export default function SiteNavbar() {
  const pathname = usePathname();

  return (
    <Navbar expand="lg" className="border-bottom bg-body sticky-top">
      <Container>
        <Link href="/" className="navbar-brand fw-semibold">
          {siteConfig.name}
        </Link>
        <Navbar.Toggle aria-controls="site-navbar" />
        <Navbar.Collapse id="site-navbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {navItems.map((item) => (
              <li key={item.href} className="nav-item">
                <Link
                  href={item.href}
                  className={`nav-link${pathname === item.href ? " active" : ""}`}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
