"use client";

import { useRef } from "react";
import { hobbies, t, uiCopy, type HobbyItem } from "@/data";
import { DoodleSparkle, MarginNote, useLanguage } from "@/components/doodle";
import {
  DOODLE_WIGGLE,
  Draggable,
  SKETCH_EASE,
  ScrollTrigger,
  gsap,
  refreshScrollTriggerOnFonts,
  useGSAP,
} from "@/lib/gsap";

function HobbyDoodleIcon({ iconName }: { iconName: HobbyItem["iconName"] }) {
  switch (iconName) {
    case "pen-tool":
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="w-7 h-7 text-ink overflow-visible"
        >
          <path
            className="hobby-draw draw-svg doodle-draw"
            d="M24.5 5.5L30.5 11.5L14 28L6 30L8 22L24.5 5.5Z"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="hobby-draw draw-svg doodle-draw"
            d="M20.5 9.5L26.5 15.5"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
          />
          <path
            className="hobby-draw draw-svg doodle-draw"
            d="M6 32C11 32 16 33 22 31"
            stroke="#D95D39"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </svg>
      );
    case "sparkles":
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="w-7 h-7 text-ink overflow-visible"
        >
          <path
            className="hobby-draw draw-svg doodle-draw"
            d="M16 5C17.2 12.2 19.8 14.8 27 16C19.8 17.2 17.2 19.8 16 27C14.8 19.8 12.2 17.2 5 16C12.2 14.8 14.8 12.2 16 5Z"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="hobby-draw draw-svg doodle-draw"
            d="M27.5 23.5V30.5M24 27H31"
            stroke="#D95D39"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </svg>
      );
    case "cpu":
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="w-7 h-7 text-ink overflow-visible"
        >
          <rect
            className="hobby-draw draw-svg doodle-draw"
            x="10"
            y="10"
            width="16"
            height="16"
            rx="3"
            stroke="currentColor"
            strokeWidth={2}
          />
          <rect
            className="hobby-draw draw-svg doodle-draw"
            x="14.5"
            y="14.5"
            width="7"
            height="7"
            rx="1"
            stroke="#D95D39"
            strokeWidth={2}
          />
          <path
            className="hobby-draw draw-svg doodle-draw"
            d="M14 5V10M22 5V10M14 26V31M22 26V31M5 14H10M5 22H10M26 14H31M26 22H31"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </svg>
      );
    case "coffee":
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="w-7 h-7 text-ink overflow-visible"
        >
          <path
            className="hobby-draw draw-svg doodle-draw"
            d="M7 15H24V22C24 26.4 20.4 30 16 30H15C10.6 30 7 26.4 7 22V15Z"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <path
            className="hobby-draw draw-svg doodle-draw"
            d="M24 17H27C28.9 17 30.5 18.6 30.5 20.5C30.5 22.4 28.9 24 27 24H24"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
          />
          <path
            className="hobby-draw draw-svg doodle-draw"
            d="M12 10C12 8 13.5 7 13.5 5M18 10C18 8 19.5 7 19.5 5"
            stroke="#D95D39"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </svg>
      );
    case "zap":
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="w-7 h-7 text-ink overflow-visible"
        >
          <path
            className="hobby-draw draw-svg doodle-draw"
            d="M20 4L8 20H17.5L15.5 32L28 16H18.5L20 4Z"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="hobby-draw draw-svg doodle-draw"
            d="M5 10L8 12M28 24L31 26"
            stroke="#D95D39"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

function triggerHobbyWiggle(target: Element) {
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  gsap.fromTo(
    target,
    { rotation: 0 },
    {
      rotation: 3.5,
      duration: 0.45,
      ease: DOODLE_WIGGLE,
      overwrite: "auto",
    }
  );
}

