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
              y: 40,
              scale: 0.94,
              duration: 0.72,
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
              y: 22,
              scale: 0.92,
              duration: 0.75,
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
              duration: 0.8,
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
          scrubTl.to(poRef.current, { x: -34, y: -24, ease: "none" }, 0);
        }
        if (rtoRef.current) {
          scrubTl.to(rtoRef.current, { x: 34, y: -24, ease: "none" }, 0);
        }
        if (foRef.current) {
          scrubTl.to(foRef.current, { x: -28, y: -14, ease: "none" }, 0);
        }
        if (lioRef.current) {
          scrubTl.to(lioRef.current, { x: 28, y: -14, ease: "none" }, 0);
        }
        if (mascotInnerRef.current) {
          scrubTl.to(mascotInnerRef.current, { y: -32, ease: "none" }, 0);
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

            echoX?.(nx * -18);
            echoY?.(ny * -12);

            topX?.(nx * 16);
            topY?.(ny * 10);

            mascotX?.(nx * 24);
            mascotY?.(ny * 14);

            bottomX?.(nx * 32);
            bottomY?.(ny * 18);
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
      className="relative bg-forest text-paper pt-24 sm:pt-28"
    >
      {/* Top Studio Forest Canvas */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-8 sm:pb-12">
        {/* Eyebrow Identity Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
          <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 px-3.5 py-1.5 rounded-full bg-paper/10 border border-paper/20 text-xs sm:text-sm font-medium text-paper">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-ochre shrink-0"
            />
            <span>{profile.fullName}</span>
            <span className="text-paper/45" aria-hidden="true">
              ·
            </span>
            <span className="text-ochre font-semibold">
              {profile.shortLocation}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <div
              data-switching={isSwitching ? "true" : "false"}
              className="lang-swap-shell"
            >
              <MarginNote tone="paper" rotate={-1.5} className="text-lg">
                {t(profile.sketchNotes.hero, locale)}
              </MarginNote>
            </div>
            <div className="hero-draw text-ochre">
              <DoodleArrow
                variant="swoop"
                rotation={155}
                tickColor="#F2B134"
                className="w-12 h-7 opacity-85"
              />
            </div>
          </div>
        </div>

        {/* 2x2 Stacked PORTO / FOLIO + Mascot Interlock Stage */}
        <div
          ref={stageScaleRef}
          className="relative mx-auto max-w-5xl min-h-[280px] sm:min-h-[370px] md:min-h-[440px] lg:min-h-[510px] flex flex-col items-center justify-center py-2 sm:py-4 overflow-hidden sm:overflow-visible"
        >
          {/* MotionPath Orbit Arc + Travelling Ink Star */}
          <svg
            viewBox="0 0 800 340"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 w-full h-full z-0 overflow-visible opacity-75"
          >
            <path
              ref={orbitArcRef}
              d="M 55 245 C 190 55, 610 55, 745 235"
              stroke="rgba(242, 177, 52, 0.16)"
              strokeWidth="1.5"
              strokeDasharray="4 7"
              strokeLinecap="round"
            />
            <g ref={orbitStarRef} transform="translate(55, 245)">
              <path
                d="M0 -8L2.2 -2.2L8 0L2.2 2.2L0 8L-2.2 2.2L-8 0L-2.2 -2.2Z"
                fill="#F2B134"
                stroke="#181A17"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </g>
          </svg>

          {/* Decorative Sparkles */}
          <div
            aria-hidden="true"
            className="hero-draw hero-sparkle pointer-events-none absolute top-2 left-2 sm:left-8 text-ochre z-30"
          >
            <DoodleSparkle size={26} strokeWidth={2.2} />
          </div>
          <div
            aria-hidden="true"
            className="hero-draw hero-sparkle pointer-events-none absolute bottom-12 right-2 sm:right-10 text-coral z-30"
          >
            <DoodleSparkle size={22} strokeWidth={2.2} />
          </div>

          {/* Back Layer: Ghosted Hollow Outline PORTO / FOLIO Echo */}
          <div
            ref={echoMouseRef}
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 z-0 flex flex-col items-center justify-center translate-x-1.5 translate-y-2 sm:translate-x-3 sm:translate-y-3"
          >
            <div
              className="font-display uppercase leading-[0.82] tracking-[0.04em] text-center text-[3.85rem] sm:text-[6.25rem] md:text-[8.5rem] lg:text-[11rem]"
              style={{
                color: "transparent",
                WebkitTextStroke: "1.5px rgba(246, 241, 231, 0.2)",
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
            <div className="w-full grid grid-cols-2 items-end gap-x-[8.5rem] sm:gap-x-[11.5rem] md:gap-x-[14.5rem] lg:gap-x-[18rem] pointer-events-none select-none">
              <span
                ref={poRef}
                className="justify-self-end font-display uppercase text-paper leading-[0.82] tracking-[0.02em] text-[3.25rem] sm:text-[5.25rem] md:text-[7.25rem] lg:text-[9.25rem] drop-shadow-[0_4px_0_#141714]"
              >
                PO
              </span>
              <span
                ref={rtoRef}
                className="justify-self-start font-display uppercase text-paper leading-[0.82] tracking-[0.02em] text-[3.25rem] sm:text-[5.25rem] md:text-[7.25rem] lg:text-[9.25rem] drop-shadow-[0_4px_0_#141714]"
              >
                RTO
              </span>
            </div>
          </div>

          {/* Mid Layer: Tyo Cartoon Doodle Mascot weaving between back/top and front bottom */}
          <div
            ref={mascotMouseRef}
            className="relative z-20 -my-[2.75rem] sm:-my-[4.3rem] md:-my-[6rem] lg:-my-[7.75rem] flex items-center justify-center pointer-events-none select-none"
          >
            <div
              ref={mascotInnerRef}
              className="relative flex items-center justify-center"
            >
              <div
                aria-hidden="true"
                className="absolute top-2 w-36 h-36 sm:w-52 sm:h-52 md:w-64 md:h-64 rounded-full bg-ochre/15 blur-2xl"
              />
              <Image
                src={profile.mascotUrl}
                alt={copy.mascotAlt}
                width={684}
                height={858}
                priority
                sizes="(max-width: 640px) 170px, (max-width: 768px) 225px, (max-width: 1024px) 270px, 320px"
                className="relative w-[170px] sm:w-[225px] md:w-[270px] lg:w-[320px] h-auto drop-shadow-[0_14px_24px_rgba(20,23,20,0.45)]"
              />
            </div>
          </div>

          {/* Row 2 (FO | LIO -> FOLIO) sits in front of the lower hoodie hem for true z-depth weave */}
          <div ref={frontBottomMouseRef} aria-hidden="true" className="relative z-30 w-full">
            <div className="w-full grid grid-cols-2 items-start gap-x-[8rem] sm:gap-x-[11rem] md:gap-x-[14rem] lg:gap-x-[17.5rem] pointer-events-none select-none">
              <span
                ref={foRef}
                className="justify-self-end font-display uppercase text-ochre leading-[0.82] tracking-[0.02em] text-[3.25rem] sm:text-[5.25rem] md:text-[7.25rem] lg:text-[9.25rem] drop-shadow-[0_4px_0_#141714]"
              >
                FO
              </span>
              <span
                ref={lioRef}
                className="justify-self-start font-display uppercase text-ochre leading-[0.82] tracking-[0.02em] text-[3.25rem] sm:text-[5.25rem] md:text-[7.25rem] lg:text-[9.25rem] drop-shadow-[0_4px_0_#141714]"
              >
                LIO
              </span>
            </div>
          </div>

          {/* Subtitle Ribbon */}
          <div className="relative z-30 mt-6 sm:mt-8 flex flex-col items-center text-center">
            <div
              data-switching={isSwitching ? "true" : "false"}
              className="lang-swap-shell inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-4 sm:px-5 py-2 rounded-full bg-obsidian/85 border border-paper/20 text-xs sm:text-sm md:text-base font-semibold tracking-wide text-paper shadow-[3px_3px_0_#181A17]"
            >
              <span>{copy.subtitleParts[0]}</span>
              <span className="text-ochre" aria-hidden="true">
                ✦
              </span>
              <span>{copy.subtitleParts[1]}</span>
              <span className="text-ochre" aria-hidden="true">
                ✦
              </span>
              <span className="text-ochre">{copy.subtitleParts[2]}</span>
            </div>
            <div className="hero-draw w-44 sm:w-56 mt-1.5 text-ochre">
              <DoodleUnderline variant="swoosh" strokeWidth={2.2} />
            </div>
          </div>

          {/* Mobile Margin Note */}
          <div
            data-switching={isSwitching ? "true" : "false"}
            className="lang-swap-shell sm:hidden mt-3 text-center"
          >
            <MarginNote tone="paper" rotate={-1} className="text-base">
              {t(profile.sketchNotes.hero, locale)}
            </MarginNote>
          </div>
        </div>
      </div>

      {/* Lower Charcoal Ink Base Band (Ref 1 + Ref 3 Editorial Framing) */}
      <div className="relative bg-obsidian text-paper border-t-2 border-ink pt-7 sm:pt-9 pb-16 sm:pb-20">
        <div
          data-switching={isSwitching ? "true" : "false"}
          className="lang-swap-shell max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-8"
        >
          <p className="max-w-xl lg:max-w-md text-sm sm:text-base text-paper/80 leading-relaxed">
            {t(profile.tagline, locale)}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-7 w-full lg:flex-1 border-t lg:border-t-0 lg:border-l border-paper/15 pt-4 lg:pt-0 lg:pl-8">
            {profile.heroStats.map((stat, index) => (
              <div key={index} className="min-w-0">
                <dt className="text-[11px] sm:text-xs uppercase tracking-wider text-paper/65 leading-snug">
                  {t(stat.label, locale)}
                </dt>
                <dd className="font-display text-xl sm:text-2xl text-ochre leading-tight mt-0.5 tabular-nums">
                  {t(stat.value, locale)}
                </dd>
                <dd className="text-xs text-paper/70 leading-snug mt-0.5">
                  {t(stat.note, locale)}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Straddling Marigold Circular "Scroll down" Badge bridging into #about */}
        <Link
          href="#about"
          aria-label={copy.scrollDownAria}
          className="group absolute -bottom-11 sm:-bottom-12 left-1/2 -translate-x-1/2 z-30 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-ochre text-ink ink-border ink-shadow flex items-center justify-center hover:-translate-y-1 transition-transform"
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
              fill="#181A17"
              fontSize={locale === "id" ? "7.8" : "9.2"}
              fontWeight="700"
              letterSpacing={locale === "id" ? "1.6" : "2.1"}
            >
              <textPath href="#hero-scroll-badge-path" startOffset="0%">
                {badgeText}
              </textPath>
            </text>
          </svg>
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-paper ink-border flex items-center justify-center group-hover:translate-y-0.5 transition-transform">
            <ArrowDown className="w-4 h-4 text-ink" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </section>
  );
}
