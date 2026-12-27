"use client";

import { useState } from "react";
import Link from "next/link";

interface HairlineDividerProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Clean, understated gradient hairline divider.
 */
export function HairlineDivider({
  variant = "light",
  className = "",
}: HairlineDividerProps) {
  const grad =
    variant === "dark"
      ? "from-transparent via-[#e8b954]/60 to-transparent"
      : "from-transparent via-[#8f1b18]/35 to-transparent";

  return (
    <div
      className={`mx-auto h-px w-full max-w-[180px] bg-gradient-to-r ${grad} ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Subtle faded archipelago cartography and watercolor ember specks matching
 * the Heaven's Game parchment aesthetic.
 */
export function CartographicBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Warm parchment vignette wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 18%, rgba(247, 242, 231, 0.72) 0%, rgba(239, 233, 220, 0.35) 55%, rgba(216, 203, 182, 0.45) 100%)",
        }}
      />

      {/* Subtle antique archipelago contour map + rhumb lines */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-[0.22]"
      >
        <g stroke="#85715c" strokeWidth="0.8" fill="none">
          {/* Compass rhumb lines & coordinate arcs */}
          <circle cx="720" cy="430" r="310" strokeDasharray="3 7" strokeOpacity="0.45" />
          <circle cx="720" cy="430" r="490" strokeDasharray="2 9" strokeOpacity="0.3" />
          <line x1="0" y1="430" x2="1440" y2="430" strokeOpacity="0.22" />
          <line x1="720" y1="0" x2="720" y2="900" strokeOpacity="0.22" />
          <line x1="180" y1="80" x2="1260" y2="780" strokeOpacity="0.14" />
          <line x1="1260" y1="80" x2="180" y2="780" strokeOpacity="0.14" />
        </g>

        {/* Stylized Virgin Islands / Centroid Archipelago outlines */}
        <g
          fill="#d6cab3"
          fillOpacity="0.36"
          stroke="#7e6a55"
          strokeWidth="1.15"
          strokeOpacity="0.55"
        >
          {/* Main western ridge island */}
          <path d="M165 445 C195 420 265 408 320 422 C370 434 425 415 470 430 C512 444 548 472 522 496 C485 524 410 518 355 504 C295 490 230 508 182 486 C155 473 148 458 165 445 Z" />
          {/* Inner contour */}
          <path
            d="M210 452 C255 434 320 436 378 446 C428 454 470 460 486 476 C456 495 395 490 340 480 C288 471 232 478 210 452 Z"
            fill="none"
            strokeOpacity="0.35"
            strokeDasharray="4 4"
          />
          {/* Small southern cay */}
          <path d="M402 542 C424 532 452 540 458 558 C462 572 436 584 414 576 C394 568 388 550 402 542 Z" />
          {/* Central islands */}
          <path d="M612 396 C645 382 695 386 732 404 C764 420 790 448 765 470 C735 495 678 486 640 468 C606 452 588 412 612 396 Z" />
          <path d="M792 342 C832 324 892 332 938 352 C982 370 1022 356 1054 374 C1078 388 1068 418 1032 426 C982 438 920 416 868 414 C824 412 770 374 792 342 Z" />
          {/* Eastern archipelago chain */}
          <path d="M1085 288 C1130 264 1210 258 1272 280 C1314 295 1335 326 1298 345 C1246 370 1168 358 1112 344 C1075 335 1058 304 1085 288 Z" />
          <path d="M980 515 C1018 502 1066 512 1088 536 C1106 556 1082 584 1044 584 C1006 584 964 556 980 515 Z" />
          {/* Tiny outer cays */}
          <circle cx="566" cy="368" r="7" />
          <circle cx="888" cy="285" r="9" />
          <circle cx="1175" cy="412" r="6" />
          <circle cx="295" cy="356" r="5" />
          <circle cx="1220" cy="495" r="8" />
        </g>

        {/* Watercolor ember & gold pigment flecks */}
        <g>
          <circle cx="240" cy="170" r="3" fill="#c93d1c" fillOpacity="0.48" />
          <circle cx="315" cy="235" r="1.8" fill="#df9126" fillOpacity="0.6" />
          <circle cx="1180" cy="180" r="3.4" fill="#c93d1c" fillOpacity="0.42" />
          <circle cx="1115" cy="240" r="2" fill="#df9126" fillOpacity="0.58" />
          <circle cx="1310" cy="610" r="2.8" fill="#8f1b18" fillOpacity="0.42" />
          <circle cx="195" cy="680" r="2.6" fill="#df9126" fillOpacity="0.52" />
          <circle cx="485" cy="760" r="2" fill="#c93d1c" fillOpacity="0.45" />
          <circle cx="965" cy="725" r="3.2" fill="#df9126" fillOpacity="0.48" />
          <circle cx="640" cy="135" r="2.2" fill="#8f1b18" fillOpacity="0.38" />
          <circle cx="845" cy="160" r="1.7" fill="#c93d1c" fillOpacity="0.5" />
        </g>
      </svg>
    </div>
  );
}

interface SiteNavProps {
  active: "home" | "projects" | "blog" | "contact";
  onSectionClick?: (e: React.MouseEvent<HTMLAnchorElement>, id: string) => void;
}

export function SiteNav({ active, onSectionClick }: SiteNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const items: {
    id: SiteNavProps["active"];
    label: string;
    href: string;
    isRoute?: boolean;
  }[] = [
    { id: "home", label: "Home", href: onSectionClick ? "#home" : "/" },
    {
      id: "projects",
      label: "Projects",
      href: onSectionClick ? "#projects" : "/#projects",
    },
    { id: "blog", label: "Blog", href: "/blog", isRoute: true },
    {
      id: "contact",
      label: "Contact",
      href: onSectionClick ? "#contact" : "/#contact",
    },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof items)[number],
  ) => {
    setMenuOpen(false);
    if (!item.isRoute && onSectionClick) {
      onSectionClick(e, item.id);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#6e5846]/20 bg-[#efe9dc]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Compact Brand Lockup */}
        <Link
          href="/"
          onClick={(e) => {
            setMenuOpen(false);
            if (onSectionClick) {
              onSectionClick(e, "home");
            }
          }}
          className="group flex items-center gap-2.5 text-[#231320] no-underline"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#8f1b18]/30 bg-[#f7f2e7] shadow-xs transition-transform duration-300 group-hover:scale-105">
            <img
              src="/mithran-logo.png"
              alt=""
              className="h-6 w-6 object-contain"
            />
          </span>
          <span className="font-display text-sm font-bold tracking-[0.16em] uppercase text-[#231320] transition-colors group-hover:text-[#8f1b18]">
            Mithran
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {items.map((item) => {
            const isActive = active === item.id;
            const classes = `relative py-1 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
              isActive
                ? "text-[#8f1b18]"
                : "text-[#231320]/75 hover:text-[#8f1b18]"
            }`;

            const underline = isActive ? (
              <span className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#8f1b18] via-[#d98d24] to-[#8f1b18]" />
            ) : null;

            return item.isRoute ? (
              <Link key={item.id} href={item.href} className={classes}>
                {item.label}
                {underline}
              </Link>
            ) : (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={classes}
              >
                {item.label}
                {underline}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#6e5846]/30 bg-[#f7f2e7]/80 text-[#231320] transition-colors hover:border-[#8f1b18] hover:text-[#8f1b18] md:hidden"
        >
          {menuOpen ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#6e5846]/20 bg-[#f4eee2]/98 px-5 py-4 shadow-lg backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1">
            {items.map((item) => {
              const isActive = active === item.id;
              const classes = `flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                isActive
                  ? "bg-[#8f1b18]/10 text-[#8f1b18]"
                  : "text-[#231320]/80 hover:bg-[#8f1b18]/5 hover:text-[#8f1b18]"
              }`;

              return item.isRoute ? (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={classes}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#c93d1c]" />}
                </Link>
              ) : (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={classes}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#c93d1c]" />}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
