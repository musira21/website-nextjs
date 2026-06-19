export const siteConfig = {
  name: "Kim Jang Hwan",
  tagline: "IT Project Manager & Smart Factory Consultant",
} as const;

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/expertise", label: "Expertise" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const pageMetadata = {
  home: {
    title: "Kim Jang Hwan | IT PM & Smart Factory Consultant",
    description:
      "35년+ 제조IT 경험의 MES·ERP·스마트팩토리 전문가",
  },
  expertise: {
    title: "Expertise",
    description: "MES, ERP, EAI, PMO, Smart Factory 전문 영역",
  },
  projects: {
    title: "Projects",
    description: "대표 프로젝트 및 수행 성과",
  },
  about: {
    title: "About",
    description: "35년+ 경력, 50+ 프로젝트 수행 실적",
  },
  contact: {
    title: "Contact",
    description: "프로젝트 문의 및 연락처",
  },
} as const;
