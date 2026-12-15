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
  Competitions: "bg-ochre text-ink",
  "Leadership & Org": "bg-forest text-paper",
  "Technical & AI": "bg-coral text-paper",
};

export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const { locale, isSwitching } = useLanguage();
  const copy = uiCopy[locale].achievements;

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
                { opacity: 0, y: 16 },
                { opacity: 1, y: 0, duration: 0.35, ease: SKETCH_EASE }
              ),
            onLeave: (els) =>
              gsap.to(els, {
                opacity: 0,
                y: -10,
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
      className="relative bg-stone text-ink py-20 sm:py-28 px-5 sm:px-8 border-t-2 border-ink"
    >
      <div
        data-switching={isSwitching ? "true" : "false"}
        className="lang-swap-shell max-w-6xl mx-auto"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paper ink-border ink-shadow-sm text-xs font-bold uppercase tracking-[0.16em]">
              <DoodleSparkle size={14} className="text-coral" />
              <span>{copy.eyebrow}</span>
            </div>

            <div className="relative">
              <h2
                ref={headingRef}
                key={locale}
                id="achievements-heading"
                className="font-display text-4xl sm:text-5xl md:text-6xl tracking-tight uppercase leading-[0.95]"
              >
                {copy.headingPrefix}{" "}
                <span className="text-forest">{copy.headingAccent}</span>
              </h2>
              <MarginNote
                rotate={-2}
                tone="graphite"
                className="block mt-2 text-lg sm:text-xl"
              >
                {copy.marginNote}
              </MarginNote>
            </div>
          </div>

          {/* Filter Pills */}
          <div
            role="group"
            aria-label={copy.filterAriaLabel}
            className="flex flex-wrap gap-2.5"
          >
            {certificateCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleSelectCategory(category)}
                  aria-pressed={isActive}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold ink-border transition-all cursor-pointer ${
                    isActive
                      ? "bg-ochre text-ink ink-shadow-sm -translate-y-0.5"
                      : "bg-paper text-ink hover:bg-ochre/25"
                  }`}
                >
                  {copy.categories[category]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Annotated Ledger Rows */}
        <div className="bg-paper/80 rounded-2xl ink-border ink-shadow p-5 sm:p-8">
          <div className="ledger-divider mb-2 text-ink/70">
            <DoodleDivider withCenterSparkle />
          </div>

          <ul className="divide-y-0" aria-live="polite">
            {filteredCerts.map((cert, index) => (
              <li
                key={cert.id}
                data-flip-id={cert.id}
                className="cert-flip-row group"
              >
                <div className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start md:items-center">
                  {/* Index & Date */}
                  <div className="md:col-span-3 flex flex-wrap md:flex-col items-center md:items-start gap-2.5">
                    <span className="font-display text-2xl text-ink/35 tabular-nums leading-none">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-graphite tabular-nums">
                        {t(cert.dateLabel, locale)}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide ink-border ${
                          CATEGORY_BADGE_CLASS[cert.category]
                        }`}
                      >
                        {copy.categories[cert.category]}
                      </span>
                    </div>
                  </div>

                  {/* Title, Issuer & Highlight */}
                  <div className="md:col-span-6 space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-bold text-ink leading-snug group-hover:text-forest transition-colors">
                      {t(cert.title, locale)}
                    </h3>
                    <p className="text-sm font-semibold text-graphite">
                      {t(cert.role, locale)} ·{" "}
                      <span className="text-ink">{cert.issuer}</span>
                    </p>
                    <p className="text-sm text-graphite leading-relaxed">
                      {t(cert.highlight, locale)}
                    </p>
                    {cert.sketchNote && (
                      <MarginNote
                        rotate={-1}
                        tone="coral"
                        className="text-base pt-0.5"
                      >
                        ↳ {t(cert.sketchNote, locale)}
                      </MarginNote>
                    )}
                  </div>

                  {/* Inspect Trigger */}
                  <div className="md:col-span-3 flex md:justify-end">
                    <button
                      type="button"
                      onClick={(e) => handleOpenCert(cert, e.currentTarget)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-paper hover:bg-ochre text-ink text-sm font-bold ink-border ink-shadow-sm transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                    >
                      <Award className="w-4 h-4 text-coral shrink-0" />
                      <span>{copy.inspectButton}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                </div>

                <div className="ledger-divider text-ink/60">
                  <DoodleDivider />
                </div>
              </li>
            ))}
          </ul>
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
            {/* Kraft tape accents */}
            <DoodleTape
              rotation={-6}
              variant="kraft"
              className="hidden sm:block absolute -top-3 left-6"
            />
            <DoodleTape
              rotation={5}
              variant="ochre"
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
                className="w-10 h-10 rounded-xl bg-stone hover:bg-coral hover:text-paper text-ink flex items-center justify-center ink-border ink-shadow-sm transition-colors shrink-0 cursor-pointer"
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
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-stone hover:bg-ochre text-ink text-xs font-bold ink-border cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{copy.prevButton}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleStepModal(1)}
                  aria-label={copy.nextButton}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-stone hover:bg-ochre text-ink text-xs font-bold ink-border cursor-pointer"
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
