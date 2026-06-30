"use client";

import { useState, useRef } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Code2 as Github, Briefcase as Linkedin, MessageCircle as Twitter, Mail, ArrowRight, ExternalLink, Star, Code2, Layers, Zap, Globe, Terminal, Sparkles, CheckCircle, ChevronDown } from 'lucide-react';
import { BRAND } from "@/lib/data";
import { fadeInUp, fadeIn, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";

// ─── Inline data ──────────────────────────────────────────────────────────────

const featuredProjects = [
  {
    id: "p1",
    title: "Luminary Design System",
    description: "A comprehensive component library and design system built for scale. Ships with 80+ accessible components, dark/light theming, and full TypeScript support.",
    tags: ["React", "TypeScript", "Storybook", "Radix UI"],
    image: "https://cdn.prod.website-files.com/5e60642a30fed6e8bad55789/5f374060a5fdcb0681140afc_LDC_meta-image-2.png",
    liveUrl: "https://luminary.design",
    githubUrl: "https://github.com/alexmorgan/luminary",
    featured: true,
  },
  {
    id: "p2",
    title: "Orbit Analytics Dashboard",
    description: "Real-time analytics platform processing 2M+ events per day. Features interactive charts, custom report builder, and team collaboration tools.",
    tags: ["Next.js", "Recharts", "Prisma", "PostgreSQL"],
    image: "https://i.ytimg.com/vi/glCQ5z3yMno/maxresdefault.jpg",
    liveUrl: "https://orbit.app",
    githubUrl: "https://github.com/alexmorgan/orbit",
    featured: true,
  },
  {
    id: "p3",
    title: "Flux AI Writing Tool",
    description: "AI-powered writing assistant with context-aware suggestions, tone analysis, and multi-language support. Integrated with OpenAI GPT-4.",
    tags: ["Next.js", "OpenAI", "Tailwind", "Vercel"],
    image: "https://1min.ai/_next/image?url=https%3A%2F%2Fblog1minai.wordpress.com%2Fwp-content%2Fuploads%2F2024%2F09%2Fwai-31.webp&w=1920&q=75",
    liveUrl: "https://fluxwrite.ai",
    githubUrl: "https://github.com/alexmorgan/flux",
    featured: false,
  },
];

const skills = [
  { name: "React & Next.js", level: 95, category: "Frontend" },
  { name: "TypeScript", level: 92, category: "Frontend" },
  { name: "Node.js & APIs", level: 88, category: "Backend" },
  { name: "UI/UX Design", level: 82, category: "Design" },
  { name: "PostgreSQL", level: 78, category: "Backend" },
  { name: "DevOps & CI/CD", level: 74, category: "Infrastructure" },
];

const experiences = [
  {
    id: "e1",
    role: "Senior Frontend Engineer",
    company: "Vercel",
    period: "2022 — Present",
    description: "Lead development of the Next.js Commerce template and contributed to the App Router documentation. Shipped performance improvements reducing TTFB by 40% across the platform.",
    skills: ["Next.js", "React", "TypeScript", "Edge Runtime"],
  },
  {
    id: "e2",
    role: "Full-Stack Engineer",
    company: "Linear",
    period: "2020 — 2022",
    description: "Built core product features for the issue tracking platform used by 10,000+ engineering teams. Owned the real-time collaboration layer and keyboard shortcut system.",
    skills: ["React", "GraphQL", "Electron", "PostgreSQL"],
  },
  {
    id: "e3",
    role: "Frontend Developer",
    company: "Stripe",
    period: "2018 — 2020",
    description: "Developed components for the Stripe Dashboard and contributed to the Elements library. Improved accessibility scores across checkout flows from 62 to 98.",
    skills: ["React", "Flow", "CSS-in-JS", "A11y"],
  },
];

const stats = [
  { value: "6+", label: "Years of experience" },
  { value: "40+", label: "Projects shipped" },
  { value: "12M+", label: "Users reached" },
  { value: "3", label: "Open source libs" },
];

const values = [
  {
    icon: Code2,
    title: "Clean Architecture",
    description: "Code that reads like prose. Every abstraction earns its place, every function does one thing well.",
  },
  {
    icon: Layers,
    title: "Design Fidelity",
    description: "Pixel-perfect implementation with attention to spacing, typography, and motion that elevates the product.",
  },
  {
    icon: Zap,
    title: "Performance First",
    description: "Sub-second load times, optimized bundles, and runtime efficiency that users feel even if they never measure it.",
  },
  {
    icon: Globe,
    title: "Accessible by Default",
    description: "WCAG 2.1 AA compliance, keyboard navigation, and screen reader support baked in from day one.",
  },
];

const testimonials = [
  {
    id: "t1",
    quote: "Alex shipped our design system in half the time we estimated. The quality was exceptional and the documentation made onboarding the rest of the team effortless.",
    name: "Sarah Chen",
    role: "Head of Design, Notion",
    avatar: "https://imageio.forbes.com/specials-images/imageserve/5c928fa04bbe6f52641ab341/0x0.jpg?format=jpg&crop=2124,2123,x980,y756,safe&height=416&width=416&fit=bounds",
  },
  {
    id: "t2",
    quote: "One of the most thoughtful engineers I've worked with. Alex has a rare ability to bridge design and engineering in a way that makes the whole team better.",
    name: "Marcus Webb",
    role: "CTO, Linear",
    avatar: "https://static.www.nfl.com/image/private/t_headshot_desktop/league/aewahyauhdstskbbuq43",
  },
  {
    id: "t3",
    quote: "The analytics dashboard Alex built handles our scale effortlessly. Clean code, great performance, and delivered ahead of schedule.",
    name: "Priya Nair",
    role: "VP Engineering, Stripe",
    avatar: "https://media.licdn.com/dms/image/v2/D5622AQE3NpM1FP01Yg/feedshare-shrink_800/B56Zf4pvKcGUAg-/0/1752223383746?e=2147483647&v=beta&t=C11dC6M36dpAKpcbBRMtusPrnkgE-cNJfHc93ZNpFoQ",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-widest">
      <Sparkles size={10} />
      {children}
    </span>
  );
}

function SkillBar({ name, level, category, index }: { name: string; level: number; category: string; index: number }) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      variants={fadeInUp}
      className="space-y-2"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-white/80">{name}</span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/30 bg-white/5 px-2 py-0.5 rounded-full">{category}</span>
          <span className="text-xs font-semibold text-violet-400">{level}%</span>
        </div>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduce ? 0 : 0.8, delay: shouldReduce ? 0 : index * 0.08, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const shouldReduce = useReducedMotion();
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleContactChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setContactForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const motionProps = (variants: Variants) =>
    shouldReduce
      ? {}
      : { variants, initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-80px" } };

  return (
    <main className="bg-[#0a0a0a] text-white overflow-x-hidden">

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section id="home" className="relative min-h-screen flex flex-col justify-center pt-16">
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-600/10 rounded-full blur-[120px]" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-indigo-600/8 rounded-full blur-[100px]" />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: copy */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              <motion.div variants={fadeInUp}>
                <SectionLabel>Available for work</SectionLabel>
              </motion.div>

              <motion.div variants={fadeInUp} className="space-y-4">
                <h1 className="font-syne text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-balance">
                  Building the{" "}
                  <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                    web&apos;s next
                  </span>{" "}
                  great products.
                </h1>
                <p className="text-lg text-white/50 leading-relaxed max-w-md text-pretty">
                  I&apos;m {BRAND.name}, a creative developer specializing in high-performance React applications, design systems, and developer tooling.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
                <motion.a
                  href="#projects"
                  onClick={(e) => { e.preventDefault(); document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }); }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-colors duration-200 shadow-[0_0_32px_rgba(168,85,247,0.3)]"
                >
                  View my work
                  <ArrowRight size={16} />
                </motion.a>
                <motion.a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white/80 hover:text-white font-semibold text-sm transition-all duration-200"
                >
                  Get in touch
                </motion.a>
              </motion.div>

              {/* Social row */}
              <motion.div variants={fadeInUp} className="flex items-center gap-3 pt-2">
                {[
                  { icon: Github, href: BRAND.github, label: "GitHub" },
                  { icon: Linkedin, href: BRAND.linkedin, label: "LinkedIn" },
                  { icon: Twitter, href: BRAND.twitter, label: "Twitter" },
                  { icon: Mail, href: `mailto:${BRAND.email}`, label: "Email" },
                ].map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-200"
                  >
                    <Icon size={15} />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: avatar + stats */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-center md:items-end gap-8"
            >
              {/* Avatar card */}
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-violet-500/20 to-indigo-500/10 rounded-3xl blur-2xl" />
                <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-2xl overflow-hidden border border-white/10 shadow-[0_8px_48px_rgba(0,0,0,0.5)]">
                  <img
                    src="https://media.licdn.com/dms/image/v2/C4D03AQFBUiUc0c1cgQ/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1560978397811?e=2147483647&v=beta&t=_n__rF70suNbqWPXXYmkOpIYvVCfWR0kkjecEAGwUt4"
                    alt="Alex Morgan — Creative Developer"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 via-transparent to-transparent" />
                  {/* Floating badge */}
                  <div className="absolute bottom-4 left-4 right-4 bg-[#0f0f0f]/80 backdrop-blur-md border border-white/10 rounded-xl px-4 py-3 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                    <span className="text-xs font-medium text-white/80">Open to new opportunities</span>
                  </div>
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
                {stats.map((stat) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.03, y: -2 }}
                    className="bg-white/[0.03] border border-white/8 rounded-xl p-4 text-center hover:bg-white/[0.06] hover:border-white/15 transition-all duration-200"
                  >
                    <div className="font-syne text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-white/40 mt-0.5 leading-tight">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Scroll cue */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/20"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <motion.div
              animate={shouldReduce ? {} : { y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            >
              <ChevronDown size={16} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section id="about" className="py-24 md:py-32 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: values grid */}
            <motion.div
              variants={staggerContainer}
              {...motionProps(staggerContainer)}
              className="grid grid-cols-2 gap-4"
            >
              {values.map((v) => (
                <motion.div
                  key={v.title}
                  variants={scaleIn}
                  whileHover={{ scale: 1.03, y: -3 }}
                  className="bg-white/[0.03] border border-white/8 rounded-2xl p-5 hover:bg-white/[0.06] hover:border-violet-500/20 transition-all duration-300 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-4 group-hover:bg-violet-500/20 transition-colors duration-200">
                    <v.icon size={16} className="text-violet-400" />
                  </div>
                  <h3 className="font-syne font-semibold text-sm text-white mb-2">{v.title}</h3>
                  <p className="text-xs text-white/40 leading-relaxed">{v.description}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Right: copy */}
            <motion.div
              variants={staggerContainer}
              {...motionProps(staggerContainer)}
              className="space-y-6"
            >
              <motion.div variants={fadeInUp}>
                <SectionLabel>About me</SectionLabel>
              </motion.div>
              <motion.h2 variants={fadeInUp} className="font-syne text-4xl md:text-5xl font-bold tracking-tight leading-tight text-balance">
                Crafting interfaces that feel inevitable.
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-white/50 leading-relaxed text-pretty">
                I&apos;ve spent six years at the intersection of engineering and design, building products used by millions. My work spans design systems, developer tooling, and consumer applications — always with a focus on the details that separate good from great.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-white/50 leading-relaxed text-pretty">
                Currently based in San Francisco. Previously at Vercel, Linear, and Stripe. I care deeply about open source and contribute regularly to the React ecosystem.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-2 pt-2">
                {["React", "Next.js", "TypeScript", "Figma", "Node.js", "PostgreSQL", "Tailwind CSS", "Framer Motion"].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/8 text-xs text-white/60 font-medium">
                    {tag}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────────────────────────────────── */}
      <section id="projects" className="py-24 md:py-32 bg-[#0d0d0d] border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            {...motionProps(staggerContainer)}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
          >
            <div className="space-y-4">
              <motion.div variants={fadeInUp}>
                <SectionLabel>Selected work</SectionLabel>
              </motion.div>
              <motion.h2 variants={fadeInUp} className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-balance">
                Projects I&apos;m proud of.
              </motion.h2>
            </div>
            <motion.p variants={fadeInUp} className="text-white/40 max-w-xs text-sm leading-relaxed text-pretty">
              A curated selection of products, tools, and experiments built over the past few years.
            </motion.p>
          </motion.div>

          {/* Featured project — large */}
          <motion.div
            variants={fadeInUp}
            {...motionProps(fadeInUp)}
            className="mb-6"
          >
            <motion.div
              whileHover={{ scale: 1.005 }}
              className="group relative rounded-2xl overflow-hidden border border-white/8 bg-white/[0.02] hover:border-violet-500/30 transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)]"
            >
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto overflow-hidden">
                  <img
                    src={featuredProjects[0].image}
                    alt={featuredProjects[0].title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.background = "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0d0d0d]/60 md:block hidden" />
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center space-y-5">
                  <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">Featured Project</span>
                  <h3 className="font-syne text-2xl md:text-3xl font-bold text-white">{featuredProjects[0].title}</h3>
                  <p className="text-white/50 leading-relaxed text-sm">{featuredProjects[0].description}</p>
                  <div className="flex flex-wrap gap-2">
                    {featuredProjects[0].tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    {featuredProjects[0].liveUrl && (
                      <motion.a
                        href={featuredProjects[0].liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-colors duration-200"
                      >
                        <ExternalLink size={12} />
                        Live site
                      </motion.a>
                    )}
                    {featuredProjects[0].githubUrl && (
                      <motion.a
                        href={featuredProjects[0].githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white text-xs font-semibold transition-all duration-200"
                      >
                        <Github size={12} />
                        Source
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Remaining projects — 2-col grid */}
          <motion.div
            variants={staggerContainer}
            {...motionProps(staggerContainer)}
            className="grid md:grid-cols-2 gap-6"
          >
            {featuredProjects.slice(1).map((project) => (
              <motion.div
                key={project.id}
                variants={scaleIn}
                whileHover={{ scale: 1.02, y: -4 }}
                className="group relative rounded-2xl overflow-hidden border border-white/8 bg-white/[0.02] hover:border-violet-500/30 transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)]"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.background = "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/80 via-[#0d0d0d]/20 to-transparent" />
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-syne text-lg font-bold text-white">{project.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/8 text-white/50 text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 font-medium transition-colors"
                      >
                        <ExternalLink size={11} />
                        Live
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 font-medium transition-colors"
                      >
                        <Github size={11} />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────────────────────────── */}
      <section id="skills" className="py-24 md:py-32 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left: copy + tech icons */}
            <motion.div
              variants={staggerContainer}
              {...motionProps(staggerContainer)}
              className="space-y-8"
            >
              <div className="space-y-4">
                <motion.div variants={fadeInUp}>
                  <SectionLabel>Expertise</SectionLabel>
                </motion.div>
                <motion.h2 variants={fadeInUp} className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-balance">
                  Tools I reach for every day.
                </motion.h2>
                <motion.p variants={fadeInUp} className="text-white/50 leading-relaxed text-pretty">
                  Six years of production experience across the full stack. I specialize in the React ecosystem but I&apos;m comfortable wherever the problem takes me.
                </motion.p>
              </div>

              {/* Tech stack pills */}
              <motion.div variants={staggerContainer} className="flex flex-wrap gap-2">
                {[
                  { name: "React", icon: "⚛️" },
                  { name: "Next.js", icon: "▲" },
                  { name: "TypeScript", icon: "TS" },
                  { name: "Tailwind", icon: "🌊" },
                  { name: "Figma", icon: "🎨" },
                  { name: "Node.js", icon: "🟢" },
                  { name: "PostgreSQL", icon: "🐘" },
                  { name: "Vercel", icon: "▲" },
                  { name: "Docker", icon: "🐳" },
                  { name: "GraphQL", icon: "◈" },
                ].map((tech) => (
                  <motion.span
                    key={tech.name}
                    variants={scaleIn}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/8 text-white/60 text-xs font-medium hover:bg-white/[0.08] hover:border-white/15 hover:text-white transition-all duration-200 cursor-default"
                  >
                    <span className="text-sm">{tech.icon}</span>
                    {tech.name}
                  </motion.span>
                ))}
              </motion.div>

              {/* Terminal snippet */}
              <motion.div
                variants={fadeInUp}
                className="bg-[#0f0f0f] border border-white/8 rounded-xl overflow-hidden"
              >
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  <span className="ml-2 text-xs text-white/20 font-mono">terminal</span>
                </div>
                <div className="p-4 font-mono text-xs space-y-1.5">
                  <div className="text-white/30"><span className="text-violet-400">~</span> npx create-next-app@latest</div>
                  <div className="text-white/30"><span className="text-emerald-400">✓</span> TypeScript? Yes</div>
                  <div className="text-white/30"><span className="text-emerald-400">✓</span> Tailwind CSS? Yes</div>
                  <div className="text-white/30"><span className="text-emerald-400">✓</span> App Router? Yes</div>
                  <div className="text-white/20 flex items-center gap-1">
                    <Terminal size={10} />
                    <span>Ready to build something great.</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: skill bars */}
            <motion.div
              variants={staggerContainer}
              {...motionProps(staggerContainer)}
              className="space-y-5"
            >
              {skills.map((skill, i) => (
                <SkillBar key={skill.name} {...skill} index={i} />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ───────────────────────────────────────────────────── */}
      <section id="experience" className="py-24 md:py-32 bg-[#0d0d0d] border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            {...motionProps(staggerContainer)}
            className="mb-16 space-y-4"
          >
            <motion.div variants={fadeInUp}>
              <SectionLabel>Career</SectionLabel>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-balance">
              Where I&apos;ve worked.
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            {...motionProps(staggerContainer)}
            className="space-y-4"
          >
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                variants={fadeInUp}
                whileHover={{ x: 4 }}
                className="group relative flex gap-6 p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/8 hover:bg-white/[0.04] hover:border-violet-500/20 transition-all duration-300"
              >
                {/* Timeline dot */}
                <div className="hidden md:flex flex-col items-center gap-2 pt-1">
                  <div className="w-3 h-3 rounded-full bg-violet-500 shadow-[0_0_12px_rgba(168,85,247,0.6)] flex-shrink-0" />
                  {i < experiences.length - 1 && (
                    <div className="w-px flex-1 bg-gradient-to-b from-violet-500/30 to-transparent min-h-[40px]" />
                  )}
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="font-syne font-bold text-lg text-white">{exp.role}</h3>
                      <span className="text-violet-400 text-sm font-medium">{exp.company}</span>
                    </div>
                    <span className="text-xs text-white/30 bg-white/5 border border-white/8 px-3 py-1 rounded-full font-mono flex-shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed">{exp.description}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {exp.skills.map((s) => (
                      <span key={s} className="px-2.5 py-0.5 rounded-lg bg-white/5 border border-white/8 text-white/40 text-xs">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            {...motionProps(staggerContainer)}
            className="mb-16 space-y-4"
          >
            <motion.div variants={fadeInUp}>
              <SectionLabel>Kind words</SectionLabel>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-balance">
              What collaborators say.
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            {...motionProps(staggerContainer)}
            className="grid md:grid-cols-3 gap-5"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                variants={scaleIn}
                whileHover={{ scale: 1.02, y: -4 }}
                className={`relative p-6 rounded-2xl border border-white/8 bg-white/[0.02] hover:bg-white/[0.04] hover:border-violet-500/20 transition-all duration-300 flex flex-col gap-5 ${i === 1 ? "md:mt-6" : ""}`}
              >
                {/* Stars */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Star key={si} size={12} className="fill-violet-400 text-violet-400" />
                  ))}
                </div>
                <blockquote className="text-white/60 text-sm leading-relaxed flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-violet-500/20 border border-violet-500/30 flex-shrink-0">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-white/40">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────── */}
      <section id="contact" className="py-24 md:py-32 bg-[#0d0d0d] border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left: copy */}
            <motion.div
              variants={staggerContainer}
              {...motionProps(staggerContainer)}
              className="space-y-6"
            >
              <motion.div variants={fadeInUp}>
                <SectionLabel>Contact</SectionLabel>
              </motion.div>
              <motion.h2 variants={fadeInUp} className="font-syne text-4xl md:text-5xl font-bold tracking-tight text-balance">
                Let&apos;s build something together.
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-white/50 leading-relaxed text-pretty">
                I&apos;m currently open to new full-time roles and select freelance projects. If you have something interesting in mind, I&apos;d love to hear about it.
              </motion.p>

              <motion.div variants={staggerContainer} className="space-y-3 pt-2">
                {[
                  { icon: Mail, label: "Email", value: BRAND.email, href: `mailto:${BRAND.email}` },
                  { icon: Github, label: "GitHub", value: "github.com/alexmorgan", href: BRAND.github },
                  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/alexmorgan", href: BRAND.linkedin },
                ].map(({ icon: Icon, label, value, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    variants={fadeInUp}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/8 hover:bg-white/[0.05] hover:border-violet-500/20 transition-all duration-200 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-violet-500/20 transition-colors">
                      <Icon size={15} className="text-violet-400" />
                    </div>
                    <div>
                      <div className="text-xs text-white/30 font-medium uppercase tracking-wider">{label}</div>
                      <div className="text-sm text-white/70 group-hover:text-white transition-colors">{value}</div>
                    </div>
                    <ArrowRight size={14} className="ml-auto text-white/20 group-hover:text-violet-400 transition-colors" />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: contact form */}
            <motion.div
              variants={slideInRight}
              {...motionProps(slideInRight)}
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center gap-4 p-12 rounded-2xl bg-white/[0.02] border border-white/8 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <CheckCircle size={24} className="text-emerald-400" />
                  </div>
                  <h3 className="font-syne font-bold text-xl text-white">Message sent!</h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setContactForm({ name: "", email: "", message: "" }); }}
                    className="mt-2 text-xs text-violet-400 hover:text-violet-300 transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleContactSubmit}
                  className="space-y-4 p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/8"
                >
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={handleContactChange}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-white/20 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.06] transition-all duration-200"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={handleContactChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-white/20 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.06] transition-all duration-200"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={contactForm.message}
                      onChange={handleContactChange}
                      placeholder="Tell me about your project..."
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-white/20 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-white/[0.06] transition-all duration-200 resize-none"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-colors duration-200 shadow-[0_0_24px_rgba(168,85,247,0.25)] flex items-center justify-center gap-2"
                  >
                    Send message
                    <ArrowRight size={15} />
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}