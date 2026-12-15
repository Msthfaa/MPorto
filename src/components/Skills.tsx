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
  DoodleTape,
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
  const inspectorRef = useRef<HTMLDivElement>(null);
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

  // Scroll-triggered header underline draw + staggered wave entrance across skill tiles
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
              duration: 0.85,
              stagger: 0.12,
              ease: SKETCH_EASE,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 82%",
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
            y: 26,
            scale: 0.86,
            rotation: -3,
            opacity: 0,
            duration: 0.55,
            stagger: { amount: 0.45, from: "start" },
            ease: SKETCH_EASE,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".skills-grid-root",
              start: "top 84%",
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

  // Active tile DrawSVG underline + DOODLE_WIGGLE micro-jiggle + Inspector pop/tilt settle
  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const activeDraws = gsap.utils.toArray<SVGElement>(
          ".skill-active-underline .draw-svg",
          sectionRef.current
        );
        if (activeDraws.length > 0) {
          gsap.fromTo(
            activeDraws,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 0.4,
              ease: SKETCH_EASE,
            }
          );
        }

        if (!hasInteractedRef.current) return;

        const activeTile = tileRefs.current[activeId];
        if (activeTile) {
          gsap.fromTo(
            activeTile,
            { rotation: 2.2 },
            {
              rotation: 0,
              duration: 0.45,
              ease: DOODLE_WIGGLE,
              clearProps: "transform",
              overwrite: "auto",
            }
          );
        }

        if (inspectorRef.current) {
          gsap.fromTo(
            inspectorRef.current,
            { y: 8, rotation: -1.2, scale: 0.98 },
            {
              y: 0,
              rotation: 0,
              scale: 1,
              duration: 0.45,
              ease: SKETCH_EASE,
              clearProps: "transform",
              overwrite: "auto",
            }
          );
        }
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const activeDraws = gsap.utils.toArray<SVGElement>(
          ".skill-active-underline .draw-svg",
          sectionRef.current
        );
        if (activeDraws.length > 0 && DrawSVGPlugin) {
          gsap.set(activeDraws, { drawSVG: "100%" });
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

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="relative bg-stone text-ink py-20 md:py-28 px-6 border-t-2 border-ink"
    >
      <div
        className="max-w-6xl mx-auto lang-swap-shell"
        data-switching={switchingAttr}
      >
        {/* Section Header + Interactive Sketch Note Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-graphite mb-2">
              {copy.eyebrow}
            </p>
            <h2
              id="skills-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-ink leading-[0.95]"
            >
              {copy.headingPrefix}{" "}
              <span className="relative inline-block">
                {copy.headingAccent}
                <span className="skills-header-draw block text-coral -mt-1">
                  <DoodleUnderline variant="double" strokeWidth={2.4} />
                </span>
              </span>
            </h2>
            <p className="text-sm sm:text-base text-graphite max-w-xl mt-4 leading-relaxed">
              {copy.description}
            </p>
          </div>

          {/* Interactive Sketch Note Inspector Card */}
          <div className="lg:col-span-6">
            {activeSelection && (
              <div
                ref={inspectorRef}
                aria-live="polite"
                className="relative bg-paper rounded-2xl ink-border ink-shadow p-5 sm:p-6 will-change-transform"
              >
                <DoodleTape
                  variant="ochre"
                  rotation={3}
                  className="absolute -top-3 right-6"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-ochre text-ink ink-border text-xs font-mono font-bold">
                      {SKILL_BADGE_MAP[activeSelection.item.id] ?? "TX"}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-wider text-graphite">
                      {t(activeSelection.group.title, locale)}
                    </span>
                  </div>

                  <MarginNote tone="coral" rotate={-1.5} className="text-base">
                    {copy.fieldNoteLabel}
                  </MarginNote>
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold text-ink">
                  {t(activeSelection.item.name, locale)}
                </h3>
                <p className="text-xs font-mono text-forest font-semibold mt-0.5">
                  {t(activeSelection.item.contextTag, locale)}
                </p>

                <p className="text-sm text-ink/90 mt-3 leading-relaxed">
                  {t(activeSelection.item.sketchNote, locale)}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Unified Ochre & Ink Skill Groups */}
        <div className="skills-grid-root space-y-10">
          {skillGroups.map((group) => (
            <div key={group.id} className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/15 pb-2.5">
                <div className="flex items-center gap-2.5">
                  <DoodleSparkle
                    size={16}
                    variant="filled"
                    className="text-coral"
                  />
                  <h3 className="text-lg sm:text-xl font-extrabold text-ink">
                    {t(group.title, locale)}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-graphite">
                  {t(group.subtitle, locale)}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {group.items.map((skill) => {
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
                      className={`skill-tile group relative text-left rounded-2xl p-4 ink-border transition-[background-color,box-shadow] duration-200 cursor-pointer ${
                        isActive
                          ? "bg-ochre ink-shadow -translate-y-0.5"
                          : "bg-paper ink-shadow-sm hover:bg-ochre/45 hover:-translate-y-0.5"
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        {/* Unified Ochre / Ink Rounded-Square Monogram Tile (Ref 3) */}
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ink-border font-display text-lg tracking-wide transition-colors duration-200 ${
                            isActive
                              ? "bg-obsidian text-ochre"
                              : "bg-ochre text-ink group-hover:bg-obsidian group-hover:text-ochre"
                          }`}
                        >
                          {monogram}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-sm sm:text-base text-ink leading-snug">
                              {t(skill.name, locale)}
                            </span>
                            {isActive && (
                              <Sparkles
                                className="w-4 h-4 text-ink shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                          <p className="text-xs font-mono text-ink/75 mt-1 truncate">
                            {t(skill.contextTag, locale)}
                          </p>
                        </div>
                      </div>

                      {/* Animated Sketch Bracket / Underline on Active Tile */}
                      {isActive && (
                        <div className="skill-active-underline mt-2.5 text-ink">
                          <DoodleUnderline variant="swoosh" strokeWidth={2} />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Daily Workflow Tools Strip */}
        <div className="mt-12 pt-8 border-t-2 border-ink/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-graphite shrink-0">
            <Wrench className="w-4 h-4 text-coral" aria-hidden="true" />
            <span>{copy.workflowLabel}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {workflowTools.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1.5 rounded-full bg-paper text-ink text-xs font-mono font-medium border border-ochre ring-1 ring-ink/15"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
