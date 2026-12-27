"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { HeroImage } from "@/lib/hero";

interface HeroGalleryProps {
  images: HeroImage[];
}

export function HeroGallery({ images }: HeroGalleryProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const hasInitialized = useRef(false);

  const scrollToIndex = useCallback(
    (index: number, behavior: ScrollBehavior = "smooth") => {
      const clamped = Math.max(0, Math.min(images.length - 1, index));
      const rail = railRef.current;
      const el = itemRefs.current[clamped];
      if (!rail || !el) return;

      const targetLeft =
        el.offsetLeft - (rail.clientWidth - el.offsetWidth) / 2;
      rail.scrollTo({ left: targetLeft, behavior });
      setActiveIndex(clamped);
    },
    [images.length],
  );

  // On desktop initial mount, center the 2nd card (index 1) so the filmstrip
  // opens symmetrically balanced with cards on both left and right.
  useEffect(() => {
    if (hasInitialized.current || images.length === 0) return;
    hasInitialized.current = true;

    const initialIdx =
      window.innerWidth >= 768 && images.length >= 3 ? 1 : 0;

    // Wait a frame for layout measurements
    requestAnimationFrame(() => {
      scrollToIndex(initialIdx, "instant" as ScrollBehavior);
    });
  }, [images.length, scrollToIndex]);

  // Keep activeIndex synced as user swipes or scrolls the filmstrip
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const centerX = rail.scrollLeft + rail.clientWidth / 2;
        let closestIdx = 0;
        let minDist = Infinity;

        itemRefs.current.forEach((el, idx) => {
          if (!el) return;
          const elCenter = el.offsetLeft + el.offsetWidth / 2;
          const dist = Math.abs(elCenter - centerX);
          if (dist < minDist) {
            minDist = dist;
            closestIdx = idx;
          }
        });

        setActiveIndex(closestIdx);
      });
    };

    rail.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      rail.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, [images.length]);

  // Keyboard navigation for lightbox (and gallery when lightbox closed? Lightbox only so we don't hijack page keys)
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % images.length,
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length,
        );
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, images.length]);

  if (images.length === 0) return null;

  const goPrev = () => {
    const next = activeIndex <= 0 ? images.length - 1 : activeIndex - 1;
    scrollToIndex(next);
  };

  const goNext = () => {
    const next = activeIndex >= images.length - 1 ? 0 : activeIndex + 1;
    scrollToIndex(next);
  };

  const handleCardClick = (idx: number) => {
    if (idx === activeIndex) {
      setLightboxIndex(idx);
    } else {
      scrollToIndex(idx);
    }
  };

  return (
    <div className="relative w-full">
      {/* Main Filmstrip Stage */}
      <div className="relative mx-auto w-full max-w-6xl">
        {/* Desktop floating prev/next controls */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="absolute top-1/2 left-3 z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#8f1b18]/40 bg-[#f7f2e7]/95 text-[#8f1b18] shadow-md backdrop-blur-xs transition-all hover:scale-105 hover:border-[#8f1b18] hover:bg-[#8f1b18] hover:text-[#f7f2e7] active:scale-95 sm:flex lg:left-5"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="absolute top-1/2 right-3 z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#8f1b18]/40 bg-[#f7f2e7]/95 text-[#8f1b18] shadow-md backdrop-blur-xs transition-all hover:scale-105 hover:border-[#8f1b18] hover:bg-[#8f1b18] hover:text-[#f7f2e7] active:scale-95 sm:flex lg:right-5"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </>
        )}

        {/* Native Smooth Scroll-Snap Filmstrip */}
        <div
          ref={railRef}
          className="hero-rail-mask no-scrollbar flex w-full snap-x snap-mandatory items-center gap-3.5 overflow-x-auto py-4 sm:gap-5 sm:py-5"
          style={{
            paddingLeft: "max(16vw, calc(50% - 138px))",
            paddingRight: "max(16vw, calc(50% - 138px))",
          }}
        >
          {images.map((card, idx) => {
            const isActive = idx === activeIndex;
            const dist = Math.abs(idx - activeIndex);

            return (
              <button
                key={card.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => handleCardClick(idx)}
                aria-label={
                  isActive
                    ? `Expand photo ${idx + 1} of ${images.length}`
                    : `Focus photo ${idx + 1} of ${images.length}`
                }
                className={`group relative shrink-0 snap-center cursor-pointer rounded-sm bg-[#f8f3e9] p-1.5 text-left transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c93d1c] sm:p-2 ${
                  isActive
                    ? "z-10 w-[68vw] max-w-[272px] scale-100 opacity-100 ring-2 ring-[#9b2019] shadow-[0_18px_38px_-14px_rgba(35,19,32,0.42)] sm:w-[264px] md:w-[276px]"
                    : dist === 1
                      ? "w-[68vw] max-w-[272px] scale-[0.91] opacity-80 ring-1 ring-[#6e5846]/45 shadow-[0_10px_24px_-14px_rgba(35,19,32,0.28)] hover:opacity-95 sm:w-[264px] md:w-[276px]"
                      : "w-[68vw] max-w-[272px] scale-[0.86] opacity-60 ring-1 ring-[#6e5846]/30 hover:opacity-85 sm:w-[264px] md:w-[276px]"
                }`}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#231320]/10">
                  <img
                    src={card.src}
                    alt={card.alt}
                    draggable={false}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {/* Subtle expand indicator on active photo hover */}
                  {isActive && (
                    <span
                      className="pointer-events-none absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#1a0c16]/65 text-[#f7f2e7] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="15 3 21 3 21 9" />
                        <polyline points="9 21 3 21 3 15" />
                        <line x1="21" y1="3" x2="14" y2="10" />
                        <line x1="3" y1="21" x2="10" y2="14" />
                      </svg>
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Controls + Counter + Dots */}
      {images.length > 1 && (
        <div className="mt-2 flex items-center justify-center gap-3 px-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photo"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#8f1b18]/35 bg-[#f7f2e7]/90 text-[#8f1b18] transition-colors hover:bg-[#8f1b18] hover:text-[#f7f2e7] sm:hidden"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div
            className="flex items-center gap-1.5"
            aria-label="Gallery navigation"
          >
            {images.map((img, i) => (
              <button
                key={img.id}
                type="button"
                onClick={() => scrollToIndex(i)}
                aria-label={`View photo ${i + 1}`}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-250 ${
                  i === activeIndex
                    ? "w-6 bg-gradient-to-r from-[#8f1b18] to-[#df9126]"
                    : "w-1.5 bg-[#8f1b18]/25 hover:bg-[#8f1b18]/50"
                }`}
              />
            ))}
          </div>

          <span className="min-w-[3.2rem] text-center font-mono text-[0.7rem] font-semibold tracking-wider text-[#5a4650]">
            {String(activeIndex + 1).padStart(2, "0")}/
            {String(images.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next photo"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#8f1b18]/35 bg-[#f7f2e7]/90 text-[#8f1b18] transition-colors hover:bg-[#8f1b18] hover:text-[#f7f2e7] sm:hidden"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      )}

      {/* Full-Resolution Uncropped Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && images[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#140911]/92 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo viewer"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#f7f2e7]/25 bg-[#1a0c16]/80 text-[#f7f2e7] transition-colors hover:border-[#e8b954] hover:text-[#e8b954] sm:top-6 sm:right-6"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Lightbox Prev / Next */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(
                      (lightboxIndex - 1 + images.length) % images.length,
                    );
                  }}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-3 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#f7f2e7]/25 bg-[#1a0c16]/80 text-[#f7f2e7] transition-colors hover:border-[#e8b954] hover:text-[#e8b954] sm:left-6"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex + 1) % images.length);
                  }}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-3 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#f7f2e7]/25 bg-[#1a0c16]/80 text-[#f7f2e7] transition-colors hover:border-[#e8b954] hover:text-[#e8b954] sm:right-6"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </>
            )}

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[86dvh] max-w-[92vw] flex-col items-center"
            >
              <div className="overflow-hidden rounded-sm border border-[#e8b954]/35 bg-[#f7f2e7] p-1.5 shadow-2xl sm:p-2">
                <img
                  src={images[lightboxIndex].src}
                  alt={images[lightboxIndex].alt}
                  className="max-h-[78dvh] max-w-[86vw] object-contain"
                />
              </div>
              <p className="mt-3 font-mono text-xs tracking-widest text-[#f7f2e7]/75">
                {lightboxIndex + 1} / {images.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
