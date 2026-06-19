export const siteConfig = {
  name: "Kim Jang Whan",
  tagline: "IT Project Manager & Smart Factory Consultant",
} as const;

export const navItems = [
  { href: "/", labelKey: "home" as const },
  { href: "/expertise", labelKey: "expertise" as const },
  { href: "/projects", labelKey: "projects" as const },
  { href: "/about", labelKey: "about" as const },
  { href: "/contact", labelKey: "contact" as const },
] as const;

export const pageMetadata = {
  home: {
    title: "Kim Jang Whan | IT PM & Smart Factory Consultant",
    description:
      "35+ years of manufacturing IT experience in MES, ERP, and smart factory programs.",
  },
  expertise: {
    title: "Expertise",
    description: "MES, ERP, EAI, PMO, Smart Factory, and AX transformation.",
  },
  projects: {
    title: "Projects",
    description: "Representative projects and delivery outcomes.",
  },
  about: {
    title: "About",
    description: "35+ years of experience, 50+ projects delivered.",
  },
  contact: {
    title: "Contact",
    description: "Project inquiries and contact information.",
  },
} as const;
