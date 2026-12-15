"use client";

import type { CSSProperties, ReactNode } from "react";
import { useSketchNotes } from "./SketchNoteContext";

export interface DoodleBaseProps {
  className?: string;
  strokeWidth?: number;
  style?: CSSProperties;
}

export interface DoodleSparkleProps extends DoodleBaseProps {
  size?: number;
  variant?: "stroke" | "filled";
}

/**
 * Hand-crafted 4-point star sparkle accent ready for GSAP DrawSVGPlugin.
 */
export function DoodleSparkle({
  className = "",
  size = 24,
  strokeWidth = 2,
  variant = "stroke",
  style,
}: DoodleSparkleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill={variant === "filled" ? "currentColor" : "none"}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 overflow-visible ${className}`}
      style={style}
    >
      <path
        className="draw-svg doodle-draw"
        d="M16 2.5C17.4 11.4 20.6 14.6 29.5 16C20.6 17.4 17.4 20.6 16 29.5C14.6 20.6 11.4 17.4 2.5 16C11.4 14.6 14.6 11.4 16 2.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export interface DoodleArrowProps extends DoodleBaseProps {
  flip?: boolean;
  rotation?: number;
  variant?: "curved" | "swoop" | "down";
  tickColor?: string;
}

/**
 * Curved hand-drawn sketch arrow with twin motion ticks.
 */
export function DoodleArrow({
  className = "",
  strokeWidth = 2,
  flip = false,
  rotation = 0,
  variant = "curved",
  tickColor = "#2563EB",
  style,
}: DoodleArrowProps) {
  const transforms: string[] = [];
  if (flip) transforms.push("scaleX(-1)");
  if (rotation !== 0) transforms.push(`rotate(${rotation}deg)`);

  const mergedStyle: CSSProperties = {
    ...(transforms.length > 0 ? { transform: transforms.join(" ") } : {}),
    ...style,
  };

  if (variant === "down") {
    return (
      <svg
        width={44}
        height={64}
        viewBox="0 0 44 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={`shrink-0 overflow-visible ${className}`}
        style={mergedStyle}
      >
        <path
          className="draw-svg doodle-draw"
          d="M18 4C11 19 14 38 24 56"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="draw-svg doodle-draw"
          d="M14 48L24.5 57.5L31 44.5"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="draw-svg doodle-draw"
          d="M28 11L35 8M30 17L38 14"
          stroke={tickColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === "swoop") {
    return (
      <svg
        width={88}
        height={48}
        viewBox="0 0 88 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={`shrink-0 overflow-visible ${className}`}
        style={mergedStyle}
      >
        <path
          className="draw-svg doodle-draw"
          d="M4 34C22 12 52 10 80 26"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="draw-svg doodle-draw"
          d="M71 17L82 27L68 32"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="draw-svg doodle-draw"
          d="M20 9L24 3M27 11L32 5"
          stroke={tickColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width={80}
      height={54}
      viewBox="0 0 80 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 overflow-visible ${className}`}
      style={mergedStyle}
    >
      <path
        className="draw-svg doodle-draw"
        d="M6 12C22 6 42 10 53 23C60 31 63 39 67 45"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="draw-svg doodle-draw"
        d="M55 41L68 47L73 33"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="draw-svg doodle-draw"
        d="M15 24L9 30M21 29L15 35"
        stroke={tickColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export interface DoodleUnderlineProps extends DoodleBaseProps {
  variant?: "double" | "squiggle" | "swoosh";
}

/**
 * Organic hand-drawn double or squiggle underline for display keywords.
 */
export function DoodleUnderline({
  className = "",
  strokeWidth = 2,
  variant = "double",
  style,
}: DoodleUnderlineProps) {
  if (variant === "squiggle") {
    return (
      <svg
        viewBox="0 0 180 18"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={`w-full h-3.5 overflow-visible ${className}`}
        style={style}
      >
        <path
          className="draw-svg doodle-draw"
          d="M2 10C18 4 30 14 46 9C62 4 74 14 90 9C106 4 118 14 134 9C150 4 162 13 178 8"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (variant === "swoosh") {
    return (
      <svg
        viewBox="0 0 180 16"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={`w-full h-3 overflow-visible ${className}`}
        style={style}
      >
        <path
          className="draw-svg doodle-draw"
          d="M3 11C58 4 122 3 177 9"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 20"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={`w-full h-4 overflow-visible ${className}`}
      style={style}
    >
      <path
        className="draw-svg doodle-draw"
        d="M3 8C54 3 126 3 177 7"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="draw-svg doodle-draw"
        d="M12 15C62 11 118 11 168 14"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export interface DoodleSpiralProps extends DoodleBaseProps {
  flip?: boolean;
  rotation?: number;
  size?: number;
}

/**
 * Loopy hand-drawn ink spiral curl accent.
 */
export function DoodleSpiral({
  className = "",
  strokeWidth = 2,
  flip = false,
  rotation = 0,
  size = 44,
  style,
}: DoodleSpiralProps) {
  const transforms: string[] = [];
  if (flip) transforms.push("scaleX(-1)");
  if (rotation !== 0) transforms.push(`rotate(${rotation}deg)`);

  const mergedStyle: CSSProperties = {
    ...(transforms.length > 0 ? { transform: transforms.join(" ") } : {}),
    ...style,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 overflow-visible ${className}`}
      style={mergedStyle}
    >
      <path
        className="draw-svg doodle-draw"
        d="M8 38C4 26 12 14 23 14C32 14 37 21 35 28C33 34 26 36 21 33C17 30 17 24 21 21C25 18 31 20 34 15C38 9 36 4 42 4"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export interface DoodleTapeProps {
  className?: string;
  rotation?: number;
  variant?: "kraft" | "ochre" | "stone" | "cobalt" | "amber";
  style?: CSSProperties;
}

const TAPE_PALETTE: Record<NonNullable<DoodleTapeProps["variant"]>, string> = {
  kraft: "#E8E3D9",
  ochre: "#FDE68A",
  stone: "#F1EFEA",
  cobalt: "#DBEAFE",
  amber: "#FDE68A",
};

/**
 * Masking tape strip SVG with torn ends for pinning crisp studio artifacts.
 */
export function DoodleTape({
  className = "",
  rotation = -4,
  variant = "kraft",
  style,
}: DoodleTapeProps) {
  const fill = TAPE_PALETTE[variant];

  return (
    <svg
      width={88}
      height={26}
      viewBox="0 0 88 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none select-none shrink-0 ${className}`}
      style={{ transform: `rotate(${rotation}deg)`, ...style }}
    >
      <path
        d="M4 3L83 2L81 7L85 11L82 16L86 22L5 24L7 18L2 14L6 9L4 3Z"
        fill={fill}
        fillOpacity={0.88}
        stroke="#111315"
        strokeOpacity={0.36}
        strokeWidth={1.25}
        strokeLinejoin="round"
      />
      <path
        d="M16 7L22 19M32 6L37 18M50 6L55 18M68 6L73 17"
        stroke="#111315"
        strokeOpacity={0.14}
        strokeWidth={1.2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export interface DoodleDividerProps extends DoodleBaseProps {
  diamondSize?: number;
  withCenterSparkle?: boolean;
}

/**
 * Diamond-terminated editorial ink rule (◆———◆) inspired by studio zine layouts.
 */
export function DoodleDivider({
  className = "",
  strokeWidth = 2,
  diamondSize = 10,
  withCenterSparkle = false,
  style,
}: DoodleDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-2.5 w-full ${className}`}
      style={style}
    >
      <svg
        width={diamondSize}
        height={diamondSize}
        viewBox="0 0 12 12"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path d="M6 0.5L11.5 6L6 11.5L0.5 6L6 0.5Z" />
      </svg>

      <svg
        viewBox="0 0 200 6"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="doodle-divider-line flex-1 h-1.5 overflow-visible"
      >
        <line
          className="draw-svg doodle-draw"
          x1="0"
          y1="3"
          x2="200"
          y2="3"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      </svg>

      {withCenterSparkle && (
        <>
          <DoodleSparkle size={14} strokeWidth={strokeWidth} />
          <svg
            viewBox="0 0 200 6"
            fill="none"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            className="doodle-divider-line flex-1 h-1.5 overflow-visible"
          >
            <line
              className="draw-svg doodle-draw"
              x1="0"
              y1="3"
              x2="200"
              y2="3"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
          </svg>
        </>
      )}

      <svg
        width={diamondSize}
        height={diamondSize}
        viewBox="0 0 12 12"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path d="M6 0.5L11.5 6L6 11.5L0.5 6L6 0.5Z" />
      </svg>
    </div>
  );
}

export interface MarginNoteProps {
  children: ReactNode;
  className?: string;
  rotate?: number;
  tone?: "cobalt" | "amber" | "ink" | "paper" | "graphite" | "ochre" | "coral";
  style?: CSSProperties;
}

const TONE_CLASS: Record<NonNullable<MarginNoteProps["tone"]>, string> = {
  cobalt: "text-cobalt",
  amber: "text-amber",
  ink: "text-ink",
  paper: "text-paper",
  graphite: "text-graphite",
  ochre: "text-amber",
  coral: "text-cobalt",
};

/**
 * Handwritten Caveat margin note that respects the interactive SketchNoteContext toggle.
 */
export function MarginNote({
  children,
  className = "",
  rotate = -2,
  tone = "graphite",
  style,
}: MarginNoteProps) {
  const { showNotes } = useSketchNotes();

  return (
    <span
      aria-hidden={!showNotes}
      className={`font-hand inline-block leading-tight select-none transition-[opacity,transform] duration-200 ${TONE_CLASS[tone]} ${
        showNotes
          ? "opacity-100 scale-100"
          : "opacity-0 scale-95 pointer-events-none invisible"
      } ${className}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        ...style,
      }}
    >
      {children}
    </span>
  );
}
