export type NavLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
};

export type Skill = {
  name: string;
  level: number;
  category: string;
};

// ─── Brand constants ──────────────────────────────────────────────────────────
export const BRAND = {
  name: "Alex Morgan",
  initials: "AM",
  tagline: "Creative Developer",
  email: "hello@alexmorgan.dev",
  github: "https://github.com/alexmorgan",
  linkedin: "https://linkedin.com/in/alexmorgan",
  twitter: "https://twitter.com/alexmorgan",
  resumeUrl: "/resume-alex-morgan.pdf",
} as const;

// ─── Navigation (single source of truth) ─────────────────────────────────────
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const navCTA = {
  label: "Download CV",
  href: BRAND.resumeUrl,
};