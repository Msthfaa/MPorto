"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Award, ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  certificateCategories,
  certificates,
  t,
  uiCopy,
  type Certificate,
  type CertificateCategory,
} from "@/data";
import {
  DoodleDivider,
  DoodleSparkle,
  DoodleTape,
  MarginNote,
  useLanguage,
} from "@/components/doodle";
import {
  Flip,
  SKETCH_EASE,
  ScrollTrigger,
  SplitText,
  gsap,
  refreshScrollTriggerOnFonts,
  useGSAP,
} from "@/lib/gsap";

const CATEGORY_BADGE_CLASS: Record<Certificate["category"], string> = {
  Competitions: "bg-amber text-ink",
  "Leadership & Org": "bg-cobalt text-white",
  "Technical & AI": "bg-cobalt-soft text-cobalt",
};

export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const { locale, isSwitching } = useLanguage();
  const copy = uiCopy[locale].achievements;
  const previewLabel = locale === "id" ? "Pratinjau" : "Preview";

  const [activeCategory, setActiveCategory] = useState<CertificateCategory>("All");
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const filteredCerts =
    activeCategory === "All"
      ? certificates
      : certificates.filter((cert) => cert.category === activeCategory);

  // SplitText masked heading entrance (re-splits cleanly on locale change)
  useGSAP(
    () => {
      if (!headingRef.current) return;
      refreshScrollTriggerOnFonts();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(headingRef.current!, {
          type: "words",
          mask: "words",
          onSplit: (self) => {
            gsap.from(self.words, {
              yPercent: 108,
              duration: 0.65,
              stagger: 0.055,
              ease: SKETCH_EASE,
              scrollTrigger: {
                trigger: headingRef.current,
                start: "top 88%",
                once: true,
              },
            });
          },
        });

        return () => {
          split.revert();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (headingRef.current) {
          gsap.set(headingRef.current, { clearProps: "all" });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [locale], revertOnUpdate: true }
  );

  // GSAP Flip on category filter + ◆———◆ divider hairline expansion
  useGSAP(
    () => {
      refreshScrollTriggerOnFonts();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (flipStateRef.current) {
          const state = flipStateRef.current;
          flipStateRef.current = null;

          Flip.from(state, {
            duration: 0.5,
            ease: SKETCH_EASE,
            stagger: 0.04,
            onEnter: (els) =>
              gsap.fromTo(
                els,
                { opacity: 0, y: 14 },
                { opacity: 1, y: 0, duration: 0.35, ease: SKETCH_EASE }
              ),
            onLeave: (els) =>
              gsap.to(els, {
                opacity: 0,
                y: -8,
                duration: 0.2,
                ease: "power2.in",
              }),
          });
        }

        const dividerLines = gsap.utils.toArray<SVGElement>(
          ".ledger-divider .doodle-divider-line"
        );

        dividerLines.forEach((line) => {
          gsap.fromTo(
            line,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.65,
              ease: SKETCH_EASE,
              scrollTrigger: {
                trigger: line,
                start: "top 90%",
                once: true,
              },
            }
          );
        });

        return () => {
          ScrollTrigger.refresh();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        flipStateRef.current = null;
        gsap.set(".ledger-divider .doodle-divider-line", { scaleX: 1 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [activeCategory] }
  );

  useEffect(() => {
    if (!selectedCert) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCert(null);
      } else if (event.key === "ArrowRight") {
        setSelectedCert((current) => {
          if (!current) return null;
          const idx = certificates.findIndex((c) => c.id === current.id);
          return certificates[(idx + 1) % certificates.length];
        });
      } else if (event.key === "ArrowLeft") {
        setSelectedCert((current) => {
          if (!current) return null;
          const idx = certificates.findIndex((c) => c.id === current.id);
          return certificates[(idx - 1 + certificates.length) % certificates.length];
        });
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selectedCert]);

  const handleSelectCategory = (category: CertificateCategory) => {
    if (category === activeCategory) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReduced) {
      flipStateRef.current = Flip.getState(".cert-flip-row");
    }

    setActiveCategory(category);
  };

  const handleOpenCert = (
    cert: Certificate,
    triggerEl: HTMLButtonElement
  ) => {
    lastTriggerRef.current = triggerEl;
    setSelectedCert(cert);
  };

  const handleStepModal = (direction: 1 | -1) => {
    if (!selectedCert) return;
    const idx = certificates.findIndex((c) => c.id === selectedCert.id);
    const nextIndex = (idx + direction + certificates.length) % certificates.length;
    setSelectedCert(certificates[nextIndex]);
  };

  return (
    <section
      ref={sectionRef}
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative bg-stone text-ink py-12 md:py-14 px-5 sm:px-8 border-t-2 border-ink"
    >
      <div
        data-switching={isSwitching ? "true" : "false"}
        className="lang-swap-shell max-w-6xl mx-auto"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paper ink-border ink-shadow-sm text-xs font-bold uppercase tracking-[0.16em]">
              <DoodleSparkle size={14} className="text-cobalt" />
              <span>{copy.eyebrow}</span>
            </div>

            <div>
              <h2
                ref={headingRef}
                key={locale}
                id="achievements-heading"
                className="font-display text-3xl sm:text-4xl md:text-5xl tracking-tight uppercase leading-[0.95]"
              >
                {copy.headingPrefix}{" "}
                <span className="text-cobalt">{copy.headingAccent}</span>
              </h2>
              <MarginNote
                rotate={-1.5}
                tone="graphite"
                className="block mt-1.5 text-base sm:text-lg"
              >
                {copy.marginNote}
              </MarginNote>
            </div>
          </div>

          {/* Filter Pills */}
          <div
            role="group"
            aria-label={copy.filterAriaLabel}
            className="flex flex-wrap gap-2"
          >
            {certificateCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleSelectCategory(category)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ink-border transition-all cursor-pointer ${
                    isActive
                      ? "bg-cobalt text-white ink-shadow-sm -translate-y-0.5"
                      : "bg-paper text-ink hover:bg-cobalt-soft"
                  }`}
                >
                  {copy.categories[category]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact 2x2 Credential Ledger */}
        <div className="bg-paper rounded-2xl ink-border ink-shadow p-4 sm:p-6">
          <div className="ledger-divider mb-4 text-ink/45">
            <DoodleDivider withCenterSparkle />
          </div>

          <ul
            aria-live="polite"
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {filteredCerts.map((cert, index) => (
              <li
                key={cert.id}
                data-flip-id={cert.id}
                className="cert-flip-row group rounded-xl bg-white/85 ink-border p-4 sm:p-5 flex flex-col justify-between gap-3.5 hover:bg-cobalt-soft/30 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide ink-border ${
                          CATEGORY_BADGE_CLASS[cert.category]
                        }`}
                      >
                        {copy.categories[cert.category]}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-graphite tabular-nums">
                        {t(cert.dateLabel, locale)}
                      </span>
                    </div>
                    <span className="font-display text-lg text-ink/30 tabular-nums leading-none">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-ink leading-snug group-hover:text-cobalt transition-colors">
                    {t(cert.title, locale)}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-graphite">
                    {cert.issuer}
                  </p>
                </div>

                <div className="flex items-center justify-end pt-1">
                  <button
                    type="button"
                    onClick={(e) => handleOpenCert(cert, e.currentTarget)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-paper hover:bg-amber text-ink text-xs font-bold ink-border ink-shadow-sm transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    <Award className="w-3.5 h-3.5 text-cobalt shrink-0" />
                    <span>{previewLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="ledger-divider mt-4 text-ink/40">
            <DoodleDivider />
          </div>
        </div>
      </div>

      {/* Sketchbook Lightbox Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/80 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCert(null);
          }}
        >
          <div className="relative w-full max-w-3xl bg-paper text-ink rounded-2xl ink-border ink-shadow p-5 sm:p-7 max-h-[92vh] overflow-y-auto">
            {/* Tape accents */}
            <DoodleTape
              rotation={-6}
              variant="cobalt"
              className="hidden sm:block absolute -top-3 left-6"
            />
            <DoodleTape
              rotation={5}
              variant="amber"
              className="hidden sm:block absolute -top-3 right-14"
            />

            {/* Top Bar */}
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide ink-border ${
                      CATEGORY_BADGE_CLASS[selectedCert.category]
                    }`}
                  >
                    {copy.categories[selectedCert.category]}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-graphite tabular-nums">
                    {t(selectedCert.dateLabel, locale)}
                  </span>
                </div>
                <h3
                  id="cert-modal-title"
                  className="text-xl sm:text-2xl font-extrabold text-ink leading-tight"
                >
                  {t(selectedCert.title, locale)}
                </h3>
                <p className="text-sm font-medium text-graphite">
                  {t(selectedCert.role, locale)} — {selectedCert.issuer}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label={copy.closeModalAria}
                className="w-10 h-10 rounded-xl bg-stone hover:bg-cobalt hover:text-white text-ink flex items-center justify-center ink-border ink-shadow-sm transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Sanitized Certificate Preview */}
            <div className="relative w-full aspect-[1400/989] rounded-xl overflow-hidden ink-border bg-stone">
              <Image
                src={selectedCert.image}
                alt={`${t(selectedCert.title, locale)} — ${selectedCert.issuer}`}
                fill
                sizes="(max-width: 768px) 95vw, 720px"
                className="object-contain"
                priority
              />
            </div>

            {/* Bottom Navigation & Highlight */}
            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-graphite leading-relaxed">
                {t(selectedCert.highlight, locale)}
              </p>
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={() => handleStepModal(-1)}
                  aria-label={copy.prevButton}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-stone hover:bg-amber text-ink text-xs font-bold ink-border cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{copy.prevButton}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleStepModal(1)}
                  aria-label={copy.nextButton}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-stone hover:bg-amber text-ink text-xs font-bold ink-border cursor-pointer"
                >
                  <span>{copy.nextButton}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
