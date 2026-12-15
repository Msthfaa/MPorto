"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { t, uiCopy } from "@/data/i18n";
import {
  DoodleArrow,
  DoodleSparkle,
  DoodleTape,
  MarginNote,
  useLanguage,
} from "@/components/doodle";
import {
  DOODLE_WIGGLE,
  SKETCH_EASE,
  SplitText,
  gsap,
  refreshScrollTriggerOnFonts,
  useGSAP,
} from "@/lib/gsap";

function GitHubMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="w-4 h-4 shrink-0"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="w-4 h-4 shrink-0"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const sheetContentRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const leftTapeRef = useRef<HTMLDivElement>(null);
  const rightTapeRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const { locale, isSwitching } = useLanguage();
  const copy = uiCopy[locale].about;

  const githubSocial = profile.socials.find((s) => s.id === "github");
  const linkedinSocial = profile.socials.find((s) => s.id === "linkedin");
  const languages = t(profile.languages, locale);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      refreshScrollTriggerOnFonts();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const arrowPaths = gsap.utils.toArray<SVGPathElement>(
          ".about-arrow .draw-svg",
          root
        );
        const wiggleTargets = gsap.utils.toArray<HTMLElement>(
          ".about-wiggle",
          root
        );

        // Subtle sheet rise on scroll entry
        let sheetTween: gsap.core.Tween | null = null;
        if (sheetContentRef.current) {
          sheetTween = gsap.fromTo(
            sheetContentRef.current,
            { y: 20 },
            {
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top 95%",
                end: "top 45%",
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        // SplitText masked editorial headline
        let splitInstance: SplitText | null = null;
        if (headlineRef.current) {
          splitInstance = SplitText.create(headlineRef.current, {
            type: "lines,words",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) => {
              gsap.from(self.words, {
                yPercent: 110,
                duration: 0.7,
                stagger: 0.04,
                ease: SKETCH_EASE,
                scrollTrigger: {
                  trigger: headlineRef.current,
                  start: "top 86%",
                  once: true,
                },
              });
            },
          });
        }

        // Portrait frame settle
        if (frameRef.current) {
          gsap.from(frameRef.current, {
            scale: 0.94,
            y: 18,
            duration: 0.68,
            ease: SKETCH_EASE,
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top 84%",
              once: true,
            },
          });
        }

        // Kraft tape snap onto corners
        const tapes = [leftTapeRef.current, rightTapeRef.current].filter(Boolean);
        if (tapes.length > 0) {
          gsap.from(tapes, {
            y: -14,
            scale: 1.12,
            duration: 0.48,
            stagger: 0.1,
            ease: SKETCH_EASE,
            scrollTrigger: {
              trigger: frameRef.current ?? root,
              start: "top 82%",
              once: true,
            },
          });
        }

        // DrawSVG hand-drawn arrow pointing to portrait
        if (arrowPaths.length > 0) {
          gsap.fromTo(
            arrowPaths,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 0.82,
              stagger: 0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: root,
                start: "top 78%",
                once: true,
              },
            }
          );
        }

        // Identity pills snap
        if (pillsRef.current) {
          const pills = Array.from(pillsRef.current.children);
          gsap.from(pills, {
            y: 10,
            scale: 0.9,
            duration: 0.44,
            stagger: 0.08,
            ease: SKETCH_EASE,
            scrollTrigger: {
              trigger: frameRef.current ?? pillsRef.current,
              start: "top 80%",
              once: true,
            },
          });
        }

        // Tactile DOODLE_WIGGLE micro-shake on hover for pills & CTAs
        const cleanupFns: Array<() => void> = [];
        for (const el of wiggleTargets) {
          const onEnter = () => {
            gsap.fromTo(
              el,
              { rotation: 0 },
              {
                rotation: 3.5,
                duration: 0.45,
                ease: DOODLE_WIGGLE,
                overwrite: "auto",
              }
            );
          };
          el.addEventListener("mouseenter", onEnter);
          cleanupFns.push(() => el.removeEventListener("mouseenter", onEnter));
        }

        return () => {
          sheetTween?.kill();
          splitInstance?.revert();
          for (const fn of cleanupFns) fn();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        const arrowPaths = gsap.utils.toArray<SVGPathElement>(
          ".about-arrow .draw-svg",
          root
        );
        if (arrowPaths.length > 0) {
          gsap.set(arrowPaths, { drawSVG: "100%" });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [locale], revertOnUpdate: true }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-20 bg-stone text-ink border-t-2 border-ink py-12 md:py-14"
    >
      <div ref={sheetContentRef} className="max-w-6xl mx-auto px-5 sm:px-8 pt-4 sm:pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Compact Cobalt + Amber Portrait Frame + Slim Contact Bar */}
          <div className="lg:col-span-4 max-w-[310px] mx-auto lg:mx-0 w-full">
            <div ref={frameRef} className="relative pt-3.5">
              {/* Amber & Cobalt Masking Tape Strips */}
              <div ref={leftTapeRef} className="absolute top-0 left-5 z-30">
                <DoodleTape variant="amber" rotation={-6} />
              </div>
              <div ref={rightTapeRef} className="absolute top-0.5 right-5 z-30">
                <DoodleTape variant="cobalt" rotation={5} />
              </div>

              {/* Cobalt backing offset */}
              <div
                aria-hidden="true"
                className="absolute inset-x-2.5 top-6 bottom-0 translate-x-2 translate-y-2 rounded-2xl bg-cobalt ink-border"
              />

              {/* Primary Amber Portrait + Slim Obsidian Contact Bar */}
              <div className="relative z-10 rounded-2xl overflow-hidden ink-border ink-shadow bg-amber">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-amber">
                  <div
                    aria-hidden="true"
                    className="absolute top-5 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full bg-paper/45"
                  />

                  <Image
                    src={profile.photoUrl}
                    alt={copy.photoAlt}
                    fill
                    sizes="(max-width: 1024px) 85vw, 310px"
                    className="object-cover object-center contrast-[1.03] saturate-[0.95]"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-obsidian/35 to-transparent"
                  />
                </div>

                {/* Compact Overlapping Identity Pill Tags */}
                <div
                  ref={pillsRef}
                  data-switching={isSwitching ? "true" : "false"}
                  className="lang-swap-shell relative z-20 -mt-4 px-3.5 flex flex-wrap gap-2"
                >
                  <span className="about-wiggle inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-paper text-ink text-[11px] font-bold ink-border ink-shadow-sm">
                    <MapPin className="w-3 h-3 text-cobalt" aria-hidden="true" />
                    <span>{profile.shortLocation}</span>
                  </span>
                  <span className="about-wiggle inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cobalt text-white text-[11px] font-bold ink-border ink-shadow-sm">
                    <span className="text-amber" aria-hidden="true">
                      ✦
                    </span>
                    <span>PENS</span>
                  </span>
                </div>

                {/* Slim 1-Row Jet Ink Contact Bar */}
                <div className="bg-obsidian text-paper px-4 py-2.5 mt-2.5 border-t-2 border-ink flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm text-paper hover:text-amber transition-colors truncate font-medium"
                  >
                    <Mail
                      className="w-3.5 h-3.5 text-amber shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">{profile.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Essence-Only Bio */}
          <div className="lg:col-span-8 space-y-4">
            {/* Handwritten Greeting + Arrow pointing to Portrait */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="about-arrow hidden sm:block text-ink">
                <DoodleArrow
                  variant="curved"
                  flip
                  rotation={-12}
                  tickColor="#2563EB"
                  className="w-14 h-9"
                />
              </div>

              <span
                data-switching={isSwitching ? "true" : "false"}
                className="lang-swap-shell font-hand text-3xl sm:text-4xl font-bold text-cobalt leading-none"
              >
                {copy.greeting}
              </span>

              <div
                data-switching={isSwitching ? "true" : "false"}
                className="lang-swap-shell inline-block"
              >
                <MarginNote tone="cobalt" rotate={-1.5} className="text-base sm:text-lg font-semibold">
                  ({t(profile.sketchNotes.about, locale)})
                </MarginNote>
              </div>
            </div>

            {/* Section Headline (SplitText keyed by locale) */}
            <div
              data-switching={isSwitching ? "true" : "false"}
              className="lang-swap-shell space-y-1.5"
            >
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-cobalt">
                <DoodleSparkle
                  size={14}
                  variant="filled"
                  className="text-amber"
                />
                <span>{copy.eyebrow}</span>
              </div>
              <h2
                key={locale}
                ref={headlineRef}
                className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[0.98] tracking-tight text-ink uppercase"
              >
                {copy.headingPrefix}{" "}
                <span className="text-cobalt">{copy.headingAccent}</span>
              </h2>
            </div>

            {/* Essence-Only 2-Sentence Bio */}
            <p
              data-switching={isSwitching ? "true" : "false"}
              className="lang-swap-shell text-graphite text-base sm:text-[1.0625rem] leading-relaxed max-w-2xl"
            >
              {t(profile.shortBio, locale)}
            </p>

            {/* Compact 1-Row Availability & Languages Pill Strip */}
            <div
              data-switching={isSwitching ? "true" : "false"}
              className="lang-swap-shell flex flex-wrap items-center gap-2 text-xs font-semibold"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-ink border border-ink/20">
                <span className="w-1.5 h-1.5 rounded-full bg-cobalt" aria-hidden="true" />
                {t(profile.availability, locale)}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-graphite border border-ink/20">
                {languages.join(" · ")}
              </span>
            </div>

            {/* Tactile Action Buttons */}
            <div
              data-switching={isSwitching ? "true" : "false"}
              className="lang-swap-shell flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href={profile.cvUrl}
                download={profile.cvDownloadName}
                className="about-wiggle inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cobalt text-white text-sm font-bold ink-border ink-shadow-sm hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#111315] active:translate-y-0 transition-all"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{copy.downloadCv}</span>
              </a>

              {githubSocial && (
                <a
                  href={githubSocial.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-wiggle inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-ink text-sm font-bold ink-border ink-shadow-sm hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#111315] active:translate-y-0 transition-all"
                >
                  <GitHubMark />
                  <span>{t(githubSocial.label, locale)}</span>
                  <ArrowUpRight className="w-4 h-4 text-graphite" aria-hidden="true" />
                </a>
              )}

              {linkedinSocial && (
                <a
                  href={linkedinSocial.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-wiggle inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber text-ink text-sm font-bold ink-border ink-shadow-sm hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#111315] active:translate-y-0 transition-all"
                >
                  <LinkedInMark />
                  <span>{t(linkedinSocial.label, locale)}</span>
                  <ArrowUpRight className="w-4 h-4 text-ink" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
