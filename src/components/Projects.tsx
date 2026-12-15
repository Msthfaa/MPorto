"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Layers, ShieldCheck } from "lucide-react";
import {
  featuredProject,
  projectCategories,
  projects,
  type Project,
  type ProjectCategory,
  type ProjectLink,
} from "@/data/projects";
import { t, uiCopy, type Locale } from "@/data/i18n";
import {
  DoodleSparkle,
  DoodleTape,
  DoodleUnderline,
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

const secondaryProjects = projects.filter((project) => !project.featured);

function RepoIcon({ type }: { type: ProjectLink["type"] }) {
  if (type === "github") {
    return (
      <svg
        width={14}
        height={14}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.65 3.01 8.59 7.19 9.98.52.1.71-.23.71-.5v-1.76c-2.92.64-3.54-1.41-3.54-1.41-.48-1.22-1.17-1.54-1.17-1.54-.95-.65.07-.64.07-.64 1.05.08 1.61 1.08 1.61 1.08.94 1.61 2.46 1.14 3.06.87.09-.68.37-1.14.67-1.4-2.33-.27-4.78-1.17-4.78-5.19 0-1.15.41-2.08 1.08-2.82-.11-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.08a10.02 10.02 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.52.1 2.79.67.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.33.72.97.72 1.96v2.9c0 .27.19.6.72.5A10.51 10.51 0 0 0 22.5 12C22.5 6.2 17.8 1.5 12 1.5Z" />
      </svg>
    );
  }

  if (type === "gitlab") {
    return (
      <svg
        width={14}
        height={14}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M22.65 14.39 12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0 1 18.6 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.51L23 13.45a.84.84 0 0 1-.35.94Z" />
      </svg>
    );
  }

  return <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
}

const SKETCH_SORT_BARS = [
  { val: 28, state: "sorted" },
  { val: 44, state: "sorted" },
  { val: 76, state: "active" },
  { val: 58, state: "pivot" },
  { val: 92, state: "active" },
  { val: 64, state: "idle" },
  { val: 84, state: "idle" },
] as const;

const BINARY_SEARCH_CELLS = [
  { val: 12, ptr: null },
  { val: 27, ptr: "L" },
  { val: 34, ptr: null },
  { val: 48, ptr: "mid" },
  { val: 61, ptr: null },
  { val: 73, ptr: "R" },
] as const;

/**
 * Compact Crisp Sketchbook DSA Visualizer preview for Digital Library Ultimate.
 */
function AlgorithmSketchPreview({ locale }: { locale: Locale }) {
  const vizCopy = uiCopy[locale].projectDetail.visualizer;

  return (
    <div className="relative w-full h-full bg-paper sketch-dot-grid p-3.5 flex flex-col justify-between select-none overflow-hidden">
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-ink/20 pb-1.5">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-amber border border-ink" />
          <span className="w-2 h-2 rounded-full bg-cobalt border border-ink" />
          <span className="ml-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
            {vizCopy.quickSort} · {vizCopy.binarySearch}
          </span>
        </div>
        <span className="font-hand text-xs font-bold text-cobalt -rotate-2">
          O(n log n)
        </span>
      </div>

      {/* Compact Sort Bars */}
      <div className="relative z-10 h-16 flex items-end gap-1.5 pt-2">
        {SKETCH_SORT_BARS.map((bar, idx) => {
          const fillClass =
            bar.state === "pivot"
              ? "bg-amber text-ink"
              : bar.state === "active"
                ? "bg-cobalt text-white"
                : bar.state === "sorted"
                  ? "bg-obsidian text-paper"
                  : "bg-stone text-ink";

          return (
            <div
              key={idx}
              className="flex-1 flex flex-col items-center justify-end h-full"
            >
              <div
                className={`w-full rounded-t border-[1.5px] border-ink transition-transform duration-300 group-hover:scale-y-105 origin-bottom flex items-start justify-center pt-0.5 ${fillClass}`}
                style={{ height: `${bar.val}%` }}
              >
                <span className="font-mono text-[8px] font-bold leading-none tabular-nums">
                  {bar.val}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Compact Binary Search Strip */}
      <div className="relative z-10 grid grid-cols-6 gap-1 pt-1.5 border-t border-ink/15">
        {BINARY_SEARCH_CELLS.map((cell) => {
          const isMid = cell.ptr === "mid";
          const isBound = cell.ptr === "L" || cell.ptr === "R";

          return (
            <div key={cell.val} className="flex flex-col items-center">
              <div
                className={`w-full py-0.5 rounded text-center font-mono text-[9px] font-bold border border-ink tabular-nums ${
                  isMid
                    ? "bg-amber text-ink"
                    : isBound
                      ? "bg-cobalt text-white"
                      : "bg-white text-ink/75"
                }`}
              >
                {cell.val}
              </div>
              <span
                className={`font-mono text-[8px] font-bold leading-tight ${
                  isMid
                    ? "text-cobalt"
                    : isBound
                      ? "text-ink"
                      : "text-transparent"
                }`}
              >
                {cell.ptr ?? "."}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CompactProjectCard({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const copy = uiCopy[locale].projects;
  const title = t(project.title, locale);
  const subtitle = t(project.subtitle, locale);
  const period = t(project.period, locale);
  const summary = t(project.summary, locale);
  const isContainPreview = project.slug === "sela";

  return (
    <article
      data-flip-id={project.slug}
      className="project-flip-card flex flex-col"
    >
      <div className="group h-full rounded-2xl bg-white ink-border ink-shadow overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1">
        {/* Compact Visual */}
        <Link
          href={`/projects/${project.slug}`}
          className="relative aspect-[16/10] w-full border-b-2 border-ink bg-paper overflow-hidden block shrink-0"
        >
          <div className="absolute top-2.5 left-2.5 z-20">
            <span className="px-2.5 py-0.5 rounded-full bg-cobalt-soft text-cobalt border border-ink text-[10px] font-bold uppercase tracking-wide">
              {copy.categories[project.category]}
            </span>
          </div>
          <div className="absolute top-2.5 right-2.5 z-20">
            <span className="px-2 py-0.5 rounded-full bg-obsidian text-paper text-[10px] font-mono tabular-nums">
              {period}
            </span>
          </div>

          {project.hasPreviewImage &&
          project.previewVariant !== "algorithm-visualizer" ? (
            <Image
              src={project.image}
              alt={`${title} — ${subtitle}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={`${
                isContainPreview
                  ? "object-contain p-3 bg-paper"
                  : "object-cover object-top"
              } transition-transform duration-500 group-hover:scale-[1.03]`}
            />
          ) : (
            <div className="w-full h-full pt-7">
              <AlgorithmSketchPreview locale={locale} />
            </div>
          )}
        </Link>

        {/* Essence-Only Body */}
        <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3">
          <div className="space-y-1.5">
            <h3 className="font-display text-xl sm:text-2xl uppercase tracking-tight leading-tight text-ink">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-graphite leading-snug line-clamp-2">
              {summary}
            </p>
          </div>

          <div className="space-y-3 pt-2 border-t border-ink/10">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded bg-stone border border-ink/40 text-[11px] font-semibold text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber text-ink text-xs font-bold ink-border ink-shadow-sm hover:-translate-y-0.5 transition-transform"
              >
                <span>{copy.readCaseStudy}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>

              {project.links.length > 0 && (
                <div className="flex items-center gap-1.5">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-paper text-ink text-xs font-semibold border border-ink hover:bg-obsidian hover:text-paper transition-colors"
                    >
                      <RepoIcon type={link.type} />
                      <span>{t(link.label, locale)}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const { locale, isSwitching } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const copy = uiCopy[locale].projects;

  const filteredSecondary =
    activeCategory === "All"
      ? secondaryProjects
      : secondaryProjects.filter(
          (project) => project.category === activeCategory
        );

  const featuredTitle = t(featuredProject.title, locale);
  const featuredPeriod = t(featuredProject.period, locale);
  const featuredSummary = t(featuredProject.summary, locale);

  const pipelineHint =
    locale === "id"
      ? "Arsitektur telemetri 5 tahap & studi kasus lengkap di dalam →"
      : "Full 5-stage telemetry architecture & case study inside →";

  const handleCategoryChange = (nextCategory: ProjectCategory) => {
    if (nextCategory === activeCategory) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReducedMotion) {
      flipStateRef.current = Flip.getState(".project-flip-card");
    } else {
      flipStateRef.current = null;
    }

    setActiveCategory(nextCategory);
  };

  // SplitText masked heading
  useGSAP(
    () => {
      const headingEl = headingRef.current;
      if (!headingEl) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(headingEl, {
          type: "words",
          mask: "words",
          autoSplit: true,
          onSplit: (self) => {
            gsap.from(self.words, {
              yPercent: 110,
              duration: 0.65,
              stagger: 0.05,
              ease: SKETCH_EASE,
              clearProps: "transform",
              scrollTrigger: {
                trigger: headingEl,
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
        gsap.set(headingEl, { opacity: 1, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [locale], revertOnUpdate: true }
  );

  // Scroll choreography: underline, compact flagship, & card entrance
  useGSAP(
    () => {
      refreshScrollTriggerOnFonts();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const underlinePaths = gsap.utils.toArray<SVGGeometryElement>(
          ".projects-header-underline .draw-svg"
        );
        if (underlinePaths.length > 0) {
          gsap.fromTo(
            underlinePaths,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 0.75,
              stagger: 0.12,
              ease: SKETCH_EASE,
              scrollTrigger: {
                trigger: ".projects-header",
                start: "top 85%",
                once: true,
              },
            }
          );
        }

        gsap.from(".flagship-card", {
          y: 22,
          scale: 0.985,
          duration: 0.65,
          ease: SKETCH_EASE,
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".flagship-card",
            start: "top 86%",
            once: true,
          },
        });

        const cards = gsap.utils.toArray<HTMLElement>(".project-flip-card");
        if (cards.length > 0) {
          gsap.from(cards, {
            y: 28,
            scale: 0.96,
            opacity: 0,
            duration: 0.55,
            stagger: 0.06,
            ease: SKETCH_EASE,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".projects-grid",
              start: "top 86%",
              once: true,
            },
          });
        }
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".draw-svg", { drawSVG: "100%" });
        gsap.set(".flagship-card, .project-flip-card", {
          y: 0,
          scale: 1,
          opacity: 1,
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // GSAP Flip smooth category filtering
  useGSAP(
    () => {
      if (!flipStateRef.current) return;

      const state = flipStateRef.current;
      flipStateRef.current = null;

      Flip.from(state, {
        duration: 0.5,
        ease: SKETCH_EASE,
        stagger: 0.04,
        scale: true,
        nested: true,
        clearProps: "transform,opacity",
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { opacity: 0, scale: 0.92, y: 14 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.35,
              ease: SKETCH_EASE,
              clearProps: "transform,opacity",
            }
          ),
        onComplete: () => {
          ScrollTrigger.refresh();
        },
      });
    },
    { scope: sectionRef, dependencies: [activeCategory] }
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative bg-paper text-ink py-12 md:py-16 px-4 sm:px-6 lg:px-8 border-t-2 border-ink"
    >
      <div
        className="max-w-6xl mx-auto lang-swap-shell"
        data-switching={isSwitching ? "true" : "false"}
      >
        {/* Compact Section Header */}
        <div className="projects-header flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cobalt text-white text-[11px] font-bold uppercase tracking-widest">
                <DoodleSparkle size={12} className="text-amber" />
                {copy.eyebrow}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-stone ink-border text-[11px] font-mono font-bold tabular-nums">
                0{projects.length} {copy.caseStudiesSuffix}
              </span>
            </div>

            <div className="inline-block">
              <h2
                key={locale}
                ref={headingRef}
                className="font-display text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight leading-[0.94] text-ink"
              >
                {copy.headingPrefix} {copy.headingAccent}
              </h2>
              <DoodleUnderline
                variant="double"
                strokeWidth={2.5}
                className="projects-header-underline text-cobalt mt-1 max-w-[240px]"
              />
            </div>

            <p className="text-graphite text-sm max-w-xl mt-2.5">
              {copy.description}
            </p>
          </div>

          <MarginNote
            rotate={-2}
            tone="cobalt"
            className="text-base sm:text-lg md:text-right shrink-0"
          >
            {copy.marginNote}
          </MarginNote>
        </div>

        {/* Flagship Compact Banner Card */}
        <article className="flagship-card relative rounded-2xl bg-white ink-border ink-shadow p-5 sm:p-6 lg:p-7 mb-10">
          <DoodleTape
            variant="cobalt"
            rotation={-5}
            className="absolute -top-3.5 left-5 sm:left-7 z-20"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-1">
            {/* Left Essence */}
            <div className="lg:col-span-7 space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber text-ink ink-border text-[11px] font-extrabold uppercase tracking-wider">
                  <Layers className="w-3 h-3" aria-hidden="true" />
                  {copy.flagshipBadge}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-stone border border-ink/60 text-[11px] font-bold text-ink">
                  {featuredProject.organization} · {featuredPeriod}
                </span>
                {featuredProject.isConfidential && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cobalt-soft text-cobalt border border-cobalt/40 text-[11px] font-semibold">
                    <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                    {copy.sanitizedBadge}
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight leading-tight text-ink">
                  {featuredTitle}
                </h3>
                <p className="text-sm text-graphite leading-relaxed mt-1.5">
                  {featuredSummary}
                </p>
                <p className="font-hand text-base text-cobalt font-semibold mt-1">
                  {pipelineHint}
                </p>
              </div>

              {/* 3 Compact Metric Pills */}
              {featuredProject.metrics && (
                <div className="flex flex-wrap gap-2">
                  {featuredProject.metrics.slice(0, 3).map((metric) => (
                    <div
                      key={metric.label.en}
                      className="inline-flex items-baseline gap-1.5 px-3 py-1 rounded-lg bg-paper border border-ink/70 text-xs"
                    >
                      <span className="font-extrabold text-ink tabular-nums">
                        {t(metric.value, locale)}
                      </span>
                      <span className="text-graphite text-[11px]">
                        {t(metric.label, locale)}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Max 5 Tech Chips */}
              <div className="flex flex-wrap gap-1.5">
                {featuredProject.techStack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded bg-stone border border-ink/40 text-[11px] font-semibold text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-0.5">
                <Link
                  href={`/projects/${featuredProject.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-cobalt text-white text-xs sm:text-sm font-bold ink-border ink-shadow-sm hover:-translate-y-0.5 transition-transform"
                >
                  <span>{copy.exploreCaseStudy}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Preview (Clickable) */}
            <div className="lg:col-span-5">
              <Link
                href={`/projects/${featuredProject.slug}`}
                aria-label={`${copy.exploreCaseStudy}: ${featuredTitle}`}
                className="group block rounded-xl bg-paper ink-border ink-shadow-sm overflow-hidden hover:-translate-y-0.5 transition-transform"
              >
                <div className="bg-obsidian text-paper px-3 py-1.5 flex items-center justify-between text-[10px] font-mono">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber" />
                    <span className="w-2 h-2 rounded-full bg-cobalt" />
                    <span className="ml-1.5 text-paper/85">
                      mtc-app · factory-ops.png
                    </span>
                  </div>
                  <span className="text-amber font-bold">8 MODULES</span>
                </div>
                <div className="relative aspect-[16/10] w-full bg-paper overflow-hidden">
                  <Image
                    src={featuredProject.image}
                    alt={`${featuredTitle} — ${copy.sanitizedBadge}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </Link>
            </div>
          </div>
        </article>

        {/* Secondary Projects Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-baseline gap-2.5">
            <h3 className="font-display text-2xl uppercase tracking-tight text-ink">
              {copy.moreBuildsHeading}
            </h3>
            <span className="text-xs font-mono text-graphite tabular-nums">
              ({filteredSecondary.length}/{secondaryProjects.length})
            </span>
          </div>

          <div
            role="group"
            aria-label={copy.filterAriaLabel}
            className="flex flex-wrap gap-1.5"
          >
            {projectCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-3 py-1 rounded-full text-xs font-bold border-2 border-ink transition-all cursor-pointer ${
                    isSelected
                      ? "bg-cobalt text-white ink-shadow-sm -translate-y-0.5"
                      : "bg-white text-ink hover:bg-stone"
                  }`}
                >
                  {copy.categories[category]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact 3-Column GSAP Flip Grid */}
        <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSecondary.map((project) => (
            <CompactProjectCard
              key={project.slug}
              project={project}
              locale={locale}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