export default function Hobbies() {
  const sectionRef = useRef<HTMLElement>(null);
  const { locale, isSwitching } = useLanguage();
  const copy = uiCopy[locale].hobbies;

  const dragHint =
    locale === "id"
      ? "Seret & lepaskan coretan ini!"
      : "Drag & toss the doodles!";

  useGSAP(
    () => {
      refreshScrollTriggerOnFonts();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".hobby-draggable");
        if (cards.length > 0) {
          gsap.from(cards, {
            y: 24,
            scale: 0.94,
            duration: 0.6,
            stagger: 0.07,
            ease: SKETCH_EASE,
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 84%",
              once: true,
            },
          });
        }

        const paths = gsap.utils.toArray<SVGElement>(".hobby-draw");
        if (paths.length > 0) {
          gsap.fromTo(
            paths,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 0.75,
              stagger: 0.05,
              ease: SKETCH_EASE,
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 82%",
                once: true,
              },
            }
          );
        }

        return () => {
          ScrollTrigger.refresh();
        };
      });

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const instances = Draggable.create(".hobby-draggable", {
            type: "x,y",
            bounds: sectionRef.current ?? undefined,
            edgeResistance: 0.65,
            zIndexBoost: true,
            cursor: "grab",
            activeCursor: "grabbing",
            onPress() {
              gsap.to(this.target, {
                scale: 1.03,
                duration: 0.16,
                ease: SKETCH_EASE,
              });
            },
            onClick() {
              triggerHobbyWiggle(this.target);
            },
            onDragEnd() {
              gsap.to(this.target, {
                x: 0,
                y: 0,
                rotation: 0,
                scale: 1,
                duration: 0.85,
                ease: "elastic.out(1, 0.42)",
              });
            },
          });

          return () => {
            instances.forEach((instance) => instance.kill());
          };
        }
      );

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".hobby-draw", { drawSVG: "100%" });
        gsap.set(".hobby-draggable", { clearProps: "transform" });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="hobbies"
      aria-labelledby="hobbies-heading"
      className="relative bg-paper text-ink py-16 sm:py-22 px-5 sm:px-8 border-t-2 border-ink"
    >
      <div
        data-switching={isSwitching ? "true" : "false"}
        className="lang-swap-shell max-w-6xl mx-auto"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">
              <DoodleSparkle size={14} className="text-coral" />
              <span>{copy.eyebrow}</span>
            </div>
            <h2
              id="hobbies-heading"
              className="font-display text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight leading-none"
            >
              {copy.headingPrefix}{" "}
              <span className="text-coral">{copy.headingAccent}</span>
            </h2>
          </div>

          <div className="flex flex-col md:items-end gap-1">
            <MarginNote rotate={1.5} tone="graphite" className="text-lg sm:text-xl">
              {copy.marginNote}
            </MarginNote>
            <MarginNote
              rotate={-1.5}
              tone="coral"
              className="hidden lg:inline-block text-base"
            >
              ✦ {dragHint}
            </MarginNote>
          </div>
        </div>

        {/* Interest Pill Strip + Interactive Draggable Cards */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {hobbies.map((hobby) => (
            <span
              key={`pill-${hobby.id}`}
              className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-paper text-ink border-2 border-ochre"
            >
              ✦ {t(hobby.title, locale)}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {hobbies.map((hobby) => (
            <article
              key={hobby.id}
              onClick={(e) => {
                if (typeof window !== "undefined" && window.innerWidth < 1024) {
                  triggerHobbyWiggle(e.currentTarget);
                }
              }}
              className="hobby-card hobby-draggable select-none bg-stone/75 rounded-2xl ink-border ink-shadow-sm p-5 flex flex-col gap-3.5 transition-colors hover:bg-paper"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-14 h-14 rounded-full bg-ochre ink-border ink-shadow-sm flex items-center justify-center shrink-0">
                  <HobbyDoodleIcon iconName={hobby.iconName} />
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide bg-paper border border-ochre text-ink">
                  {t(hobby.tag, locale)}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base font-extrabold text-ink leading-snug">
                  {t(hobby.title, locale)}
                </h3>
                <p className="text-xs sm:text-sm text-graphite leading-relaxed">
                  {t(hobby.description, locale)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
