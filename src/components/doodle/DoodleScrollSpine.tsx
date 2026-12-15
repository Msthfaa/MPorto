"use client";

import { useRef } from "react";
import {
  DrawSVGPlugin,
  ScrollTrigger,
  gsap,
  refreshScrollTriggerOnFonts,
  useGSAP,
} from "@/lib/gsap";

const MARGIN_CURVE_PATH =
  "M20 14C8 74 32 132 18 196C6 258 34 316 18 378C14 398 20 416 20 426";

const MILESTONE_POINTS = [
  { x: 20, y: 14 },
  { x: 23, y: 112 },
  { x: 16, y: 214 },
  { x: 25, y: 318 },
  { x: 20, y: 426 },
] as const;

/**
 * Fixed right-margin organic sketchbook curve that inks itself via DrawSVGPlugin
 * while a travelling ink-spark nib rides along the curve via MotionPathPlugin.
 */
export function DoodleScrollSpine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<SVGPathElement>(null);
  const nibRef = useRef<SVGGElement>(null);
  const ticksRef = useRef<SVGGElement>(null);

  useGSAP(
    () => {
      if (!threadRef.current || !nibRef.current) return;

      refreshScrollTriggerOnFonts();

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1280px) and (prefers-reduced-motion: no-preference)",
        () => {
          const pathEl = threadRef.current;
          const nibEl = nibRef.current;
          if (!pathEl || !nibEl) return;

          const ticks = ticksRef.current
            ? Array.from(ticksRef.current.querySelectorAll("path"))
            : [];

          gsap.set(pathEl, { drawSVG: "0%" });
          gsap.set(nibEl, { opacity: 1 });
          if (ticks.length > 0) {
            gsap.set(ticks, {
              scale: 0.45,
              opacity: 0.25,
              transformOrigin: "center",
            });
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          });

          tl.to(
            pathEl,
            {
              drawSVG: "100%",
              ease: "none",
              duration: 1,
            },
            0
          );

          tl.to(
            nibEl,
            {
              motionPath: {
                path: pathEl,
                align: pathEl,
                alignOrigin: [0.5, 0.5],
                autoRotate: true,
              },
              ease: "none",
              duration: 1,
            },
            0
          );

          if (ticks.length > 0) {
            tl.to(
              ticks,
              {
                scale: 1,
                opacity: 1,
                stagger: 1 / ticks.length,
                duration: 0.16,
                ease: "back.out(1.8)",
              },
              0
            );
          }

          return () => {
            tl.kill();
            ScrollTrigger.refresh();
          };
        }
      );

      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (threadRef.current && DrawSVGPlugin) {
          gsap.set(threadRef.current, { drawSVG: "100%" });
        }
        if (nibRef.current) {
          gsap.set(nibRef.current, { x: 20, y: 426, opacity: 0.9 });
        }
        if (ticksRef.current) {
          gsap.set(ticksRef.current.querySelectorAll("path"), {
            scale: 1,
            opacity: 0.9,
          });
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed right-3 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-center pointer-events-none select-none"
    >
      <svg
        width={40}
        height={440}
        viewBox="0 0 40 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        {/* Faint static studio margin guide curve */}
        <path
          d={MARGIN_CURVE_PATH}
          stroke="currentColor"
          strokeOpacity={0.16}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeDasharray="3 5"
        />

        {/* Active organic cobalt ink curve drawn via GSAP DrawSVGPlugin */}
        <path
          ref={threadRef}
          className="draw-svg doodle-draw"
          d={MARGIN_CURVE_PATH}
          stroke="#2563EB"
          strokeWidth={2.2}
          strokeLinecap="round"
        />

        {/* Milestone amber diamond ticks along the sketchbook curve */}
        <g ref={ticksRef}>
          {MILESTONE_POINTS.map((pt, index) => (
            <path
              key={index}
              d={`M${pt.x} ${pt.y - 4.5}L${pt.x + 4.5} ${pt.y}L${pt.x} ${
                pt.y + 4.5
              }L${pt.x - 4.5} ${pt.y}Z`}
              fill="#F59E0B"
              stroke="#111315"
              strokeWidth={1.5}
              strokeLinejoin="round"
            />
          ))}
        </g>

        {/* Travelling Jet Ink / Cobalt nib riding the curve via MotionPathPlugin */}
        <g ref={nibRef}>
          <circle
            cx={0}
            cy={0}
            r={7.5}
            fill="#FAF9F6"
            stroke="#111315"
            strokeWidth={1.75}
          />
          <path
            d="M0 -5.2C0.8 -1.6 1.6 -0.8 5.2 0C1.6 0.8 0.8 1.6 0 5.2C-0.8 1.6 -1.6 0.8 -5.2 0C-1.6 -0.8 -0.8 -1.6 0 -5.2Z"
            fill="#2563EB"
            stroke="#111315"
            strokeWidth={1}
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
