"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import type { HeroImage } from "@/lib/hero";

interface HomeClientProps {
  heroImages: HeroImage[];
}

export default function HomeClient({ heroImages = [] }: HomeClientProps) {
  const [activeSection, setActiveSection] = useState("home");
  const [copied, setCopied] = useState(false);
  const [projects, setProjects] = useState<
    { file: string; url: string; title: string; description: string }[]
  >([]);
  const [projectsDescription, setProjectsDescription] = useState("");

  // Carousel state
  const [cardsPerPage, setCardsPerPage] = useState(3);
  const [currentPage, setCurrentPage] = useState(0);

  // Responsive cards per page: 3 in landscape / desktop, 2 in portrait / mobile
  useEffect(() => {
    const updateCardsPerPage = () => {
      const isPortrait = window.matchMedia("(orientation: portrait)").matches;
      const isSmall = window.innerWidth < 640;
      if (isSmall || isPortrait) {
        setCardsPerPage(2);
      } else {
        setCardsPerPage(3);
      }
    };

    updateCardsPerPage();
    window.addEventListener("resize", updateCardsPerPage);
    const mql = window.matchMedia("(orientation: portrait)");
    mql.addEventListener("change", updateCardsPerPage);

    return () => {
      window.removeEventListener("resize", updateCardsPerPage);
      mql.removeEventListener("change", updateCardsPerPage);
    };
  }, []);

  const totalPages = Math.max(1, Math.ceil(heroImages.length / cardsPerPage));
  const activePage = Math.min(currentPage, totalPages - 1);

  const startIndex = activePage * cardsPerPage;
  const visibleCards = heroImages.slice(startIndex, startIndex + cardsPerPage);

  const nextPage = () => {
    setCurrentPage((prev) => ((prev >= totalPages - 1 ? 0 : prev + 1)));
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev <= 0 ? totalPages - 1 : prev - 1));
  };

  // Touch swipe handlers for reliable mobile swipe gestures
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;

    // Trigger if horizontal movement is at least 35px and dominant over vertical scroll
    if (Math.abs(deltaX) > 35 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        nextPage();
      } else {
        prevPage();
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  // 1. Scroll Handler
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // 2. Email Copy Handler
  const handleCopyEmail = () => {
    const email = "mithran@mithran.org";
    if (navigator && navigator.clipboard) {
      navigator.clipboard.writeText(email).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }).catch((err) => {
        console.error("Failed to copy:", err);
      });
    } else {
      window.location.href = `mailto:${email}`;
    }
  };

  useEffect(() => {
    const sectionIds = ["home", "projects", "contact"];
    const updateActive = () => {
      const midpoint = window.innerHeight * 0.4;
      let current = "home";
      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (!element) return;
        const rect = element.getBoundingClientRect();
        if (rect.top <= midpoint && rect.bottom >= midpoint) {
          current = id;
        }
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await fetch("/projects/manifest.json");
        if (!response.ok) return;
        const data = await response.json();
        const manifestProjects = Array.isArray(data?.projects) ? data.projects : [];
        setProjectsDescription(typeof data?.description === "string" ? data.description : "");
        setProjects(
          manifestProjects.map((project: { file?: string; url?: string; title?: string; description?: string }) => ({
            file: project.file || "",
            url: project.url || "",
            title: project.title || "",
            description: project.description || "",
          })),
        );
      } catch {
        setProjects([]);
        setProjectsDescription("");
      }
    };
    loadProjects();
  }, []);

  return (
    <main className="page">
      <nav className="nav">
        <a
          className={`nav-link ${activeSection === "home" ? "is-active" : ""}`}
          href="#home"
          onClick={(e) => scrollToSection(e, "home")}
        >
          HOME
        </a>
        <a
          className={`nav-link ${activeSection === "projects" ? "is-active" : ""}`}
          href="#projects"
          onClick={(e) => scrollToSection(e, "projects")}
        >
          PROJECTS
        </a>
        <Link className="nav-link" href="/blog">
          BLOG
        </Link>
        <a
          className={`nav-link ${activeSection === "contact" ? "is-active" : ""}`}
          href="#contact"
          onClick={(e) => scrollToSection(e, "contact")}
        >
          CONTACT
        </a>
      </nav>

      <section className="home-section" id="home">
        <div className="logo-frame">
          <div className="logo-stack">
            <span className="logo-circle" aria-hidden="true" />
            <div className="logo-mark">
              <img src="/mithran-logo.png" alt="Mithran logo" />
            </div>
          </div>
          <h1 className="name">Mithran Mohanraj</h1>
        </div>

        {/* HERO CAROUSEL / PAGED SECTION */}
        <div className="hero-carousel-container">
          <div className="hero-carousel-controls">
            {totalPages > 1 && (
              <button
                type="button"
                className="hero-nav-button"
                onClick={prevPage}
                aria-label="Previous hero images"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
            )}

            <div
              className="hero-row"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activePage}
                  className="hero-cards-wrapper"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (totalPages > 1) {
                      const isSwipeLeft = info.offset.x < -30 || info.velocity.x < -200;
                      const isSwipeRight = info.offset.x > 30 || info.velocity.x > 200;
                      if (isSwipeLeft) {
                        nextPage();
                      } else if (isSwipeRight) {
                        prevPage();
                      }
                    }
                  }}
                >
                  {visibleCards.map((card) => (
                    <div
                      key={card.id}
                      className={`hero-card ${card.accent ? "hero-card-accent" : ""}`}
                    >
                      <img
                        className="hero-image"
                        src={card.src}
                        alt={card.alt}
                        draggable={false}
                      />
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {totalPages > 1 && (
              <button
                type="button"
                className="hero-nav-button"
                onClick={nextPage}
                aria-label="Next hero images"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            )}
          </div>

          {totalPages > 1 && (
            <div className="hero-dots" aria-label="Hero pagination">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`hero-dot ${i === activePage ? "is-active" : ""}`}
                  onClick={() => setCurrentPage(i)}
                  aria-label={`Go to page ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="social-row" aria-label="Social links">
          <a className="button button-social" href="https://github.com/mithranm" target="_blank" rel="noreferrer">
            <img className="social-icon" src="/github.svg" alt="" />
            <span>GitHub</span>
          </a>
          <a className="button button-social" href="https://linkedin.com/in/mithran-mohanraj/" target="_blank" rel="noreferrer">
            <img className="social-icon" src="/linkedin.svg" alt="" />
            <span>LinkedIn</span>
          </a>
        </div>

        <a
          className="button button-primary"
          href="#projects"
          onClick={(e) => scrollToSection(e, "projects")}
        >
          View Projects
        </a>
      </section>

      <section className="projects" id="projects">
        <div className="projects-inner">
          <h2 className="section-title">Projects</h2>
          {projectsDescription ? (
            <p className="section-description">{projectsDescription}</p>
          ) : null}
          <br></br>
          <div className="project-grid">
            {projects.map((p) => (
              <a className="project-card" key={p.file} href={p.url} target="_blank" rel="noreferrer">
                <div className="project-thumb">
                  <img src={`/projects/${p.file}`} alt={p.title} />
                </div>
                <div className="project-meta">
                  <p className="project-title">{p.title}</p>
                  <p className="project-subtitle">{p.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-bg-star">
          <motion.img
            src="/mithran-logo.png"
            alt=""
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <div className="contact-content-large">
          <h2 className="contact-label">Let&apos;s Build Something</h2>

          <button
            className="contact-email-large"
            onClick={handleCopyEmail}
          >
            mithran@mithran.org
          </button>

          <p className="contact-footer">Click email to copy</p>
        </div>

        <AnimatePresence>
          {copied && (
            <motion.div
              className="copy-feedback-overlay"
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.1 }}
            >
              COPIED!
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
