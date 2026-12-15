"use client";

import { useMemo, useRef, useState } from "react";
import { Sparkles, Wrench } from "lucide-react";
import { t, uiCopy } from "@/data/i18n";
import {
  skillGroups,
  workflowTools,
  type SkillGroup,
  type SkillItem,
} from "@/data/skills";
import {
  DoodleSparkle,
  DoodleUnderline,
  MarginNote,
  useLanguage,
} from "@/components/doodle";
import {
  DOODLE_WIGGLE,
  DrawSVGPlugin,
  SKETCH_EASE,
  gsap,
  useGSAP,
} from "@/lib/gsap";

const SKILL_BADGE_MAP: Record<string, string> = {
  "csharp-dotnet": "C#",
  "php-laravel": "PHP",
  "mysql-sqlite": "SQL",
  "dapper-apis": "API",
  "dsa-oop": "DSA",
  "ts-js": "TS",
  "vue-react-next": "UI",
  tailwind: "CSS",
  "flutter-dart": "FLT",
  "figma-uiux": "FIG",
  "edge-telemetry": "IO",
  "industrial-analytics": "KPI",
  "db-modeling": "DB",
  "ui-choreography": "FX",
};

interface ActiveSelection {
  item: SkillItem;
  group: SkillGroup;
}

export default function Skills() {
  const { locale, isSwitching } = useLanguage();
  const copy = uiCopy[locale].skills;
  const switchingAttr = isSwitching ? "true" : "false";

  const sectionRef = useRef<HTMLElement>(null);
  const noteStripRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hasInteractedRef = useRef(false);

  const allEntries = useMemo<ActiveSelection[]>(
    () =>
      skillGroups.flatMap((group) =>
        group.items.map((item) => ({ item, group }))
      ),
    []
  );

  const [activeId, setActiveId] = useState<string>(
    allEntries[0]?.item.id ?? "csharp-dotnet"
  );

  const activeSelection = useMemo<ActiveSelection | undefined>(
    () =>
      allEntries.find((entry) => entry.item.id === activeId) ?? allEntries[0],
    [allEntries, activeId]
  );

  const engineeringEntries = useMemo(
    () => [...(skillGroups[0]?.items ?? []), ...(skillGroups[2]?.items ?? [])],
    []
  );
  const designMobileEntries = useMemo(
    () => skillGroups[1]?.items ?? [],
    []
  );

  // Scroll-triggered underline draw + staggered wave entrance across skill tiles
  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const headerDraws = gsap.utils.toArray<SVGElement>(
          ".skills-header-draw .draw-svg",
          sectionRef.current
        );

        if (headerDraws.length > 0) {
          gsap.fromTo(
            headerDraws,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 0.8,
              stagger: 0.12,
              ease: SKETCH_EASE,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 84%",
                once: true,
              },
            }
          );
        }

        const tiles = gsap.utils.toArray<HTMLElement>(
          ".skill-tile",
          sectionRef.current
        );

        if (tiles.length > 0) {
          gsap.from(tiles, {
            y: 22,
            scale: 0.88,
            rotation: -2.5,
            opacity: 0,
            duration: 0.5,
            stagger: { amount: 0.4, from: "start" },
            ease: SKETCH_EASE,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".skills-grid-root",
              start: "top 86%",
              once: true,
            },
          });
        }
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const draws = gsap.utils.toArray<SVGElement>(
          ".draw-svg",
          sectionRef.current
        );
        if (draws.length > 0 && DrawSVGPlugin) {
          gsap.set(draws, { drawSVG: "100%" });
        }
        gsap.set(".skill-tile", {
          opacity: 1,
          y: 0,
          scale: 1,
          rotation: 0,
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // DOODLE_WIGGLE micro-jiggle + sleek inline sketch-note update on activeId change
  useGSAP(
    () => {
      if (!sectionRef.current || !hasInteractedRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const activeTile = tileRefs.current[activeId];
        if (activeTile) {
          gsap.fromTo(
            activeTile,
            { rotation: 2.2 },
            {
              rotation: 0,
              duration: 0.42,
              ease: DOODLE_WIGGLE,
              clearProps: "transform",
              overwrite: "auto",
            }
          );
        }

        if (noteStripRef.current) {
          gsap.fromTo(
            noteStripRef.current,
            { y: 5, opacity: 0.6 },
            {
              y: 0,
              opacity: 1,
              duration: 0.35,
              ease: SKETCH_EASE,
              clearProps: "transform,opacity",
              overwrite: "auto",
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [activeId] }
  );

  const handleSelectSkill = (id: string) => {
    hasInteractedRef.current = true;
    setActiveId(id);
  };

  const renderTile = (skill: SkillItem) => {
    const isActive = skill.id === activeSelection?.item.id;
    const monogram = SKILL_BADGE_MAP[skill.id] ?? "JS";

    return (
      <button
        key={skill.id}
        ref={(el) => {
          tileRefs.current[skill.id] = el;
        }}
        type="button"
        aria-pressed={isActive}
        onClick={() => handleSelectSkill(skill.id)}
        onMouseEnter={() => handleSelectSkill(skill.id)}
        onFocus={() => handleSelectSkill(skill.id)}
        className={`skill-tile group relative text-left rounded-xl px-3 py-2.5 ink-border transition-[background-color,box-shadow,color] duration-200 cursor-pointer ${
          isActive
            ? "bg-cobalt text-white ink-shadow-sm"
            : "bg-white text-ink hover:bg-cobalt-soft/50"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ink-border font-display text-sm tracking-wide transition-colors duration-200 ${
              isActive
                ? "bg-amber text-ink"
                : "bg-stone text-ink group-hover:bg-amber"
            }`}
          >
            {monogram}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <span className="font-bold text-xs sm:text-sm leading-tight truncate">
                {t(skill.name, locale)}
              </span>
              {isActive && (
                <Sparkles
                  className="w-3.5 h-3.5 text-amber shrink-0"
                  aria-hidden="true"
                />
              )}
            </div>
            <p
              className={`text-[11px] font-mono mt-0.5 truncate ${
                isActive ? "text-white/85" : "text-graphite"
              }`}
            >
              {t(skill.contextTag, locale)}
            </p>
          </div>
        </div>
      </button>
    );
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="relative bg-stone text-ink py-12 md:py-14 px-6 border-t-2 border-ink"
    >
      <div
        className="max-w-6xl mx-auto lang-swap-shell"
        data-switching={switchingAttr}
      >
        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt font-semibold mb-1.5">
              {copy.eyebrow}
            </p>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-ink leading-[0.95]"
            >
              {copy.headingPrefix}{" "}
              <span className="relative inline-block">
                {copy.headingAccent}
                <span className="skills-header-draw block text-cobalt -mt-1">
                  <DoodleUnderline variant="double" strokeWidth={2.4} />
                </span>
              </span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-graphite max-w-md leading-relaxed">
            {copy.description}
          </p>
        </div>

        {/* Sleek 1-Line Inline Sketch Note Strip */}
        {activeSelection && (
          <div
            ref={noteStripRef}
            aria-live="polite"
            className="mb-6 flex flex-wrap items-center gap-2.5 rounded-xl bg-white px-4 py-2.5 ink-border ink-shadow-sm"
          >
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded bg-amber text-ink border border-ink text-[11px] font-mono font-bold">
              {SKILL_BADGE_MAP[activeSelection.item.id] ?? "TX"}
            </span>
            <span className="text-xs sm:text-sm font-extrabold text-ink shrink-0">
              {t(activeSelection.item.name, locale)}
            </span>
            <span aria-hidden="true" className="text-graphite hidden sm:inline">
              —
            </span>
            <p className="text-xs sm:text-sm text-graphite flex-1 min-w-[200px]">
              {t(activeSelection.item.sketchNote, locale)}
            </p>
            <MarginNote tone="cobalt" rotate={-1} className="text-base shrink-0">
              {copy.fieldNoteLabel}
            </MarginNote>
          </div>
        )}

        {/* Compact 2-Column Bento */}
        <div className="skills-grid-root grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Column 1: Core Engineering & Systems */}
          <div className="lg:col-span-7 bg-paper rounded-2xl ink-border ink-shadow-sm p-4 sm:p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-2.5 mb-3.5 border-b border-ink/15">
                <div className="flex items-center gap-2">
                  <DoodleSparkle
                    size={15}
                    variant="filled"
                    className="text-cobalt"
                  />
                  <h3 className="text-sm sm:text-base font-extrabold text-ink">
                    {t(skillGroups[0].title, locale)}
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-graphite hidden sm:inline">
                  {t(skillGroups[0].subtitle, locale)}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {engineeringEntries.map(renderTile)}
              </div>
            </div>
          </div>

          {/* Column 2: UI/UX, Mobile & Workflow Tools */}
          <div className="lg:col-span-5 bg-paper rounded-2xl ink-border ink-shadow-sm p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 pb-2.5 mb-3.5 border-b border-ink/15">
                <div className="flex items-center gap-2">
                  <DoodleSparkle
                    size={15}
                    variant="filled"
                    className="text-amber"
                  />
                  <h3 className="text-sm sm:text-base font-extrabold text-ink">
                    {t(skillGroups[1].title, locale)}
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {designMobileEntries.map(renderTile)}
              </div>
            </div>

            <div className="pt-3 border-t border-ink/15">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-graphite mb-2">
                <Wrench className="w-3.5 h-3.5 text-cobalt" aria-hidden="true" />
                <span>{copy.workflowLabel}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {workflowTools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded-full bg-white text-ink text-[11px] font-mono font-medium border border-ink/25"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
