"use client";

import { useEffect, useRef } from "react";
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
  ScrollTrigger,
  SplitText,
  gsap,
  refreshScrollTriggerOnFonts,
  useGSAP,
} from "@/lib/gsap";

export default function Resume() {
  const { locale, isSwitching } = useLanguage();
  const copy = uiCopy[locale].resume;
  const switchingAttr = isSwitching ? "true" : "false";

  const sectionRef = useRef<HTMLElement>(null);
  const splitGridRef = useRef<HTMLDivElement>(null);
  const leftPinRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const stemPathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [locale]);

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
              duration: 0.65,
              stagger: 0.055,
              ease: SKETCH_EASE,
              clearProps: "transform",
              scrollTrigger: {
                trigger: headingRef.current,
                start: "top 86%",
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

  // Core scroll choreography: pin, ghost parallax, DrawSVG stem, wiggle stars, card snaps
  useGSAP(
    () => {
      if (!sectionRef.current) return;
      refreshScrollTriggerOnFonts();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Ghost RESUME outline scrubbed vertical parallax
        if (ghostRef.current) {
          gsap.fromTo(
            ghostRef.current,
            { y: 14 },
            {
              y: -24,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }

        // Spiral & education star draw-on
        const headerDraws = gsap.utils.toArray<SVGElement>(
          ".resume-doodle .draw-svg",
          sectionRef.current
        );
        if (headerDraws.length > 0) {
          gsap.fromTo(
            headerDraws,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 0.9,
              stagger: 0.12,
              ease: SKETCH_EASE,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 78%",
                once: true,
              },
            }
          );
        }

        // Organization cards tactile sketchbook snap
        const orgCards = gsap.utils.toArray<HTMLElement>(
          ".resume-org-card",
          sectionRef.current
        );
        if (orgCards.length > 0) {
          gsap.from(orgCards, {
            y: 28,
            rotation: -1.5,
            scale: 0.96,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: SKETCH_EASE,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".resume-org-list",
              start: "top 86%",
              once: true,
            },
          });
        }

        // Experience cards tactile sketchbook snap
        const expCards = gsap.utils.toArray<HTMLElement>(
          ".resume-exp-card",
          sectionRef.current
        );
        if (expCards.length > 0) {
          expCards.forEach((card, idx) => {
            gsap.from(card, {
              y: 36,
              rotation: idx % 2 === 0 ? -1.5 : 1.2,
              scale: 0.96,
              opacity: 0,
              duration: 0.65,
              ease: SKETCH_EASE,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: card,
                start: "top 84%",
                once: true,
              },
            });
          });
        }

        // Scrubbed DrawSVG timeline stem + milestone star pop & wiggle
        const expStars = gsap.utils.toArray<HTMLElement>(
          ".resume-exp-star",
          sectionRef.current
        );
        if (stemPathRef.current && rightColRef.current) {
          const stemTl = gsap.timeline({
            scrollTrigger: {
              trigger: rightColRef.current,
              start: "top 72%",
              end: "bottom 80%",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });

          stemTl.fromTo(
            stemPathRef.current,
            { drawSVG: "0%" },
            { drawSVG: "100%", ease: "none", duration: 1 },
            0
          );
        }

        expStars.forEach((star) => {
          const starTl = gsap.timeline({
            scrollTrigger: {
              trigger: star,
              start: "top 78%",
              once: true,
            },
          });

          starTl
            .fromTo(
              star,
              { scale: 0.55, rotation: -18 },
              {
                scale: 1.15,
                rotation: 0,
                duration: 0.35,
                ease: SKETCH_EASE,
              }
            )
            .to(star, {
              scale: 1,
              rotation: 8,
              duration: 0.45,
              ease: DOODLE_WIGGLE,
              clearProps: "transform",
            });
        });
      });

      // Desktop-only left-column pin while Experience scrolls
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (
            !splitGridRef.current ||
            !leftPinRef.current ||
            !rightColRef.current
          ) {
            return;
          }

          const trigger = ScrollTrigger.create({
            trigger: splitGridRef.current,
            pin: leftPinRef.current,
            pinSpacing: false,
            anticipatePin: 1,
            start: "top 96px",
            end: () => {
              const rightH = rightColRef.current?.offsetHeight ?? 0;
              const leftH = leftPinRef.current?.offsetHeight ?? 0;
              const travel = Math.max(0, rightH - leftH);
              return `+=${travel}`;
            },
            invalidateOnRefresh: true,
          });

          return () => {
            trigger.kill();
          };
        }
      );

      // Reduced motion fallback: snap SVG strokes and cards to static resting state
      mm.add("(prefers-reduced-motion: reduce)", () => {
        const allDraws = gsap.utils.toArray<SVGElement>(
          ".draw-svg",
          sectionRef.current
        );
        if (allDraws.length > 0 && DrawSVGPlugin) {
          gsap.set(allDraws, { drawSVG: "100%" });
        }
        gsap.set(
          ".resume-org-card, .resume-exp-card, .resume-exp-star",
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: 0,
          }
        );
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
      className="relative bg-forest text-paper py-20 md:py-28 px-6 border-t-2 border-ink"
    >
      <div className="max-w-6xl mx-auto">
        <div
          ref={splitGridRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* ── LEFT COLUMN: Ghost Echo + Education & Organizations (Pinned on Desktop) ── */}
          <div className="lg:col-span-5">
            <div ref={leftPinRef} className="relative">
              {/* Keep lang-swap-shell inside pinned wrapper so transform never conflicts with ScrollTrigger pin */}
              <div
                className="lang-swap-shell space-y-8"
                data-switching={switchingAttr}
              >
                {/* Ghosted editorial RESUME echo */}
                <div className="relative pt-3">
                  <span
                    ref={ghostRef}
                    aria-hidden="true"
                    className="font-display block text-[clamp(3.75rem,8vw,6.25rem)] leading-[0.86] tracking-tight uppercase text-transparent select-none pointer-events-none will-change-transform"
                    style={{
                      WebkitTextStroke: "1.5px rgba(246, 241, 231, 0.16)",
                    }}
                  >
                    {copy.ghostWord}
                  </span>

                  <div className="relative -mt-6 md:-mt-8 flex items-start gap-3">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.22em] text-ochre mb-2">
                        {copy.eyebrow}
                      </p>
                      <h2
                        key={locale}
                        ref={headingRef}
                        id="resume-heading"
                        className="font-display text-4xl sm:text-5xl tracking-tight text-paper uppercase leading-[0.95]"
                      >
                        {copy.headingLine1}
                        <br />
                        {copy.headingLine2}
                      </h2>
                    </div>

                    <div className="resume-doodle shrink-0 text-ochre -mt-2">
                      <DoodleSpiral size={44} strokeWidth={2.2} />
                    </div>
                  </div>

                  <div className="mt-2">
                    <MarginNote tone="ochre" rotate={-1.5} className="text-lg">
                      {copy.sketchNote}
                    </MarginNote>
                  </div>
                </div>

                {/* Education Timeline */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-paper/75">
                    <GraduationCap
                      className="w-4 h-4 text-ochre"
                      aria-hidden="true"
                    />
                    <span>{copy.educationHeading}</span>
                  </div>

                  <ol className="relative space-y-5 pl-6 border-l border-paper/25">
                    {education.map((item) => (
                      <li key={item.id} className="relative">
                        <span
                          aria-hidden="true"
                          className="resume-doodle absolute -left-[35px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-forest text-ochre"
                        >
                          <DoodleSparkle size={16} variant="filled" />
                        </span>

                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-base font-bold text-paper leading-snug">
                            {item.institution}
                          </h3>
                          <span className="tabular-nums text-xs font-mono px-2 py-0.5 rounded bg-paper/10 text-ochre border border-paper/15">
                            {t(item.period, locale)}
                          </span>
                        </div>

                        <p className="text-sm font-medium text-paper/90 mt-0.5">
                          {t(item.program, locale)}
                        </p>
                        <p className="text-xs text-paper/70 mt-1.5 leading-relaxed">
                          {t(item.focus, locale)}
                        </p>

                        {item.sketchNote && (
                          <MarginNote
                            tone="ochre"
                            rotate={-1}
                            className="text-base mt-1.5"
                          >
                            {t(item.sketchNote, locale)}
                          </MarginNote>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Organizations & Leadership */}
                <div className="resume-org-list space-y-3 pt-2 border-t border-paper/15">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-paper/75">
                    <Users
                      className="w-4 h-4 text-ochre"
                      aria-hidden="true"
                    />
                    <span>{copy.organizationsHeading}</span>
                  </div>

                  <ul className="space-y-3">
                    {organizations.map((org) => (
                      <li
                        key={org.id}
                        className="resume-org-card rounded-xl bg-paper/[0.06] border border-paper/15 p-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-paper">
                            {t(org.role, locale)}
                          </span>
                          <span className="tabular-nums text-[11px] font-mono text-ochre">
                            {t(org.period, locale)}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-paper/75 mt-0.5">
                          {org.organization}
                        </p>
                        <p className="text-xs text-paper/65 mt-1 leading-relaxed">
                          {t(org.description, locale)}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN: Bold Marigold Experience Block ── */}
          <div ref={rightColRef} className="lg:col-span-7 relative">
            <div className="relative bg-ochre text-ink rounded-[1.75rem] ink-border ink-shadow p-6 sm:p-8 md:p-10">
              {/* Studio Tape Accent */}
              <DoodleTape
                variant="stone"
                rotation={-5}
                className="absolute -top-3.5 left-8"
              />

              <div className="lang-swap-shell" data-switching={switchingAttr}>
                {/* Experience Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b-2 border-ink/15">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-obsidian text-ochre ink-border">
                      <Briefcase className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-ink/75">
                        {copy.experienceEyebrow}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-ink leading-none mt-0.5">
                        {copy.experienceHeading}
                      </h3>
                    </div>
                  </div>

                  <MarginNote
                    tone="ink"
                    rotate={2}
                    className="text-lg font-semibold"
                  >
                    {copy.experienceNote}
                  </MarginNote>
                </div>

                {/* Experience Timeline with GSAP DrawSVG Stem */}
                <div className="relative mt-8 pl-7 sm:pl-9">
                  {/* Animated SVG Vertical Connecting Stem */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 8 400"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute left-2 sm:left-3 top-2 bottom-4 w-2 h-[calc(100%-1.5rem)] overflow-visible"
                  >
                    <path
                      d="M4 0 L4 400"
                      stroke="#181A17"
                      strokeOpacity={0.18}
                      strokeWidth={2}
                      strokeDasharray="4 6"
                    />
                    <path
                      ref={stemPathRef}
                      className="draw-svg doodle-draw"
                      d="M4 0 L4 400"
                      stroke="#181A17"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                    />
                  </svg>

                  <ol className="space-y-8">
                    {experiences.map((exp) => (
                      <li key={exp.id} className="relative">
                        {/* Star Node */}
                        <span
                          aria-hidden="true"
                          className="resume-exp-star resume-doodle absolute -left-[33px] sm:-left-[37px] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-paper ink-border text-ink"
                        >
                          <DoodleSparkle size={14} variant="filled" />
                        </span>

                        <div
                          className={`resume-exp-card rounded-2xl p-5 sm:p-6 ink-border transition-transform duration-200 ${
                            exp.isFlagship
                              ? "bg-paper ink-shadow-sm"
                              : "bg-paper/80"
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <h4 className="text-lg sm:text-xl font-extrabold text-ink">
                                  {exp.company}
                                </h4>
                                {exp.isFlagship && (
                                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-coral text-paper ink-border">
                                    {copy.flagshipBadge}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm sm:text-base font-bold text-forest mt-0.5">
                                {t(exp.role, locale)}
                              </p>
                            </div>

                            <div className="text-left sm:text-right">
                              <span className="tabular-nums inline-block text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-obsidian text-paper">
                                {t(exp.period, locale)}
                              </span>
                              <p className="flex items-center sm:justify-end gap-1 text-xs text-graphite mt-1">
                                <MapPin
                                  className="w-3 h-3"
                                  aria-hidden="true"
                                />
                                <span>{t(exp.location, locale)}</span>
                              </p>
                            </div>
                          </div>

                          <p className="text-sm text-ink/90 leading-relaxed mb-4">
                            {t(exp.summary, locale)}
                          </p>

                          <ul className="space-y-2 mb-4">
                            {t(exp.highlights, locale).map((bullet, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-ink/85 leading-relaxed"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1.5 w-1.5 rounded-full bg-coral shrink-0"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>

                          {exp.sketchNote && (
                            <div className="mb-4 rounded-xl bg-stone/80 px-3.5 py-2 border border-ink/15">
                              <MarginNote
                                tone="ink"
                                rotate={-0.6}
                                className="text-base"
                              >
                                {copy.notePrefix} {t(exp.sketchNote, locale)}
                              </MarginNote>
                            </div>
                          )}

                          <div className="flex flex-wrap gap-1.5">
                            {exp.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-md bg-stone text-ink border border-ink/25"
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

                {/* #Trait Dark Pills (#141714 Obsidian) */}
                <div className="mt-8 pt-6 border-t-2 border-ink/15 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-mono uppercase tracking-[0.18em] text-ink/75 font-semibold">
                    {copy.workingTraitsLabel}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {copy.traits.map((trait) => (
                      <span
                        key={trait}
                        className="px-3 py-1.5 rounded-full bg-obsidian text-paper text-xs font-mono font-medium ink-border"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
