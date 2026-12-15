"use client";

import { useRef } from "react";
import { Briefcase, GraduationCap, MapPin, Users } from "lucide-react";
import { education, experiences, organizations } from "@/data/experience";
import { t, uiCopy } from "@/data/i18n";
import {
  DoodleSparkle,
  DoodleSpiral,
  DoodleTape,
  MarginNote,
  useLanguage,
} from "@/components/doodle";
import {
  DOODLE_WIGGLE,
  DrawSVGPlugin,
  SKETCH_EASE,
  SplitText,
  gsap,
  useGSAP,
} from "@/lib/gsap";

export default function Resume() {
  const { locale, isSwitching } = useLanguage();
  const copy = uiCopy[locale].resume;
  const switchingAttr = isSwitching ? "true" : "false";

  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const expStemRef = useRef<SVGPathElement>(null);
  const eduStemRef = useRef<SVGPathElement>(null);

  // Masked SplitText heading reveal re-runs cleanly on locale switch
  useGSAP(
    () => {
      if (!sectionRef.current || !headingRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!headingRef.current) return;

        const split = SplitText.create(headingRef.current, {
          type: "words",
          mask: "words",
          onSplit: (self) =>
            gsap.from(self.words, {
              yPercent: 110,
              duration: 0.6,
              stagger: 0.05,
              ease: SKETCH_EASE,
              clearProps: "transform",
              scrollTrigger: {
                trigger: headingRef.current,
                start: "top 88%",
                once: true,
              },
            }),
        });

        return () => {
          split.revert();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [locale], revertOnUpdate: true }
  );

  // Compact scroll choreography: DrawSVG stems, card snap, and star wiggle
  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const spiralDraws = gsap.utils.toArray<SVGElement>(
          ".resume-doodle .draw-svg",
          sectionRef.current
        );
        if (spiralDraws.length > 0) {
          gsap.fromTo(
            spiralDraws,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 0.85,
              stagger: 0.1,
              ease: SKETCH_EASE,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 82%",
                once: true,
              },
            }
          );
        }

        const stems = [expStemRef.current, eduStemRef.current].filter(
          (el): el is SVGPathElement => el !== null
        );
        if (stems.length > 0) {
          gsap.fromTo(
            stems,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 0.9,
              stagger: 0.15,
              ease: SKETCH_EASE,
              scrollTrigger: {
                trigger: ".resume-bento-grid",
                start: "top 82%",
                once: true,
              },
            }
          );
        }

        const cards = gsap.utils.toArray<HTMLElement>(
          ".resume-card",
          sectionRef.current
        );
        if (cards.length > 0) {
          gsap.from(cards, {
            y: 26,
            rotation: -1.2,
            scale: 0.97,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: SKETCH_EASE,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".resume-bento-grid",
              start: "top 84%",
              once: true,
            },
          });
        }

        const stars = gsap.utils.toArray<HTMLElement>(
          ".resume-star-node",
          sectionRef.current
        );
        stars.forEach((star, i) => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: ".resume-bento-grid",
              start: "top 82%",
              once: true,
            },
            delay: i * 0.08,
          });
          tl.fromTo(
            star,
            { scale: 0.5, rotation: -18 },
            { scale: 1.12, rotation: 0, duration: 0.3, ease: SKETCH_EASE }
          ).to(star, {
            scale: 1,
            rotation: 8,
            duration: 0.42,
            ease: DOODLE_WIGGLE,
            clearProps: "transform",
          });
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const allDraws = gsap.utils.toArray<SVGElement>(
          ".draw-svg",
          sectionRef.current
        );
        if (allDraws.length > 0 && DrawSVGPlugin) {
          gsap.set(allDraws, { drawSVG: "100%" });
        }
        gsap.set(".resume-card, .resume-star-node", {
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

  return (
    <section
      id="resume"
      ref={sectionRef}
      aria-labelledby="resume-heading"
      className="relative bg-paper sketch-dot-grid text-ink py-12 md:py-16 px-6 border-t-2 border-ink"
    >
      <div
        className="max-w-6xl mx-auto lang-swap-shell"
        data-switching={switchingAttr}
      >
        {/* Compact Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="flex items-start gap-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cobalt font-semibold mb-1.5">
                {copy.eyebrow}
              </p>
              <h2
                key={locale}
                ref={headingRef}
                id="resume-heading"
                className="font-display text-3xl sm:text-4xl md:text-5xl tracking-tight text-ink uppercase leading-[0.95]"
              >
                {copy.headingLine1} {copy.headingLine2}
              </h2>
            </div>

            <div className="resume-doodle shrink-0 text-cobalt -mt-1">
              <DoodleSpiral size={36} strokeWidth={2.2} />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MarginNote tone="cobalt" rotate={-1.5} className="text-lg">
              {copy.sketchNote}
            </MarginNote>
            <div className="hidden sm:flex flex-wrap gap-1.5">
              {copy.traits.slice(0, 3).map((trait) => (
                <span
                  key={trait}
                  className="px-2.5 py-1 rounded-full bg-obsidian text-paper text-[11px] font-mono font-medium"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Compact 2-Column Essence Bento */}
        <div className="resume-bento-grid grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* ── LEFT COLUMN: Industry Experience ── */}
          <div className="lg:col-span-6 relative bg-white rounded-2xl ink-border ink-shadow p-5 sm:p-6">
            <DoodleTape
              variant="amber"
              rotation={-4}
              className="absolute -top-3 right-6"
            />

            <div className="flex items-center justify-between gap-3 pb-3.5 mb-5 border-b border-ink/15">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cobalt text-white ink-border">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-graphite">
                    {copy.experienceEyebrow}
                  </p>
                  <h3 className="text-base sm:text-lg font-extrabold text-ink leading-tight">
                    {copy.experienceHeading}
                  </h3>
                </div>
              </div>

              <MarginNote tone="cobalt" rotate={1} className="text-base">
                {copy.experienceNote}
              </MarginNote>
            </div>

            <div className="relative pl-6">
              <svg
                aria-hidden="true"
                viewBox="0 0 8 240"
                preserveAspectRatio="none"
                className="pointer-events-none absolute left-1.5 top-2 bottom-3 w-2 h-[calc(100%-1.25rem)] overflow-visible"
              >
                <path
                  d="M4 0 L4 240"
                  stroke="#111315"
                  strokeOpacity={0.14}
                  strokeWidth={1.75}
                  strokeDasharray="3 5"
                />
                <path
                  ref={expStemRef}
                  className="draw-svg doodle-draw"
                  d="M4 0 L4 240"
                  stroke="#2563EB"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                />
              </svg>

              <ol className="space-y-4">
                {experiences.map((exp) => (
                  <li key={exp.id} className="relative">
                    <span
                      aria-hidden="true"
                      className="resume-star-node absolute -left-[25px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-amber ink-border text-ink"
                    >
                      <DoodleSparkle size={11} variant="filled" />
                    </span>

                    <div
                      className={`resume-card rounded-xl p-4 ink-border ${
                        exp.isFlagship ? "bg-amber/15" : "bg-paper"
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-base font-extrabold text-ink">
                              {exp.company}
                            </h4>
                            {exp.isFlagship && (
                              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber text-ink border border-ink">
                                {copy.flagshipBadge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm font-bold text-cobalt mt-0.5">
                            {t(exp.role, locale)}
                          </p>
                        </div>

                        <div className="text-left sm:text-right">
                          <span className="tabular-nums inline-block text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-obsidian text-paper">
                            {t(exp.period, locale)}
                          </span>
                          <p className="flex items-center sm:justify-end gap-1 text-[11px] text-graphite mt-0.5">
                            <MapPin className="w-3 h-3" aria-hidden="true" />
                            <span>{t(exp.location, locale)}</span>
                          </p>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-ink/85 leading-relaxed mt-2 line-clamp-2">
                        {t(exp.summary, locale)}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {exp.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-stone text-ink border border-ink/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* ── RIGHT COLUMN: Education & Organizations ── */}
          <div className="lg:col-span-6 space-y-5">
            {/* Education Card */}
            <div className="bg-white rounded-2xl ink-border ink-shadow p-5 sm:p-6">
              <div className="flex items-center gap-2.5 pb-3.5 mb-4 border-b border-ink/15">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber text-ink ink-border">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-ink">
                  {copy.educationHeading}
                </h3>
              </div>

              <div className="relative pl-6">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 8 180"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute left-1.5 top-2 bottom-3 w-2 h-[calc(100%-1.25rem)] overflow-visible"
                >
                  <path
                    d="M4 0 L4 180"
                    stroke="#111315"
                    strokeOpacity={0.14}
                    strokeWidth={1.75}
                    strokeDasharray="3 5"
                  />
                  <path
                    ref={eduStemRef}
                    className="draw-svg doodle-draw"
                    d="M4 0 L4 180"
                    stroke="#2563EB"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                  />
                </svg>

                <ol className="space-y-3.5">
                  {education.map((item) => (
                    <li key={item.id} className="relative">
                      <span
                        aria-hidden="true"
                        className="resume-star-node absolute -left-[25px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-cobalt-soft ink-border text-cobalt"
                      >
                        <DoodleSparkle size={11} variant="filled" />
                      </span>

                      <div className="resume-card rounded-xl bg-paper p-3.5 ink-border">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-sm sm:text-base font-extrabold text-ink leading-snug">
                            {item.institution}
                          </h4>
                          <span className="tabular-nums text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-cobalt-soft text-cobalt border border-cobalt/30">
                            {t(item.period, locale)}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-ink/90 mt-0.5">
                          {t(item.program, locale)}
                        </p>
                        <p className="text-xs text-graphite mt-1 line-clamp-1">
                          {t(item.focus, locale)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Organizations Compact Ledger */}
            <div className="bg-stone rounded-2xl ink-border ink-shadow-sm p-5">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-4 h-4 text-cobalt" aria-hidden="true" />
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-ink">
                  {copy.organizationsHeading}
                </h3>
              </div>

              <ul className="space-y-2">
                {organizations.map((org) => (
                  <li
                    key={org.id}
                    className="resume-card flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-3.5 py-2.5 border border-ink/20"
                  >
                    <div className="min-w-0">
                      <span className="text-xs sm:text-sm font-bold text-ink">
                        {t(org.role, locale)}
                      </span>
                      <span className="text-xs text-graphite ml-2">
                        · {org.organization}
                      </span>
                    </div>
                    <span className="tabular-nums text-[11px] font-mono font-semibold text-cobalt shrink-0">
                      {t(org.period, locale)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
