"use client";

import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Layers,
  ShieldCheck,
} from "lucide-react";
import {
  featuredProject,
  projectCategories,
  projects,
  type PipelineStep,
  type Project,
  type ProjectCategory,
  type ProjectLink,
} from "@/data/projects";
import { t, uiCopy, type Locale } from "@/data/i18n";
import {
  DoodleDivider,
  DoodleSparkle,
  DoodleTape,
  DoodleUnderline,
  MarginNote,
  useLanguage,
} from "@/components/doodle";
import {
  DOODLE_WIGGLE,
  Flip,
  SKETCH_EASE,
  ScrollTrigger,
  SplitText,
  gsap,
  refreshScrollTriggerOnFonts,
  useGSAP,
} from "@/lib/gsap";

const secondaryProjects = projects.filter((project) => !project.featured);

const PIPELINE_BUS_PATH =
  "M30 22 C150 8, 250 36, 360 22 C470 8, 560 36, 670 22 C780 8, 880 34, 970 22";

const PIPELINE_ACCENT_STYLES: Record<
  PipelineStep["accent"],
  { idle: string; active: string; badge: string }
> = {
  ink: {
    idle: "bg-paper hover:bg-ink/5 text-ink border-ink",
    active: "bg-obsidian text-paper border-ink ink-shadow-sm -translate-y-0.5",
    badge: "bg-stone text-ink border-ink/30",
  },
  ochre: {
    idle: "bg-paper hover:bg-ochre/15 text-ink border-ink",
    active: "bg-ochre text-ink border-ink ink-shadow-sm -translate-y-0.5",
    badge: "bg-ochre/25 text-ink border-ink/30",
  },
  coral: {
    idle: "bg-paper hover:bg-coral/10 text-ink border-ink",
    active: "bg-coral text-paper border-ink ink-shadow-sm -translate-y-0.5",
    badge: "bg-coral/15 text-coral border-coral/40",
  },
  forest: {
    idle: "bg-paper hover:bg-forest/10 text-ink border-ink",
    active: "bg-forest text-paper border-ink ink-shadow-sm -translate-y-0.5",
    badge: "bg-forest/15 text-forest border-forest/40",
  },
};

