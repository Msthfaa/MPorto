"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { Draggable } from "gsap/Draggable";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { CustomEase } from "gsap/CustomEase";
import { CustomWiggle } from "gsap/CustomWiggle";
import { useGSAP } from "@gsap/react";

export const SKETCH_EASE = "sketchSnap";
export const DOODLE_WIGGLE = "doodleWiggle";

let isRegistered = false;

if (typeof window !== "undefined" && !isRegistered) {
  gsap.registerPlugin(
    ScrollTrigger,
    DrawSVGPlugin,
    SplitText,
    Flip,
    Draggable,
    MotionPathPlugin,
    CustomEase,
    CustomWiggle,
    useGSAP
  );

  CustomEase.create(SKETCH_EASE, "M0,0 C0.18,0.88 0.28,1.04 1,1");
  CustomWiggle.create(DOODLE_WIGGLE, {
    wiggles: 5,
    type: "easeOut",
  });

  isRegistered = true;
}

/**
 * Refreshes ScrollTrigger measurements once web fonts have finished loading
 * so pinned sections, split lines, and scroll-linked doodles align accurately.
 */
export function refreshScrollTriggerOnFonts(): void {
  if (typeof document === "undefined" || !("fonts" in document)) return;

  void document.fonts.ready.then(() => {
    ScrollTrigger.refresh();
  });
}

export {
  gsap,
  ScrollTrigger,
  DrawSVGPlugin,
  SplitText,
  Flip,
  Draggable,
  MotionPathPlugin,
  CustomEase,
  CustomWiggle,
  useGSAP,
};
