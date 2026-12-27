"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import type { HeroImage } from "@/lib/hero";
import type { ProjectItem } from "@/lib/projects";
import {
  CartographicBackdrop,
  HairlineDivider,
  SiteNav,
} from "./components/BrandMotifs";
import { HeroGallery } from "./components/HeroGallery";

interface HomeClientProps {
  heroImages: HeroImage[];
  projects: ProjectItem[];
  projectsDescription: string;
}

export default function HomeClient({
  heroImages = [],
  projects = [],
  projectsDescription = "",
}: HomeClientProps) {
  const [activeSection, setActiveSection] = useState<
    "home" | "projects" | "contact"
  >("home");
  const [copied, setCopied] = useState(false);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    const element = document.getElementById(id);
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCopyEmail = () => {
    const email = "mithran@mithran.org";
    if (navigator?.clipboard) {
      navigator.clipboard
        .writeText(email)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2200);
        })
        .catch(() => {
          window.location.href = `mailto:${email}`;
        });
    } else {
      window.location.href = `mailto:${email}`;
    }
  };

  useEffect(() => {
    const sectionIds: ("home" | "projects" | "contact")[] = [
      "home",
      "projects",
      "contact",
    ];

    const updateActive = () => {
      const midpoint = window.innerHeight * 0.42;
      let current: "home" | "projects" | "contact" = "home";
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= midpoint && rect.bottom >= midpoint) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  return (
    <div className="paper-grain relative min-h-dvh">
      <CartographicBackdrop />
      <SiteNav active={activeSection} onSectionClick={scrollToSection} />

      <main className="relative z-10">
        {/* ================= HERO SECTION ================= */}
        <section
          id="home"
          className="mx-auto flex min-h-[min(100dvh,920px)] w-full flex-col items-center justify-center pt-22 pb-14 sm:pt-24 sm:pb-16"
        >
          {/* Logo + Name */}
          <div className="flex flex-col items-center px-4 text-center">
            <div className="relative mb-3 flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(240,185,104,0.34) 0%, rgba(239,233,220,0.72) 68%, transparent 100%)",
                }}
                aria-hidden="true"
              />
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 h-full w-full text-[#8c7158]/55"
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="55"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  fill="none"
                  stroke="#8f1b18"
                  strokeOpacity="0.26"
                  strokeWidth="0.9"
                />
              </svg>
              <img
                src="/mithran-logo.png"
                alt="Mithran Mohanraj logo"
                className="relative z-10 h-14 w-14 object-contain drop-shadow-[0_4px_10px_rgba(124,20,20,0.2)] sm:h-17 sm:w-17"
              />
            </div>

            <h1 className="ember-title font-display text-3xl font-bold tracking-[0.08em] sm:text-5xl">
              Mithran Mohanraj
            </h1>

            <HairlineDivider className="mt-3.5" />
          </div>

          {/* Center-Focus Horizontal Filmstrip Gallery */}
          <div className="mt-4 w-full sm:mt-6">
            <HeroGallery images={heroImages} />
          </div>

          {/* Clean Social + CTA Row */}
          <div className="mt-6 flex flex-col items-center gap-3.5 px-4 sm:mt-7">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href="https://github.com/mithranm"
                target="_blank"
                rel="noreferrer"
                className="hg-btn-secondary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em]"
              >
                <img
                  src="/github.svg"
                  alt=""
                  className="h-4 w-4 opacity-85"
                />
                <span>GitHub</span>
              </a>

              <a
                href="https://linkedin.com/in/mithran-mohanraj/"
                target="_blank"
                rel="noreferrer"
                className="hg-btn-secondary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em]"
              >
                <img
                  src="/linkedin.svg"
                  alt=""
                  className="h-4 w-4 opacity-85"
                />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://www.instagram.com/at_mitmo/"
                target="_blank"
                rel="noreferrer"
                className="hg-btn-secondary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em]"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4 opacity-85"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </a>

              <Link
                href="/blog"
                className="hg-btn-secondary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em]"
              >
                <span>Blog</span>
              </Link>
            </div>

            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, "projects")}
              className="hg-btn-primary inline-flex items-center gap-2 rounded-full px-8 py-3 text-xs font-bold uppercase tracking-[0.16em]"
            >
              <span>View Projects</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </a>
          </div>
        </section>

        {/* ================= PROJECTS SECTION ================= */}
        <section
          id="projects"
          className="border-t border-[#6e5846]/25 bg-[#e7decb]/65 px-4 py-20 backdrop-blur-[2px] sm:px-6 sm:py-24"
        >
          <div className="mx-auto w-full max-w-5xl">
            <div className="flex flex-col items-center text-center">
              <h2 className="ember-title font-display text-3xl font-bold uppercase tracking-[0.12em] sm:text-4xl">
                Projects
              </h2>
              <HairlineDivider className="mt-4 mb-5" />
              {projectsDescription && (
                <p className="max-w-2xl font-serif text-lg leading-relaxed text-[#4f3946] sm:text-xl">
                  {projectsDescription}
                </p>
              )}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
              {projects.map((p) => (
                <a
                  key={p.file}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col overflow-hidden rounded-lg border border-[#6e5846]/30 bg-[#f7f2e7]/95 p-3.5 shadow-[0_14px_32px_-20px_rgba(35,19,32,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8f1b18]/65 hover:shadow-[0_20px_40px_-20px_rgba(143,27,24,0.35)]"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#6e5846]/25 bg-[#e6ddcc]">
                    <img
                      src={`/projects/${p.file}`}
                      alt={p.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#8f1b18] via-[#df9126] to-[#c93d1c] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-base font-bold uppercase tracking-[0.06em] text-[#231320] transition-colors group-hover:text-[#8f1b18] sm:text-[1.05rem]">
                          {p.title}
                        </h3>
                        <span
                          className="mt-0.5 shrink-0 text-sm font-semibold text-[#8f1b18] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        >
                          &#8599;
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#5a4650]">
                        {p.description}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CONTACT SECTION ================= */}
        <section
          id="contact"
          className="relative flex min-h-[min(82dvh,760px)] w-full flex-col items-center justify-center overflow-hidden px-4 py-24 text-center text-[#f7f2e7] sm:px-6"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 45%, #731819 0%, #370f1d 58%, #180a14 100%)",
          }}
        >
          {/* Rotating Emblem Watermark */}
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 h-[min(78vw,540px)] w-[min(78vw,540px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.12]"
            aria-hidden="true"
          >
            <motion.img
              src="/mithran-logo.png"
              alt=""
              animate={{ rotate: 360 }}
              transition={{ duration: 75, repeat: Infinity, ease: "linear" }}
              className="h-full w-full object-contain brightness-0 invert"
            />
          </div>

          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e8b954]/60 to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-[#e8b954] sm:text-sm">
              Let&apos;s Build Something
            </span>

            <HairlineDivider variant="dark" className="my-5" />

            <button
              type="button"
              onClick={handleCopyEmail}
              className="group relative max-w-full cursor-pointer rounded-xl px-3 py-2 font-display font-bold tracking-[0.04em] text-[#f7f2e7] transition-all duration-200 hover:scale-[1.02] hover:text-[#f5cf7b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8b954]"
              style={{
                fontSize: "clamp(1.35rem, 6.1vw, 4.4rem)",
                lineHeight: 1.15,
              }}
            >
              <span className="break-all sm:break-normal">
                mithran@mithran.org
              </span>
            </button>

            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#f7f2e7]/65">
              Click email to copy
            </p>
          </div>

          <AnimatePresence>
            {copied && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.96 }}
                className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#e8b954] bg-[#f7f2e7] px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.2em] text-[#7c1718] shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:text-sm"
              >
                Email Copied
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>
    </div>
  );
}