function RepoIcon({ type }: { type: ProjectLink["type"] }) {
  if (type === "github") {
    return (
      <svg
        width={15}
        height={15}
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
        width={15}
        height={15}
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

/**
 * Hand-drawn connector arrow between architecture pipeline nodes.
 * Animated via GSAP DrawSVGPlugin on scroll entry.
 */
function PipelineConnectorArrow() {
  return (
    <div
      aria-hidden="true"
      className="hidden lg:flex items-center justify-center w-8 shrink-0 text-ink"
    >
      <svg
        width={32}
        height={24}
        viewBox="0 0 36 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        <path
          className="pipeline-arrow-draw draw-svg"
          d="M2 13C11 10 21 10 31 12"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="pipeline-arrow-draw draw-svg"
          d="M24 6.5L32.5 12.2L24.5 18"
          stroke="#D95D39"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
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
  { val: 19, ptr: null },
  { val: 27, ptr: "L" },
  { val: 34, ptr: null },
  { val: 48, ptr: "mid" },
  { val: 61, ptr: null },
  { val: 73, ptr: "R" },
] as const;

/**
 * Bespoke ink-and-ochre Doodle Sketch UI Preview for Digital Library Ultimate
 * (replaces any generic placeholder when hasPreviewImage is false).
 */
function AlgorithmSketchPreview({ locale }: { locale: Locale }) {
  const vizCopy = uiCopy[locale].projectDetail.visualizer;

  return (
    <div className="relative w-full h-full bg-paper p-4 sm:p-5 flex flex-col justify-between select-none overflow-hidden">
      {/* Dot-grid sketchbook background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-35 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#181A17 0.75px, transparent 0.75px)",
          backgroundSize: "14px 14px",
        }}
      />

      {/* Top mini sketch bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-ink/20 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-coral border border-ink" />
          <span className="w-2.5 h-2.5 rounded-full bg-ochre border border-ink" />
          <span className="w-2.5 h-2.5 rounded-full bg-forest border border-ink" />
          <span className="ml-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">
            {vizCopy.quickSort} &amp; {vizCopy.binarySearch}
          </span>
        </div>
        <span className="font-hand text-sm font-semibold text-coral -rotate-2">
          O(n log n)
        </span>
      </div>

      {/* Sorting Bars + Hand-drawn Swap Arc */}
      <div className="relative z-10 my-2.5 px-1">
        <div className="flex items-center justify-between text-[10px] font-mono text-graphite mb-1">
          <span>pivot = 58</span>
          <span className="tabular-nums text-ink font-semibold">
            {locale === "id" ? "tukar: 04 · bdg: 11" : "swaps: 04 · cmp: 11"}
          </span>
        </div>

        <div className="relative h-24 sm:h-28 flex items-end gap-2 pt-5">
          {/* Hand-drawn swap arc connecting active bars */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 28"
            className="absolute top-0 left-[26%] w-[44%] h-7 overflow-visible pointer-events-none"
            fill="none"
          >
            <path
              d="M6 24C28 4 64 4 86 22"
              stroke="#D95D39"
              strokeWidth={1.8}
              strokeDasharray="4 3"
              strokeLinecap="round"
            />
            <path
              d="M80 18L87 23L88 15"
              stroke="#D95D39"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {SKETCH_SORT_BARS.map((bar, idx) => {
            const fillClass =
              bar.state === "pivot"
                ? "bg-coral text-paper"
                : bar.state === "active"
                  ? "bg-ochre text-ink"
                  : bar.state === "sorted"
                    ? "bg-forest text-paper"
                    : "bg-stone text-ink";

            return (
              <div
                key={idx}
                className="flex-1 flex flex-col items-center justify-end h-full gap-1"
              >
                <div
                  className={`w-full rounded-t-md border-[1.5px] border-ink transition-transform duration-300 group-hover:scale-y-105 origin-bottom flex items-start justify-center pt-0.5 ${fillClass}`}
                  style={{ height: `${bar.val}%` }}
                >
                  <span className="font-mono text-[9px] font-bold leading-none tabular-nums">
                    {bar.val}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Binary Search Cursor Strip */}
      <div className="relative z-10 border-t border-ink/20 pt-2">
        <div className="flex items-center justify-between text-[10px] font-mono mb-1.5">
          <span className="text-graphite">
            {vizCopy.binarySearch} · {vizCopy.targetLabel.toLowerCase()} = 48
          </span>
          <span className="px-1.5 py-0.5 rounded bg-ochre/35 border border-ink/40 text-ink font-semibold">
            mid = 4
          </span>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {BINARY_SEARCH_CELLS.map((cell) => {
            const isMid = cell.ptr === "mid";
            const isBound = cell.ptr === "L" || cell.ptr === "R";

            return (
              <div key={cell.val} className="flex flex-col items-center gap-0.5">
                <div
                  className={`w-full py-1 rounded text-center font-mono text-[10px] font-bold border-[1.5px] border-ink tabular-nums ${
                    isMid
                      ? "bg-ochre text-ink shadow-[1.5px_1.5px_0_#181A17]"
                      : isBound
                        ? "bg-forest text-paper"
                        : "bg-stone/70 text-ink/75"
                  }`}
                >
                  {cell.val}
                </div>
                <span
                  className={`font-mono text-[9px] font-bold leading-none ${
                    isMid
                      ? "text-coral"
                      : isBound
                        ? "text-forest"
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
    </div>
  );
}

function getCardColSpan(index: number, total: number): string {
  if (total === 1) return "md:col-span-10 md:col-start-2";
  if (total === 2) return "md:col-span-6";
  if (total === 5 && index === 4) return "md:col-span-12";

  const pattern = [
    "md:col-span-7",
    "md:col-span-5",
    "md:col-span-5",
    "md:col-span-7",
  ];
  return pattern[index % pattern.length];
}

function SecondaryProjectCard({
  project,
  index,
  total,
  locale,
}: {
  project: Project;
  index: number;
  total: number;
  locale: Locale;
}) {
  const copy = uiCopy[locale].projects;
  const title = t(project.title, locale);
  const subtitle = t(project.subtitle, locale);
  const period = t(project.period, locale);
  const summary = t(project.summary, locale);
  const sketchNote = t(project.sketchNote, locale);

  const isWideHorizontal = total === 5 && index === 4;
  const tiltClass =
    isWideHorizontal
      ? ""
      : index % 2 === 0
        ? "md:-rotate-1 md:hover:rotate-0"
        : "md:rotate-1 md:hover:rotate-0";

  const isContainPreview = project.slug === "sela";

  return (
    <article
      data-flip-id={project.slug}
      className={`project-flip-card ${getCardColSpan(index, total)}`}
    >
      <div
        className={`group h-full rounded-2xl bg-stone ink-border ink-shadow overflow-hidden flex flex-col ${
          isWideHorizontal ? "md:flex-row" : ""
        } ${tiltClass} transition-all duration-300 hover:-translate-y-1`}
      >
        {/* Visual Frame */}
        <div
          className={`relative border-b-2 border-ink bg-paper overflow-hidden shrink-0 ${
            isWideHorizontal
              ? "md:w-[46%] md:border-b-0 md:border-r-2 aspect-[16/10] md:aspect-auto md:min-h-[270px]"
              : "aspect-[16/10] w-full"
          }`}
        >
          {/* Floating period + category chips */}
          <div className="absolute top-3 left-3 z-20 flex flex-wrap items-center gap-1.5">
            <span className="px-2.5 py-1 rounded-full bg-paper/95 text-ink border-[1.5px] border-ink text-[11px] font-bold tracking-wide uppercase shadow-[1.5px_1.5px_0_#181A17]">
              {copy.categories[project.category]}
            </span>
          </div>
          <div className="absolute top-3 right-3 z-20">
            <span className="px-2.5 py-1 rounded-full bg-obsidian text-paper border-[1.5px] border-ink text-[11px] font-mono tabular-nums">
              {period}
            </span>
          </div>

          {project.hasPreviewImage &&
          project.previewVariant !== "algorithm-visualizer" ? (
            <Image
              src={project.image}
              alt={`${title} — ${subtitle}`}
              fill
              sizes={
                isWideHorizontal
                  ? "(max-width: 768px) 100vw, 46vw"
                  : "(max-width: 768px) 100vw, 50vw"
              }
              className={`${
                isContainPreview
                  ? "object-contain p-4 bg-paper"
                  : "object-cover object-top"
              } transition-transform duration-500 group-hover:scale-[1.03]`}
            />
          ) : (
            <div className="w-full h-full pt-8">
              <AlgorithmSketchPreview locale={locale} />
            </div>
          )}
        </div>

        {/* Content Area */}
        <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                {project.organization && (
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-forest mb-1">
                    {project.organization}
                  </p>
                )}
                <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight leading-none text-ink">
                  {title}
                </h3>
              </div>
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`${copy.readCaseStudy}: ${title}`}
                className="w-9 h-9 rounded-full bg-paper ink-border flex items-center justify-center text-ink group-hover:bg-ochre transition-colors shrink-0"
              >
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <p className="text-xs sm:text-sm font-semibold text-graphite mt-1.5">
              {subtitle}
            </p>

            <p className="text-sm text-ink/85 leading-relaxed mt-3">
              {summary}
            </p>

            <MarginNote
              rotate={index % 2 === 0 ? -1.5 : 1.5}
              tone="coral"
              className="text-base mt-2.5 block"
            >
              “{sketchNote}”
            </MarginNote>
          </div>

          <div className="space-y-4 pt-2 border-t border-ink/15">
            {/* Tech stack pills */}
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded-md bg-paper border border-ink/60 text-[11px] font-semibold text-ink"
                >
                  {tech}
                </span>
              ))}
              {project.techStack.length > 5 && (
                <span className="px-2 py-0.5 rounded-md bg-paper/60 border border-ink/30 text-[11px] font-mono text-graphite">
                  +{project.techStack.length - 5}
                </span>
              )}
            </div>

            {/* Footer CTAs */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-ochre text-ink text-xs sm:text-sm font-bold ink-border ink-shadow-sm hover:-translate-y-0.5 hover:bg-ochre/90 transition-transform"
              >
                <span>{copy.readCaseStudy}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>

              {project.links.length > 0 && (
                <div className="flex items-center gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-paper text-ink text-xs font-semibold ink-border hover:bg-obsidian hover:text-paper transition-colors"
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
  const pipelineBusPathRef = useRef<SVGPathElement>(null);
  const pipelinePulseRef = useRef<SVGGElement>(null);
  const pipelineInspectorRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const { locale, isSwitching } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const copy = uiCopy[locale].projects;
  const pipelineSteps = featuredProject.pipelineSteps ?? [];
  const [activeStepId, setActiveStepId] = useState<string>(
    pipelineSteps[0]?.id ?? ""
  );

  const activeStep =
    pipelineSteps.find((step) => step.id === activeStepId) ?? pipelineSteps[0];

  const filteredSecondary =
    activeCategory === "All"
      ? secondaryProjects
      : secondaryProjects.filter(
          (project) => project.category === activeCategory
        );

  const featuredTitle = t(featuredProject.title, locale);
  const featuredSubtitle = t(featuredProject.subtitle, locale);
  const featuredPeriod = t(featuredProject.period, locale);
  const featuredProblem = t(featuredProject.problem, locale);
  const featuredSolution = t(featuredProject.solution, locale);
  const featuredSketchNote = t(featuredProject.sketchNote, locale);
  const featuredVisibility = featuredProject.visibilityNote
    ? t(featuredProject.visibilityNote, locale)
    : null;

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

  const handleStepSelect = (
    stepId: string,
    event: MouseEvent<HTMLButtonElement>
  ) => {
    setActiveStepId(stepId);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    gsap.fromTo(
      event.currentTarget,
      { scale: 0.96, rotation: -1.8 },
      {
        scale: 1,
        rotation: 0,
        duration: 0.45,
        ease: DOODLE_WIGGLE,
        clearProps: "transform",
      }
    );

    if (pipelineInspectorRef.current) {
      gsap.fromTo(
        pipelineInspectorRef.current,
        { y: 6, opacity: 0.78 },
        {
          y: 0,
          opacity: 1,
          duration: 0.32,
          ease: SKETCH_EASE,
          clearProps: "transform,opacity",
        }
      );
    }
  };

  // SplitText masked heading (re-splits cleanly on locale change)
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
              duration: 0.7,
              stagger: 0.06,
              ease: SKETCH_EASE,
              clearProps: "transform",
              scrollTrigger: {
                trigger: headingEl,
                start: "top 86%",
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

  // Scroll choreography: underline, flagship, pipeline DrawSVG + MotionPath, & card drops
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
              duration: 0.85,
              stagger: 0.14,
              ease: SKETCH_EASE,
              scrollTrigger: {
                trigger: ".projects-header",
                start: "top 82%",
                once: true,
              },
            }
          );
        }

        gsap.from(".flagship-card", {
          y: 28,
          scale: 0.98,
          duration: 0.75,
          ease: SKETCH_EASE,
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".flagship-card",
            start: "top 85%",
            once: true,
          },
        });

        const pipelineArrows = gsap.utils.toArray<SVGGeometryElement>(
          ".pipeline-arrow-draw"
        );
        if (pipelineArrows.length > 0) {
          gsap.fromTo(
            pipelineArrows,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 0.55,
              stagger: 0.08,
              ease: SKETCH_EASE,
              scrollTrigger: {
                trigger: ".pipeline-track",
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        const cards = gsap.utils.toArray<HTMLElement>(".project-flip-card");
        if (cards.length > 0) {
          gsap.from(cards, {
            y: 36,
            scale: 0.95,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: SKETCH_EASE,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".projects-grid",
              start: "top 85%",
              once: true,
            },
          });
        }
      });

      // Desktop-only continuous telemetry bus DrawSVG + MotionPath pulse
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const busPath = pipelineBusPathRef.current;
          const pulse = pipelinePulseRef.current;
          if (!busPath || !pulse) return;

          gsap.set(busPath, { drawSVG: "0%" });
          gsap.set(pulse, { opacity: 0, scale: 0.8 });

          const busTl = gsap.timeline({
            scrollTrigger: {
              trigger: ".pipeline-track",
              start: "top 85%",
              once: true,
            },
          });

          busTl.to(busPath, {
            drawSVG: "100%",
            duration: 0.95,
            ease: SKETCH_EASE,
          });

          busTl.to(
            pulse,
            {
              opacity: 1,
              scale: 1,
              duration: 0.3,
              ease: SKETCH_EASE,
            },
            "-=0.2"
          );

          const pulseTween = gsap.to(pulse, {
            motionPath: {
              path: busPath,
              align: busPath,
              alignOrigin: [0.5, 0.5],
              autoRotate: true,
            },
            duration: 4.6,
            ease: "none",
            repeat: -1,
            paused: true,
          });

          busTl.call(() => {
            pulseTween.play();
          });

          return () => {
            pulseTween.kill();
            busTl.kill();
          };
        }
      );

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".draw-svg, .pipeline-arrow-draw", { drawSVG: "100%" });
        gsap.set(".flagship-card, .project-flip-card", {
          y: 0,
          scale: 1,
          opacity: 1,
        });
        if (pipelineBusPathRef.current) {
          gsap.set(pipelineBusPathRef.current, { drawSVG: "100%" });
        }
        if (pipelinePulseRef.current) {
          gsap.set(pipelinePulseRef.current, { opacity: 0.85, x: 500, y: 22 });
        }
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
        duration: 0.55,
        ease: SKETCH_EASE,
        stagger: 0.05,
        scale: true,
        nested: true,
        clearProps: "transform,opacity",
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { opacity: 0, scale: 0.9, y: 18 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.4,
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
      className="relative bg-paper text-ink py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t-2 border-ink/15"
    >
      <div
        className="max-w-6xl mx-auto lang-swap-shell"
        data-switching={isSwitching ? "true" : "false"}
      >
        {/* Section Header */}
        <div className="projects-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest text-paper text-xs font-bold uppercase tracking-widest">
                <DoodleSparkle size={13} className="text-ochre" />
                {copy.eyebrow}
              </span>
              <span className="px-3 py-1 rounded-full bg-stone ink-border text-xs font-mono font-bold tabular-nums">
                0{projects.length} {copy.caseStudiesSuffix}
              </span>
            </div>

            <div className="inline-block">
              <h2
                key={locale}
                ref={headingRef}
                className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight leading-[0.94] text-ink"
              >
                {copy.headingPrefix} {copy.headingAccent}
              </h2>
              <DoodleUnderline
                variant="double"
                strokeWidth={2.5}
                className="projects-header-underline text-ochre mt-1.5 max-w-[260px] sm:max-w-[340px]"
              />
            </div>

            <p className="text-graphite text-sm sm:text-base max-w-2xl mt-4 leading-relaxed">
              {copy.description}
            </p>
          </div>

          <MarginNote
            rotate={-3}
            tone="coral"
            className="text-lg sm:text-xl max-w-xs md:text-right shrink-0"
          >
            {copy.marginNote}
          </MarginNote>
        </div>

        {/* Flagship Industrial Spotlight Card */}
        <article className="flagship-card relative rounded-2xl bg-stone ink-border ink-shadow p-5 sm:p-8 lg:p-10 mb-16">
          <DoodleTape
            variant="kraft"
            rotation={-6}
            className="absolute -top-3.5 left-5 sm:left-8 z-20"
          />
          <DoodleTape
            variant="ochre"
            rotation={5}
            className="hidden sm:block absolute -top-3.5 right-8 z-20"
          />

          {/* Flagship Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 pb-6 border-b-2 border-ink/15">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ochre text-ink ink-border text-xs font-extrabold uppercase tracking-wider">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                {copy.flagshipBadge}
              </span>
              {featuredProject.organization && (
                <span className="px-3 py-1 rounded-full bg-paper border border-ink/70 text-xs font-bold text-ink">
                  {featuredProject.organization}
                </span>
              )}
              <span className="px-3 py-1 rounded-full bg-obsidian text-paper text-xs font-mono tabular-nums">
                {featuredPeriod}
              </span>
            </div>

            {featuredProject.isConfidential && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest/10 border border-forest/40 text-forest text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.sanitizedBadge}</span>
              </div>
            )}
          </div>

          {/* Flagship Split: Narrative + Screenshot */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-7">
            {/* Left Info */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-tight leading-[1.0] text-ink">
                  {featuredTitle}
                </h3>
                <p className="text-sm sm:text-base font-bold text-forest mt-2">
                  {featuredSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <div className="rounded-xl bg-paper ink-border p-4">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-coral mb-1">
                    {copy.challengeLabel}
                  </p>
                  <p className="text-xs sm:text-sm text-ink/90 leading-relaxed">
                    {featuredProblem}
                  </p>
                </div>

                <div className="rounded-xl bg-forest text-paper ink-border p-4">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-ochre mb-1">
                    {copy.solutionLabel}
                  </p>
                  <p className="text-xs sm:text-sm text-paper/95 leading-relaxed">
                    {featuredSolution}
                  </p>
                </div>
              </div>

              {/* Metrics */}
              {featuredProject.metrics && featuredProject.metrics.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {featuredProject.metrics.map((metric) => (
                    <div
                      key={metric.label.en}
                      className="rounded-xl bg-paper ink-border p-3"
                    >
                      <p className="text-base sm:text-lg font-extrabold text-ink tabular-nums leading-tight">
                        {t(metric.value, locale)}
                      </p>
                      <p className="text-[11px] font-medium text-graphite mt-0.5">
                        {t(metric.label, locale)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Visual & CTA */}
            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-xl bg-paper ink-border ink-shadow-sm overflow-hidden">
                <div className="bg-obsidian text-paper px-3.5 py-2 flex items-center justify-between text-[11px] font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-coral" />
                    <span className="w-2.5 h-2.5 rounded-full bg-ochre" />
                    <span className="w-2.5 h-2.5 rounded-full bg-paper/45" />
                    <span className="ml-2 text-paper/85">
                      mtc-app · factory-ops.png
                    </span>
                  </div>
                  <span className="text-ochre font-semibold">8 MODULES</span>
                </div>

                <div className="relative aspect-[16/10] w-full bg-paper">
                  <Image
                    src={featuredProject.image}
                    alt={`${featuredTitle} — ${copy.sanitizedBadge}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {featuredVisibility && (
                <p className="text-xs text-graphite flex items-start gap-1.5">
                  <ShieldCheck
                    className="w-4 h-4 text-forest shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{featuredVisibility}</span>
                </p>
              )}

              <MarginNote
                rotate={1}
                tone="coral"
                className="text-base sm:text-lg block"
              >
                “{featuredSketchNote}”
              </MarginNote>

              <div className="flex flex-wrap gap-1.5">
                {featuredProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-paper border border-ink/70 text-[11px] font-semibold text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-1">
                <Link
                  href={`/projects/${featuredProject.slug}`}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-ochre text-ink text-sm font-bold ink-border ink-shadow-sm hover:-translate-y-0.5 hover:bg-ochre/90 transition-transform w-full sm:w-auto"
                >
                  <span>{copy.exploreCaseStudy}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Interactive 5-Step Architecture Pipeline */}
          {pipelineSteps.length > 0 && activeStep && (
            <>
              <DoodleDivider
                withCenterSparkle
                className="text-ink/35 my-8"
                strokeWidth={1.75}
              />

              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-forest">
                      {copy.pipelineEyebrow}
                    </p>
                    <h4 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-ink mt-0.5">
                      {copy.pipelineHeading}
                    </h4>
                  </div>
                  <MarginNote
                    rotate={-1.5}
                    tone="graphite"
                    className="text-base"
                  >
                    {copy.pipelineMarginNote}
                  </MarginNote>
                </div>

                {/* Desktop Telemetry Bus with DrawSVG + MotionPathPulse */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block w-full px-6 -mb-2 pointer-events-none select-none"
                >
                  <svg
                    viewBox="0 0 1000 44"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-9 overflow-visible"
                  >
                    <path
                      d={PIPELINE_BUS_PATH}
                      stroke="#181A17"
                      strokeOpacity={0.14}
                      strokeWidth={1.75}
                      strokeDasharray="4 6"
                      strokeLinecap="round"
                    />
                    <path
                      ref={pipelineBusPathRef}
                      className="draw-svg"
                      d={PIPELINE_BUS_PATH}
                      stroke="#26382E"
                      strokeWidth={2}
                      strokeLinecap="round"
                    />
                    <g ref={pipelinePulseRef}>
                      <circle
                        cx={0}
                        cy={0}
                        r={8}
                        fill="#F2B134"
                        stroke="#181A17"
                        strokeWidth={2}
                      />
                      <circle cx={0} cy={0} r={3} fill="#D95D39" />
                    </g>
                  </svg>
                </div>

                {/* 5-Step Track with DrawSVG Arrows */}
                <div className="pipeline-track grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch gap-2.5">
                  {pipelineSteps.map((step, idx) => {
                    const isSelected = step.id === activeStep.id;
                    const palette = PIPELINE_ACCENT_STYLES[step.accent];

                    return (
                      <div key={step.id} className="contents">
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={(e) => handleStepSelect(step.id, e)}
                          className={`text-left rounded-xl border-2 p-3.5 transition-colors duration-200 cursor-pointer flex flex-col justify-between gap-2 ${
                            isSelected ? palette.active : palette.idle
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 w-full">
                            <span className="font-mono text-xs font-extrabold tabular-nums">
                              {step.stepNumber}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                                isSelected
                                  ? "bg-paper/90 text-ink border-ink/40"
                                  : palette.badge
                              }`}
                            >
                              {t(step.badge, locale)}
                            </span>
                          </div>

                          <div>
                            <p className="text-xs sm:text-sm font-bold leading-snug">
                              {t(step.title, locale)}
                            </p>
                            <p
                              className={`text-[11px] mt-0.5 leading-snug ${
                                isSelected
                                  ? step.accent === "ochre"
                                    ? "text-ink/80"
                                    : "text-paper/80"
                                  : "text-graphite"
                              }`}
                            >
                              {t(step.subtitle, locale)}
                            </p>
                          </div>
                        </button>

                        {idx < pipelineSteps.length - 1 && (
                          <PipelineConnectorArrow />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Selected Step Inspector Panel */}
                <div
                  ref={pipelineInspectorRef}
                  aria-live="polite"
                  className="rounded-xl bg-paper ink-border p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-obsidian text-paper font-mono text-xs font-bold tabular-nums">
                        {copy.stagePrefix} {activeStep.stepNumber}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-ink">
                        {t(activeStep.title, locale)}
                      </span>
                      <span className="text-xs font-semibold text-coral">
                        — {t(activeStep.subtitle, locale)}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-graphite leading-relaxed">
                      {t(activeStep.description, locale)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 shrink-0">
                    {activeStep.tech.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md bg-stone border border-ink/60 text-[11px] font-mono font-semibold text-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </article>

        {/* Secondary Projects Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-ink">
              {copy.moreBuildsHeading}
            </h3>
            <p className="text-xs sm:text-sm text-graphite mt-1">
              {copy.showingLabel}{" "}
              <span className="font-bold text-ink tabular-nums">
                {filteredSecondary.length}
              </span>{" "}
              {copy.ofLabel}{" "}
              <span className="font-bold text-ink tabular-nums">
                {secondaryProjects.length}
              </span>{" "}
              {copy.additionalProjectsLabel}
              {activeCategory === "Systems & Backend" &&
                ` ${copy.plusFlagshipNote}`}
            </p>
          </div>

          <div
            role="group"
            aria-label={copy.filterAriaLabel}
            className="flex flex-wrap gap-2"
          >
            {projectCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border-2 border-ink transition-all cursor-pointer ${
                    isSelected
                      ? "bg-ochre text-ink ink-shadow-sm -translate-y-0.5"
                      : "bg-stone text-ink hover:bg-paper"
                  }`}
                >
                  {copy.categories[category]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filterable Asymmetric Grid (GSAP Flip) */}
        <div className="projects-grid grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {filteredSecondary.map((project, index) => (
            <SecondaryProjectCard
              key={project.slug}
              project={project}
              index={index}
              total={filteredSecondary.length}
              locale={locale}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
