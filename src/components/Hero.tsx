"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { profile } from "@/data/profile";
import { t, uiCopy } from "@/data/i18n";
import {
  DoodleArrow,
  DoodleSparkle,
  DoodleUnderline,
  MarginNote,
  useLanguage,
} from "@/components/doodle";
import {
  DOODLE_WIGGLE,
  SKETCH_EASE,
  gsap,
  refreshScrollTriggerOnFonts,
  useGSAP,
} from "@/lib/gsap";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const stageScaleRef = useRef<HTMLDivElement>(null);

  // Outer mouse-depth wrappers (isolated from scroll/entrance transforms)
  const echoMouseRef = useRef<HTMLDivElement>(null);
  const frontTopMouseRef = useRef<HTMLDivElement>(null);
  const mascotMouseRef = useRef<HTMLDivElement>(null);
  const frontBottomMouseRef = useRef<HTMLDivElement>(null);

  // Inner kinetic entrance + scroll-scrub targets
  const mascotInnerRef = useRef<HTMLDivElement>(null);
  const poRef = useRef<HTMLSpanElement>(null);
  const rtoRef = useRef<HTMLSpanElement>(null);
  const foRef = useRef<HTMLSpanElement>(null);
  const lioRef = useRef<HTMLSpanElement>(null);
  const badgeRingRef = useRef<SVGSVGElement>(null);

  // MotionPath orbit SVG refs
  const orbitArcRef = useRef<SVGPathElement>(null);
  const orbitStarRef = useRef<SVGGElement>(null);

  const { locale, isSwitching } = useLanguage();
  const copy = uiCopy[locale].hero;

  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;

      refreshScrollTriggerOnFonts();

      const mm = gsap.matchMedia();

      // 1. Kinetic entrance, MotionPath arc orbit, sparkles & scroll-out scrub
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const drawPaths = gsap.utils.toArray<SVGPathElement>(
          ".hero-draw .draw-svg",
          root
        );
        const sparkles = gsap.utils.toArray<HTMLElement>(".hero-sparkle", root);
        const letterBlocks = [
          poRef.current,
          rtoRef.current,
          foRef.current,
          lioRef.current,
        ].filter(Boolean);

        // Kinetic entrance — LCP text stays opacity: 1 from SSR
        const introTl = gsap.timeline();

        if (letterBlocks.length > 0) {
          introTl.from(
            letterBlocks,
            {
              y: 36,
              scale: 0.94,
              duration: 0.7,
              stagger: 0.06,
              ease: SKETCH_EASE,
            },
            0
          );
        }

        if (mascotInnerRef.current) {
          introTl.from(
            mascotInnerRef.current,
            {
              y: 20,
              scale: 0.92,
              duration: 0.72,
              ease: SKETCH_EASE,
            },
            0.05
          );
        }

        if (drawPaths.length > 0) {
          introTl.fromTo(
            drawPaths,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 0.78,
              stagger: 0.08,
              ease: "power2.out",
            },
            0.14
          );
        }

        if (sparkles.length > 0) {
          introTl.fromTo(
            sparkles,
            { rotation: -14, scale: 0.85 },
            {
              rotation: 12,
              scale: 1,
              duration: 0.85,
              stagger: 0.1,
              ease: DOODLE_WIGGLE,
            },
            0.22
          );
        }

        // MotionPath doodle spark gliding along subtle background arc
        let orbitTween: gsap.core.Tween | null = null;
        if (orbitArcRef.current && orbitStarRef.current) {
          orbitTween = gsap.to(orbitStarRef.current, {
            motionPath: {
              path: orbitArcRef.current,
              align: orbitArcRef.current,
              alignOrigin: [0.5, 0.5],
              autoRotate: true,
            },
            duration: 7.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        // Scroll-out scrub choreography
        const scrubTl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        if (poRef.current) {
          scrubTl.to(poRef.current, { x: -30, y: -20, ease: "none" }, 0);
        }
        if (rtoRef.current) {
          scrubTl.to(rtoRef.current, { x: 30, y: -20, ease: "none" }, 0);
        }
        if (foRef.current) {
          scrubTl.to(foRef.current, { x: -24, y: -12, ease: "none" }, 0);
        }
        if (lioRef.current) {
          scrubTl.to(lioRef.current, { x: 24, y: -12, ease: "none" }, 0);
        }
        if (mascotInnerRef.current) {
          scrubTl.to(mascotInnerRef.current, { y: -26, ease: "none" }, 0);
        }
        if (stageScaleRef.current) {
          scrubTl.to(
            stageScaleRef.current,
            { scale: 0.97, transformOrigin: "50% 60%", ease: "none" },
            0
          );
        }
        if (badgeRingRef.current) {
          scrubTl.to(
            badgeRingRef.current,
            { rotation: 360, transformOrigin: "50% 50%", ease: "none" },
            0
          );
        }

        return () => {
          introTl.kill();
          orbitTween?.kill();
          scrubTl.kill();
        };
      });

      // 2. Desktop pointer depth via gsap.quickTo
      mm.add(
        "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const echoX = echoMouseRef.current
            ? gsap.quickTo(echoMouseRef.current, "x", {
                duration: 0.6,
                ease: "power3.out",
              })
            : null;
          const echoY = echoMouseRef.current
            ? gsap.quickTo(echoMouseRef.current, "y", {
                duration: 0.6,
                ease: "power3.out",
              })
            : null;

          const topX = frontTopMouseRef.current
            ? gsap.quickTo(frontTopMouseRef.current, "x", {
                duration: 0.5,
                ease: "power3.out",
              })
            : null;
          const topY = frontTopMouseRef.current
            ? gsap.quickTo(frontTopMouseRef.current, "y", {
                duration: 0.5,
                ease: "power3.out",
              })
            : null;

          const mascotX = mascotMouseRef.current
            ? gsap.quickTo(mascotMouseRef.current, "x", {
                duration: 0.45,
                ease: "power3.out",
              })
            : null;
          const mascotY = mascotMouseRef.current
            ? gsap.quickTo(mascotMouseRef.current, "y", {
                duration: 0.45,
                ease: "power3.out",
              })
            : null;

          const bottomX = frontBottomMouseRef.current
            ? gsap.quickTo(frontBottomMouseRef.current, "x", {
                duration: 0.4,
                ease: "power3.out",
              })
            : null;
          const bottomY = frontBottomMouseRef.current
            ? gsap.quickTo(frontBottomMouseRef.current, "y", {
                duration: 0.4,
                ease: "power3.out",
              })
            : null;

          const handlePointerMove = (event: PointerEvent) => {
            const rect = root.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) return;

            const nx = (event.clientX - rect.left) / rect.width - 0.5;
            const ny = (event.clientY - rect.top) / rect.height - 0.5;

            echoX?.(nx * -16);
            echoY?.(ny * -10);

            topX?.(nx * 14);
            topY?.(ny * 8);

            mascotX?.(nx * 22);
            mascotY?.(ny * 12);

            bottomX?.(nx * 28);
            bottomY?.(ny * 16);
          };

          const handlePointerLeave = () => {
            echoX?.(0);
            echoY?.(0);
            topX?.(0);
            topY?.(0);
            mascotX?.(0);
            mascotY?.(0);
            bottomX?.(0);
            bottomY?.(0);
          };

          root.addEventListener("pointermove", handlePointerMove);
          root.addEventListener("pointerleave", handlePointerLeave);

          return () => {
            root.removeEventListener("pointermove", handlePointerMove);
            root.removeEventListener("pointerleave", handlePointerLeave);
          };
        }
      );

      // 3. Reduced-motion fallback
      mm.add("(prefers-reduced-motion: reduce)", () => {
        const drawPaths = gsap.utils.toArray<SVGPathElement>(
          ".hero-draw .draw-svg",
          root
        );
        if (drawPaths.length > 0) {
          gsap.set(drawPaths, { drawSVG: "100%" });
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const badgeText =
    locale === "id"
      ? "GULIR KE BAWAH ✦ GULIR ✦ "
      : "SCROLL DOWN ✦ SCROLL DOWN ✦ ";

  return (
    <section
      ref={containerRef}
      className="relative bg-paper sketch-dot-grid text-ink pt-16"
    >
      {/* Crisp Sketchbook Dot-Grid Upper Canvas */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-8 sm:pb-10">
        {/* Eyebrow Identity Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-6">
          <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 px-3.5 py-1.5 rounded-full bg-white ink-border ink-shadow-sm text-xs sm:text-sm font-semibold text-ink">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-cobalt shrink-0"
            />
            <span>{profile.fullName}</span>
            <span className="text-graphite/50" aria-hidden="true">
              ·
            </span>
            <span className="text-cobalt font-bold">
              {profile.shortLocation}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <div
              data-switching={isSwitching ? "true" : "false"}
              className="lang-swap-shell"
            >
              <MarginNote tone="cobalt" rotate={-1.5} className="text-lg font-bold">
                {t(profile.sketchNotes.hero, locale)}
              </MarginNote>
            </div>
            <div className="hero-draw text-ink">
              <DoodleArrow
                variant="swoop"
                rotation={155}
                tickColor="#2563EB"
                className="w-11 h-6 opacity-85"
              />
            </div>
          </div>
        </div>

        {/* 2x2 Stacked PORTO / FOLIO + Mascot Interlock Stage */}
        <div
          ref={stageScaleRef}
          className="relative mx-auto max-w-5xl min-h-[245px] sm:min-h-[300px] md:min-h-[350px] lg:min-h-[395px] flex flex-col items-center justify-center py-1 sm:py-2 overflow-hidden sm:overflow-visible"
        >
          {/* MotionPath Orbit Arc + Travelling Amber Ink Star */}
          <svg
            viewBox="0 0 800 320"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 w-full h-full z-0 overflow-visible"
          >
            <path
              ref={orbitArcRef}
              d="M 65 235 C 200 50, 600 50, 735 225"
              stroke="rgba(37, 99, 235, 0.22)"
              strokeWidth="1.5"
              strokeDasharray="4 7"
              strokeLinecap="round"
            />
            <g ref={orbitStarRef} transform="translate(65, 235)">
              <path
                d="M0 -8L2.2 -2.2L8 0L2.2 2.2L0 8L-2.2 2.2L-8 0L-2.2 -2.2Z"
                fill="#F59E0B"
                stroke="#111315"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
            </g>
          </svg>

          {/* Decorative Sparkles */}
          <div
            aria-hidden="true"
            className="hero-draw hero-sparkle pointer-events-none absolute top-2 left-2 sm:left-10 text-cobalt z-30"
          >
            <DoodleSparkle size={24} strokeWidth={2.2} />
          </div>
          <div
            aria-hidden="true"
            className="hero-draw hero-sparkle pointer-events-none absolute bottom-14 right-2 sm:right-12 text-amber z-30"
          >
            <DoodleSparkle size={22} strokeWidth={2.2} />
          </div>

          {/* Back Layer: Ghosted Hollow Outline PORTO / FOLIO Echo */}
          <div
            ref={echoMouseRef}
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 z-0 flex flex-col items-center justify-center translate-x-1.5 translate-y-2 sm:translate-x-3 sm:translate-y-2.5"
          >
            <div
              className="font-display uppercase leading-[0.82] tracking-[0.04em] text-center text-[3.5rem] sm:text-[5.5rem] md:text-[7.25rem] lg:text-[9rem]"
              style={{
                color: "transparent",
                WebkitTextStroke: "1.5px rgba(17, 19, 21, 0.10)",
              }}
            >
              <span className="block">PORTO</span>
              <span className="block">FOLIO</span>
            </div>
          </div>

          {/* Accessible H1 */}
          <h1 className="sr-only">
            PORTOFOLIO — {profile.fullName}, {t(profile.role, locale)}
          </h1>

          {/* Row 1 (PO | RTO -> PORTO) */}
          <div ref={frontTopMouseRef} aria-hidden="true" className="relative z-10 w-full">
            <div className="w-full grid grid-cols-2 items-end gap-x-[8rem] sm:gap-x-[10.25rem] md:gap-x-[12.25rem] lg:gap-x-[14.5rem] pointer-events-none select-none">
              <span
                ref={poRef}
                className="justify-self-end font-display uppercase text-ink leading-[0.82] tracking-[0.02em] text-[3.1rem] sm:text-[4.75rem] md:text-[6.25rem] lg:text-[7.5rem]"
              >
                PO
              </span>
              <span
                ref={rtoRef}
                className="justify-self-start font-display uppercase text-cobalt leading-[0.82] tracking-[0.02em] text-[3.1rem] sm:text-[4.75rem] md:text-[6.25rem] lg:text-[7.5rem] drop-shadow-[2px_2px_0_#111315]"
              >
                RTO
              </span>
            </div>
          </div>

          {/* Mid Layer: Tyo Cartoon Doodle Mascot */}
          <div
            ref={mascotMouseRef}
            className="relative z-20 -my-[2.5rem] sm:-my-[3.75rem] md:-my-[4.8rem] lg:-my-[5.75rem] flex items-center justify-center pointer-events-none select-none"
          >
            <div
              ref={mascotInnerRef}
              className="relative flex items-center justify-center"
            >
              <div
                aria-hidden="true"
                className="absolute top-3 w-32 h-32 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-full bg-cobalt-soft/80 blur-xl"
              />
              <Image
                src={profile.mascotUrl}
                alt={copy.mascotAlt}
                width={527}
                height={823}
                priority
                sizes="(max-width: 640px) 145px, (max-width: 768px) 180px, (max-width: 1024px) 205px, 235px"
                className="relative w-[145px] sm:w-[180px] md:w-[205px] lg:w-[235px] h-auto drop-shadow-[0_12px_18px_rgba(17,19,21,0.16)]"
              />
            </div>
          </div>

          {/* Row 2 (FO | LIO -> FOLIO) */}
          <div ref={frontBottomMouseRef} aria-hidden="true" className="relative z-30 w-full">
            <div className="w-full grid grid-cols-2 items-start gap-x-[7.5rem] sm:gap-x-[9.75rem] md:gap-x-[11.75rem] lg:gap-x-[14rem] pointer-events-none select-none">
              <span
                ref={foRef}
                className="justify-self-end font-display uppercase text-amber leading-[0.82] tracking-[0.02em] text-[3.1rem] sm:text-[4.75rem] md:text-[6.25rem] lg:text-[7.5rem] drop-shadow-[2px_2px_0_#111315]"
              >
                FO
              </span>
              <span
                ref={lioRef}
                className="justify-self-start font-display uppercase text-ink leading-[0.82] tracking-[0.02em] text-[3.1rem] sm:text-[4.75rem] md:text-[6.25rem] lg:text-[7.5rem]"
              >
                LIO
              </span>
            </div>
          </div>

          {/* Subtitle Ribbon */}
          <div className="relative z-30 mt-5 sm:mt-6 flex flex-col items-center text-center">
            <div
              data-switching={isSwitching ? "true" : "false"}
              className="lang-swap-shell inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-4 sm:px-5 py-1.5 rounded-full bg-white text-ink ink-border ink-shadow-sm text-xs sm:text-sm font-bold tracking-wide"
            >
              <span>{copy.subtitleParts[0]}</span>
              <span className="text-cobalt" aria-hidden="true">
                ✦
              </span>
              <span>{copy.subtitleParts[1]}</span>
              <span className="text-cobalt" aria-hidden="true">
                ✦
              </span>
              <span className="text-cobalt">{copy.subtitleParts[2]}</span>
            </div>
            <div className="hero-draw w-44 sm:w-52 mt-1 text-cobalt">
              <DoodleUnderline variant="swoosh" strokeWidth={2.2} />
            </div>
          </div>

          {/* Mobile Margin Note */}
          <div
            data-switching={isSwitching ? "true" : "false"}
            className="lang-swap-shell sm:hidden mt-2 text-center"
          >
            <MarginNote tone="cobalt" rotate={-1} className="text-base font-bold">
              {t(profile.sketchNotes.hero, locale)}
            </MarginNote>
          </div>
        </div>
      </div>

      {/* Compact Lower Jet Ink Base Strip (3 heroStats only, no multi-line prose) */}
      <div className="relative bg-obsidian text-paper border-t-2 border-ink pt-4 sm:pt-5 pb-12 sm:pb-14">
        <div
          data-switching={isSwitching ? "true" : "false"}
          className="lang-swap-shell max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-left sm:text-center">
            {profile.heroStats.map((stat, index) => (
              <div
                key={index}
                className="min-w-0 sm:px-4 sm:border-r sm:last:border-r-0 border-paper/15"
              >
                <dt className="text-[11px] uppercase tracking-wider text-paper/65 leading-snug">
                  {t(stat.label, locale)}
                </dt>
                <dd className="font-display text-xl sm:text-2xl text-amber leading-tight mt-0.5 tabular-nums">
                  {t(stat.value, locale)}
                </dd>
                <dd className="text-xs text-paper/75 leading-snug mt-0.5">
                  {t(stat.note, locale)}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Straddling Amber Circular "Scroll down" Badge bridging into #about */}
        <Link
          href="#about"
          aria-label={copy.scrollDownAria}
          className="group absolute -bottom-10 sm:-bottom-11 left-1/2 -translate-x-1/2 z-30 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-amber text-ink ink-border ink-shadow flex items-center justify-center hover:-translate-y-1 transition-transform"
        >
          <svg
            ref={badgeRingRef}
            viewBox="0 0 100 100"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <defs>
              <path
                id="hero-scroll-badge-path"
                d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
              />
            </defs>
            <text
              fill="#111315"
              fontSize={locale === "id" ? "7.8" : "9.2"}
              fontWeight="700"
              letterSpacing={locale === "id" ? "1.6" : "2.1"}
            >
              <textPath href="#hero-scroll-badge-path" startOffset="0%">
                {badgeText}
              </textPath>
            </text>
          </svg>
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-paper ink-border flex items-center justify-center group-hover:translate-y-0.5 transition-transform">
            <ArrowDown className="w-4 h-4 text-ink" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </section>
  );
}
