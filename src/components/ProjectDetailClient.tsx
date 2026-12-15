"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Layers,
  Pause,
  Pencil,
  Play,
  RotateCcw,
  ShieldCheck,
  StepForward,
} from "lucide-react";
import {
  projects,
  type PipelineStep,
  type Project,
  type ProjectLink,
} from "@/data/projects";
import { t, uiCopy, type Locale } from "@/data/i18n";
import {
  DoodleDivider,
  DoodleSparkle,
  DoodleTape,
  DoodleUnderline,
  MarginNote,
  useLanguage,
  useSketchNotes,
} from "@/components/doodle";
import {
  DOODLE_WIGGLE,
  SKETCH_EASE,
  SplitText,
  gsap,
  refreshScrollTriggerOnFonts,
  useGSAP,
} from "@/lib/gsap";

export interface ProjectDetailClientProps {
  project: Project;
  prevProject: Project | null;
  nextProject: Project | null;
}

function RepoIcon({ type }: { type: ProjectLink["type"] }) {
  if (type === "github") {
    return (
      <svg
        width={16}
        height={16}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.65 3.01 8.59 7.19 9.98.52.1.71-.23.71-.5v-1.76c-2.92.64-3.54-1.41-3.54-1.41-.48-1.22-1.17-1.54-1.17-1.54-.95-.65.07-.64.07-.64 1.05.08 1.61 1.08 1.61 1.08.94 1.61 2.46 1.14 3.06.87.09-.68.37-1.14.67-1.4-2.33-.27-4.78-1.17-4.78-5.19 0-1.15.41-2.08 1.08-2.82-.11-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.08a10.02 10.02 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.52.1 2.79.67.74 1.08 1.67 1.08 2.82 0 4.03-2.46 4.92-4.8 5.18.38.33.72.97.72 1.96v2.9c0 .27.19.6.72.5A10.51 10.51 0 0 0 22.5 12C22.5 6.2 17.8 1.5 12 1.5Z" />
      </svg>
    );
  }

  if (type === "gitlab") {
    return (
      <svg
        width={16}
        height={16}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M22.65 14.39 12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0 1 18.6 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.51L23 13.45a.84.84 0 0 1-.35.94Z" />
      </svg>
    );
  }

  return <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />;
}

const STEP_ACCENT_BADGE: Record<PipelineStep["accent"], string> = {
  ink: "bg-obsidian text-paper",
  ochre: "bg-ochre text-ink",
  coral: "bg-coral text-paper",
  forest: "bg-forest text-paper",
};

type AlgoMode = "quicksort" | "insertion" | "binary";

interface SortFrame {
  values: number[];
  active: number[];
  pivot: number | null;
  swapped: number[];
  sorted: number[];
  comparisons: number;
  swaps: number;
  note: string;
}

interface SearchFrame {
  values: number[];
  target: number;
  left: number;
  mid: number | null;
  right: number;
  foundIndex: number | null;
  comparisons: number;
  note: string;
}

const INITIAL_ARRAY = [64, 34, 88, 25, 72, 46, 58, 19];
const SORTED_SEARCH_ARRAY = [19, 25, 34, 46, 58, 64, 72, 88];
const SEARCH_TARGET = 58;

function buildQuickSortFrames(input: number[], locale: Locale): SortFrame[] {
  const arr = [...input];
  const sorted = new Set<number>();
  const frames: SortFrame[] = [
    {
      values: [...arr],
      active: [],
      pivot: null,
      swapped: [],
      sorted: [],
      comparisons: 0,
      swaps: 0,
      note:
        locale === "id"
          ? "Metrik koleksi perpustakaan awal sebelum diurutkan."
          : "Initial unsorted library collection metrics.",
    },
  ];

  let comparisons = 0;
  let swaps = 0;

  function quickSort(low: number, high: number) {
    if (low > high) return;
    if (low === high) {
      sorted.add(low);
      frames.push({
        values: [...arr],
        active: [low],
        pivot: null,
        swapped: [],
        sorted: Array.from(sorted),
        comparisons,
        swaps,
        note:
          locale === "id"
            ? `Elemen ${arr[low]} sudah berada di posisi akhir yang terurut.`
            : `Element ${arr[low]} is in its final sorted position.`,
      });
      return;
    }

    const pivotVal = arr[high];
    let i = low - 1;

    frames.push({
      values: [...arr],
      active: [],
      pivot: high,
      swapped: [],
      sorted: Array.from(sorted),
      comparisons,
      swaps,
      note:
        locale === "id"
          ? `Memilih pivot ${pivotVal} pada indeks ${high}.`
          : `Selected pivot ${pivotVal} at index ${high}.`,
    });

    for (let j = low; j < high; j++) {
      comparisons += 1;
      frames.push({
        values: [...arr],
        active: [j],
        pivot: high,
        swapped: [],
        sorted: Array.from(sorted),
        comparisons,
        swaps,
        note:
          locale === "id"
            ? `Membandingkan ${arr[j]} terhadap pivot ${pivotVal}.`
            : `Comparing ${arr[j]} against pivot ${pivotVal}.`,
      });

      if (arr[j] < pivotVal) {
        i += 1;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          swaps += 1;
          frames.push({
            values: [...arr],
            active: [],
            pivot: high,
            swapped: [i, j],
            sorted: Array.from(sorted),
            comparisons,
            swaps,
            note:
              locale === "id"
                ? `Menukar ${arr[i]} dan ${arr[j]} di partisi kiri.`
                : `Swapped ${arr[i]} and ${arr[j]} inside left partition.`,
          });
        }
      }
    }

    const pivotTarget = i + 1;
    if (pivotTarget !== high) {
      [arr[pivotTarget], arr[high]] = [arr[high], arr[pivotTarget]];
      swaps += 1;
    }
    sorted.add(pivotTarget);
    frames.push({
      values: [...arr],
      active: [],
      pivot: pivotTarget,
      swapped: pivotTarget !== high ? [pivotTarget, high] : [],
      sorted: Array.from(sorted),
      comparisons,
      swaps,
      note:
        locale === "id"
          ? `Menempatkan pivot ${pivotVal} pada indeks ${pivotTarget}.`
          : `Placed pivot ${pivotVal} at index ${pivotTarget}.`,
    });

    quickSort(low, pivotTarget - 1);
    quickSort(pivotTarget + 1, high);
  }

  quickSort(0, arr.length - 1);
  frames.push({
    values: [...arr],
    active: [],
    pivot: null,
    swapped: [],
    sorted: arr.map((_, idx) => idx),
    comparisons,
    swaps,
    note:
      locale === "id"
        ? `Quick Sort selesai — ${comparisons} perbandingan, ${swaps} pertukaran.`
        : `Quick Sort complete — ${comparisons} comparisons, ${swaps} swaps.`,
  });

  return frames;
}

function buildInsertionSortFrames(input: number[], locale: Locale): SortFrame[] {
  const arr = [...input];
  const frames: SortFrame[] = [
    {
      values: [...arr],
      active: [],
      pivot: null,
      swapped: [],
      sorted: [0],
      comparisons: 0,
      swaps: 0,
      note:
        locale === "id"
          ? `Mulai dengan indeks 0 (${arr[0]}) sebagai awalan terurut.`
          : `Start with index 0 (${arr[0]}) as sorted prefix.`,
    },
  ];

  let comparisons = 0;
  let swaps = 0;

  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    const sortedPrefix = Array.from({ length: i }, (_, idx) => idx);

    frames.push({
      values: [...arr],
      active: [i],
      pivot: i,
      swapped: [],
      sorted: sortedPrefix,
      comparisons,
      swaps,
      note:
        locale === "id"
          ? `Mengambil kunci ${key} untuk disisipkan ke awalan terurut.`
          : `Picking key ${key} to insert into sorted prefix.`,
    });

    while (j >= 0) {
      comparisons += 1;
      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        arr[j] = key;
        swaps += 1;
        frames.push({
          values: [...arr],
          active: [j],
          pivot: j,
          swapped: [j, j + 1],
          sorted: sortedPrefix,
          comparisons,
          swaps,
          note:
            locale === "id"
              ? `Menggeser ${arr[j + 1]} ke kanan untuk memberi ruang bagi ${key}.`
              : `Shifted ${arr[j + 1]} right to make room for ${key}.`,
        });
        j -= 1;
      } else {
        frames.push({
          values: [...arr],
          active: [j],
          pivot: j + 1,
          swapped: [],
          sorted: sortedPrefix,
          comparisons,
          swaps,
          note:
            locale === "id"
              ? `${arr[j]} <= ${key}, slot sisipan ditemukan.`
              : `${arr[j]} <= ${key}, insertion slot found.`,
        });
        break;
      }
    }
  }

  frames.push({
    values: [...arr],
    active: [],
    pivot: null,
    swapped: [],
    sorted: arr.map((_, idx) => idx),
    comparisons,
    swaps,
    note:
      locale === "id"
        ? `Insertion Sort selesai — ${comparisons} perbandingan, ${swaps} pertukaran.`
        : `Insertion Sort complete — ${comparisons} comparisons, ${swaps} swaps.`,
  });

  return frames;
}

function buildBinarySearchFrames(
  sortedArr: number[],
  target: number,
  locale: Locale
): SearchFrame[] {
  const frames: SearchFrame[] = [];
  let left = 0;
  let right = sortedArr.length - 1;
  let comparisons = 0;

  frames.push({
    values: sortedArr,
    target,
    left,
    mid: null,
    right,
    foundIndex: null,
    comparisons,
    note:
      locale === "id"
        ? `Inisialisasi batas L=0, R=${right} mencari ${target}.`
        : `Initialize bounds L=0, R=${right} searching for ${target}.`,
  });

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    comparisons += 1;

    if (sortedArr[mid] === target) {
      frames.push({
        values: sortedArr,
        target,
        left,
        mid,
        right,
        foundIndex: mid,
        comparisons,
        note:
          locale === "id"
            ? `Ketemu! arr[${mid}] === ${target} dalam ${comparisons} perbandingan.`
            : `Hit! arr[${mid}] === ${target} in ${comparisons} comparisons.`,
      });
      break;
    }

    if (sortedArr[mid] < target) {
      frames.push({
        values: sortedArr,
        target,
        left,
        mid,
        right,
        foundIndex: null,
        comparisons,
        note:
          locale === "id"
            ? `arr[${mid}] (${sortedArr[mid]}) < ${target} → abaikan setengah kiri.`
            : `arr[${mid}] (${sortedArr[mid]}) < ${target} → discard left half.`,
      });
      left = mid + 1;
    } else {
      frames.push({
        values: sortedArr,
        target,
        left,
        mid,
        right,
        foundIndex: null,
        comparisons,
        note:
          locale === "id"
            ? `arr[${mid}] (${sortedArr[mid]}) > ${target} → abaikan setengah kanan.`
            : `arr[${mid}] (${sortedArr[mid]}) > ${target} → discard right half.`,
      });
      right = mid - 1;
    }
  }

  return frames;
}

/**
 * Interactive DSA sketch workbench for the Digital Library Ultimate case study.
 */
function AlgorithmSketchWorkbench({ locale }: { locale: Locale }) {
  const [mode, setMode] = useState<AlgoMode>("quicksort");
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const vizCopy = uiCopy[locale].projectDetail.visualizer;

  const quickFrames = useMemo(
    () => buildQuickSortFrames(INITIAL_ARRAY, locale),
    [locale]
  );
  const insertionFrames = useMemo(
    () => buildInsertionSortFrames(INITIAL_ARRAY, locale),
    [locale]
  );
  const binaryFrames = useMemo(
    () => buildBinarySearchFrames(SORTED_SEARCH_ARRAY, SEARCH_TARGET, locale),
    [locale]
  );

  const totalFrames =
    mode === "quicksort"
      ? quickFrames.length
      : mode === "insertion"
        ? insertionFrames.length
        : binaryFrames.length;

  useEffect(() => {
    if (!isPlaying) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const intervalMs = prefersReduced ? 900 : 520;

    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= totalFrames - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, totalFrames]);

  const handleModeChange = (nextMode: AlgoMode) => {
    setIsPlaying(false);
    setStepIdx(0);
    setMode(nextMode);
  };

  const popButton = (el: HTMLButtonElement) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    gsap.fromTo(
      el,
      { scale: 0.94, rotation: -2 },
      {
        scale: 1,
        rotation: 0,
        duration: 0.4,
        ease: DOODLE_WIGGLE,
        clearProps: "transform",
      }
    );
  };

  const handleStep = (el: HTMLButtonElement) => {
    popButton(el);
    setIsPlaying(false);
    setStepIdx((prev) => (prev < totalFrames - 1 ? prev + 1 : 0));
  };

  const handleReset = (el: HTMLButtonElement) => {
    popButton(el);
    setIsPlaying(false);
    setStepIdx(0);
  };

  const currentSortFrame =
    mode === "quicksort"
      ? quickFrames[Math.min(stepIdx, quickFrames.length - 1)]
      : insertionFrames[Math.min(stepIdx, insertionFrames.length - 1)];

  const currentBinaryFrame =
    binaryFrames[Math.min(stepIdx, binaryFrames.length - 1)];

  return (
    <div className="relative bg-paper p-5 sm:p-7">
      {/* Subtle sketchbook dot grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#181A17 0.8px, transparent 0.8px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative z-10 space-y-5">
        {/* Controls Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b-2 border-ink/15">
          <div
            role="tablist"
            aria-label="Algorithm visualizer mode"
            className="flex flex-wrap gap-2"
          >
            {(
              [
                { id: "quicksort", label: vizCopy.quickSort },
                { id: "insertion", label: vizCopy.insertionSort },
                { id: "binary", label: vizCopy.binarySearch },
              ] as const
            ).map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleModeChange(tab.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border-2 border-ink transition-all cursor-pointer ${
                    active
                      ? "bg-ochre text-ink ink-shadow-sm"
                      : "bg-stone text-ink hover:bg-paper"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                popButton(e.currentTarget);
                if (stepIdx >= totalFrames - 1) setStepIdx(0);
                setIsPlaying((prev) => !prev);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-forest text-paper text-xs font-bold border-2 border-ink cursor-pointer hover:opacity-95"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{vizCopy.pause}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{vizCopy.play}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={(e) => handleStep(e.currentTarget)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone text-ink text-xs font-bold border-2 border-ink cursor-pointer hover:bg-ochre/30"
            >
              <StepForward className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{vizCopy.step}</span>
            </button>

            <button
              type="button"
              onClick={(e) => handleReset(e.currentTarget)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-paper text-ink text-xs font-bold border-2 border-ink cursor-pointer hover:bg-stone"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{vizCopy.reset}</span>
            </button>
          </div>
        </div>

        {/* Visualizer Stage */}
        {mode !== "binary" ? (
          <div className="space-y-4">
            {/* Legend & Live Metrics */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-coral border border-ink" />
                  {vizCopy.pivotKey}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-ochre border border-ink" />
                  {vizCopy.activeSwap}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-sm bg-forest border border-ink" />
                  {vizCopy.sorted}
                </span>
              </div>

              <div className="flex items-center gap-3 tabular-nums font-bold text-ink">
                <span>
                  {vizCopy.stepLabel} {stepIdx + 1}/{totalFrames}
                </span>
                <span className="px-2 py-0.5 rounded bg-stone border border-ink/40">
                  {locale === "id" ? "bdg" : "cmp"}:{" "}
                  {currentSortFrame.comparisons}
                </span>
                <span className="px-2 py-0.5 rounded bg-stone border border-ink/40">
                  {locale === "id" ? "tukar" : "swaps"}:{" "}
                  {currentSortFrame.swaps}
                </span>
              </div>
            </div>

            {/* Bars */}
            <div className="h-52 sm:h-60 flex items-end gap-2.5 sm:gap-4 pt-6 px-2 border-b-2 border-ink">
              {currentSortFrame.values.map((value, idx) => {
                const isPivot = currentSortFrame.pivot === idx;
                const isSwapped = currentSortFrame.swapped.includes(idx);
                const isActive = currentSortFrame.active.includes(idx);
                const isSorted = currentSortFrame.sorted.includes(idx);

                const barColor = isPivot
                  ? "bg-coral text-paper"
                  : isSwapped || isActive
                    ? "bg-ochre text-ink"
                    : isSorted
                      ? "bg-forest text-paper"
                      : "bg-stone text-ink";

                return (
                  <div
                    key={idx}
                    className="flex-1 flex flex-col items-center justify-end h-full gap-1.5"
                  >
                    <span className="font-mono text-[10px] font-bold text-coral h-3.5">
                      {isPivot
                        ? "PIVOT"
                        : isSwapped
                          ? locale === "id"
                            ? "TUKAR"
                            : "SWAP"
                          : ""}
                    </span>
                    <div
                      className={`w-full rounded-t-lg border-2 border-ink transition-all duration-300 flex items-start justify-center pt-2 ${barColor}`}
                      style={{ height: `${value}%` }}
                    >
                      <span className="font-mono text-xs sm:text-sm font-extrabold tabular-nums">
                        {value}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <p
              aria-live="polite"
              className="rounded-xl bg-stone ink-border px-4 py-2.5 font-mono text-xs sm:text-sm text-ink"
            >
              {currentSortFrame.note}
            </p>
          </div>
        ) : (
          <div className="space-y-5 py-3">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <span className="px-2.5 py-1 rounded bg-ochre/35 border border-ink font-bold text-ink">
                {vizCopy.targetLabel} = {currentBinaryFrame.target}
              </span>
              <div className="flex items-center gap-3 tabular-nums font-bold text-ink">
                <span>
                  {vizCopy.stepLabel} {stepIdx + 1}/{totalFrames}
                </span>
                <span className="px-2 py-0.5 rounded bg-stone border border-ink/40">
                  {locale === "id" ? "bdg" : "cmp"}:{" "}
                  {currentBinaryFrame.comparisons}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5 pt-2">
              {currentBinaryFrame.values.map((val, idx) => {
                const inRange =
                  idx >= currentBinaryFrame.left &&
                  idx <= currentBinaryFrame.right;
                const isMid = currentBinaryFrame.mid === idx;
                const isFound = currentBinaryFrame.foundIndex === idx;
                const pointers: string[] = [];
                if (idx === currentBinaryFrame.left) pointers.push("L");
                if (idx === currentBinaryFrame.mid) pointers.push("mid");
                if (idx === currentBinaryFrame.right) pointers.push("R");

                return (
                  <div key={val} className="flex flex-col items-center gap-1.5">
                    <span className="font-mono text-[10px] text-graphite tabular-nums">
                      [{idx}]
                    </span>
                    <div
                      className={`w-full py-4 rounded-xl border-2 border-ink text-center font-mono text-base font-extrabold tabular-nums transition-all ${
                        isFound
                          ? "bg-forest text-paper ink-shadow-sm -translate-y-1"
                          : isMid
                            ? "bg-ochre text-ink ink-shadow-sm -translate-y-0.5"
                            : inRange
                              ? "bg-paper text-ink"
                              : "bg-stone/50 text-graphite opacity-45"
                      }`}
                    >
                      {val}
                    </div>
                    <span
                      className={`font-mono text-[11px] font-bold h-4 ${
                        isFound
                          ? "text-forest"
                          : isMid
                            ? "text-coral"
                            : "text-ink"
                      }`}
                    >
                      {pointers.join(" / ")}
                    </span>
                  </div>
                );
              })}
            </div>

            <p
              aria-live="polite"
              className="rounded-xl bg-stone ink-border px-4 py-2.5 font-mono text-xs sm:text-sm text-ink"
            >
              {currentBinaryFrame.note}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectDetailClient({
  project,
  prevProject,
  nextProject,
}: ProjectDetailClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { showNotes, toggleNotes } = useSketchNotes();
  const { locale, setLocale, isSwitching } = useLanguage();

  const commonCopy = uiCopy[locale].common;
  const projectsCopy = uiCopy[locale].projects;
  const copy = uiCopy[locale].projectDetail;

  const title = t(project.title, locale);
  const subtitle = t(project.subtitle, locale);
  const period = t(project.period, locale);
  const role = t(project.role, locale);
  const summary = t(project.summary, locale);
  const problem = t(project.problem, locale);
  const solution = t(project.solution, locale);
  const highlights = t(project.engineeringHighlights, locale);
  const sketchNote = t(project.sketchNote, locale);
  const visibilityNote = project.visibilityNote
    ? t(project.visibilityNote, locale)
    : null;

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const formattedIndex = String(currentIndex >= 0 ? currentIndex + 1 : 1).padStart(
    2,
    "0"
  );
  const formattedTotal = String(projects.length).padStart(2, "0");

  const isContainPreview = project.slug === "sela";

  useGSAP(
    () => {
      const titleEl = titleRef.current;
      if (!titleEl) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(titleEl, {
          type: "words",
          mask: "words",
          autoSplit: true,
          onSplit: (self) => {
            gsap.from(self.words, {
              yPercent: 110,
              duration: 0.7,
              stagger: 0.05,
              ease: SKETCH_EASE,
              clearProps: "transform",
            });
          },
        });

        return () => {
          split.revert();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(titleEl, { opacity: 1, y: 0 });
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [project.slug, locale], revertOnUpdate: true }
  );

  useGSAP(
    () => {
      refreshScrollTriggerOnFonts();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const underlinePaths = gsap.utils.toArray<SVGGeometryElement>(
          ".case-study-underline .draw-svg"
        );
        if (underlinePaths.length > 0) {
          gsap.fromTo(
            underlinePaths,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 0.85,
              stagger: 0.12,
              ease: SKETCH_EASE,
            }
          );
        }

        const dividerLines = gsap.utils.toArray<SVGGeometryElement>(
          ".case-divider .draw-svg"
        );
        if (dividerLines.length > 0) {
          gsap.fromTo(
            dividerLines,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 0.7,
              stagger: 0.1,
              ease: SKETCH_EASE,
              scrollTrigger: {
                trigger: ".case-divider",
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        const pipelineArrows = gsap.utils.toArray<SVGGeometryElement>(
          ".detail-pipeline-arrow"
        );
        if (pipelineArrows.length > 0) {
          gsap.fromTo(
            pipelineArrows,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 0.5,
              stagger: 0.1,
              ease: SKETCH_EASE,
              scrollTrigger: {
                trigger: ".detail-pipeline-section",
                start: "top 82%",
                once: true,
              },
            }
          );
        }
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".draw-svg, .detail-pipeline-arrow", { drawSVG: "100%" });
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [project.slug] }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-paper text-ink selection:bg-ochre/45"
    >
      {/* Top Sketchbook Navigation Strip */}
      <header className="sticky top-0 z-30 bg-paper/95 backdrop-blur-sm border-b-2 border-ink/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone ink-border text-xs sm:text-sm font-bold text-ink hover:bg-ochre transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{copy.backToProjects}</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <span className="hidden md:inline-block font-mono text-xs font-bold tracking-wider text-graphite tabular-nums">
              {copy.caseStudyPrefix} {formattedIndex} / {formattedTotal}
            </span>

            {/* EN / ID Language Toggle */}
            <div
              role="group"
              aria-label={commonCopy.languageToggleAria}
              className="inline-flex items-center rounded-full border-2 border-ink bg-stone p-0.5"
            >
              <button
                type="button"
                aria-label={commonCopy.switchToEn}
                aria-pressed={locale === "en"}
                onClick={() => setLocale("en")}
                className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold tracking-wide transition-colors cursor-pointer ${
                  locale === "en"
                    ? "bg-ochre text-ink border border-ink"
                    : "text-graphite hover:text-ink"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                aria-label={commonCopy.switchToId}
                aria-pressed={locale === "id"}
                onClick={() => setLocale("id")}
                className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold tracking-wide transition-colors cursor-pointer ${
                  locale === "id"
                    ? "bg-ochre text-ink border border-ink"
                    : "text-graphite hover:text-ink"
                }`}
              >
                ID
              </button>
            </div>

            <button
              type="button"
              onClick={toggleNotes}
              aria-label={commonCopy.notesToggleAria}
              aria-pressed={showNotes}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border-2 border-ink transition-colors cursor-pointer ${
                showNotes
                  ? "bg-ochre text-ink"
                  : "bg-stone text-graphite hover:text-ink"
              }`}
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">
                {showNotes ? commonCopy.notesOn : commonCopy.notesOff}
              </span>
              <span className="sm:hidden">{commonCopy.notesShort}</span>
            </button>
          </div>
        </div>
      </header>

      <main
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12 lang-swap-shell"
        data-switching={isSwitching ? "true" : "false"}
      >
        {/* Case Study Header */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-ochre text-ink ink-border text-xs font-extrabold uppercase tracking-wider">
              {projectsCopy.categories[project.category]}
            </span>
            <span className="px-3 py-1 rounded-full bg-obsidian text-paper text-xs font-mono tabular-nums">
              {period}
            </span>
            <span className="px-3 py-1 rounded-full bg-stone border border-ink/60 text-xs font-semibold text-ink">
              {role}
            </span>
            {project.organization && (
              <span className="px-3 py-1 rounded-full bg-forest text-paper text-xs font-semibold">
                {project.organization}
              </span>
            )}
          </div>

          {project.isConfidential && visibilityNote && (
            <div className="rounded-xl bg-forest/10 border-2 border-forest/40 px-4 py-3 flex items-start gap-2.5 text-forest text-xs sm:text-sm font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{visibilityNote}</span>
            </div>
          )}

          <div>
            <h1
              key={`${project.slug}-${locale}`}
              ref={titleRef}
              className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight leading-[0.95] text-ink"
            >
              {title}
            </h1>
            <DoodleUnderline
              variant="swoosh"
              strokeWidth={2.5}
              className="case-study-underline text-ochre max-w-md mt-2"
            />
            <p className="text-base sm:text-lg font-bold text-forest mt-4">
              {subtitle}
            </p>
            <p className="text-sm sm:text-base text-graphite leading-relaxed max-w-3xl mt-3">
              {summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <MarginNote
              rotate={-1.5}
              tone="coral"
              className="text-lg sm:text-xl"
            >
              “{sketchNote}”
            </MarginNote>

            {project.links.length > 0 && (
              <div className="flex flex-wrap items-center gap-2.5">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-obsidian text-paper text-xs sm:text-sm font-bold ink-border ink-shadow-sm hover:-translate-y-0.5 hover:bg-forest transition-all"
                  >
                    <RepoIcon type={link.type} />
                    <span>{t(link.label, locale)}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Hero Preview Stage */}
        <section aria-label="Project visual preview" className="relative">
          <DoodleTape
            variant="kraft"
            rotation={-6}
            className="absolute -top-3.5 left-5 sm:left-8 z-20"
          />
          <DoodleTape
            variant="ochre"
            rotation={5}
            className="hidden sm:block absolute -top-3.5 right-8 z-20"
          />

          <div className="rounded-2xl bg-stone ink-border ink-shadow overflow-hidden">
            <div className="bg-obsidian text-paper px-4 py-2.5 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-coral" />
                <span className="w-2.5 h-2.5 rounded-full bg-ochre" />
                <span className="w-2.5 h-2.5 rounded-full bg-paper/40" />
                <span className="ml-2 text-paper/85">
                  {project.previewVariant === "algorithm-visualizer"
                    ? "interactive-dsa-workbench"
                    : project.slug}
                </span>
              </div>
              <span className="text-ochre font-bold uppercase">
                {project.previewVariant === "algorithm-visualizer"
                  ? copy.liveSketchDemo
                  : projectsCopy.categories[project.category]}
              </span>
            </div>

            {project.previewVariant === "algorithm-visualizer" ? (
              <AlgorithmSketchWorkbench locale={locale} />
            ) : (
              <div className="relative aspect-[16/10] w-full bg-paper">
                <Image
                  src={project.image}
                  alt={`${title} — ${subtitle}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className={
                    isContainPreview
                      ? "object-contain p-4 sm:p-8 bg-paper"
                      : "object-cover object-top"
                  }
                />
              </div>
            )}
          </div>
        </section>

        {/* Metrics Row (when present) */}
        {project.metrics && project.metrics.length > 0 && (
          <section
            aria-label="Key project metrics"
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
          >
            {project.metrics.map((metric) => (
              <div
                key={metric.label.en}
                className="rounded-2xl bg-stone ink-border ink-shadow-sm p-4 sm:p-5"
              >
                <p className="font-display text-2xl sm:text-3xl text-ink tabular-nums leading-none">
                  {t(metric.value, locale)}
                </p>
                <p className="text-xs font-semibold text-graphite mt-2">
                  {t(metric.label, locale)}
                </p>
              </div>
            ))}
          </section>
        )}

        <DoodleDivider
          withCenterSparkle
          className="case-divider text-ink/35"
          strokeWidth={1.75}
        />

        {/* Problem & Solution Two-Column Editorial Spread */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-stone ink-border ink-shadow-sm p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-md bg-coral text-paper text-xs font-bold uppercase tracking-widest">
                {copy.problemBadge}
              </span>
              <DoodleSparkle size={18} className="text-coral" />
            </div>
            <h2 className="font-display text-2xl uppercase tracking-tight text-ink">
              {copy.problemHeading}
            </h2>
            <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
              {problem}
            </p>
          </div>

          <div className="rounded-2xl bg-forest text-paper ink-border ink-shadow-sm p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-md bg-ochre text-ink text-xs font-bold uppercase tracking-widest">
                {copy.solutionBadge}
              </span>
              <DoodleSparkle size={18} className="text-ochre" />
            </div>
            <h2 className="font-display text-2xl uppercase tracking-tight text-paper">
              {copy.solutionHeading}
            </h2>
            <p className="text-sm sm:text-base text-paper/95 leading-relaxed">
              {solution}
            </p>
          </div>
        </section>

        {/* Architecture Pipeline Steps (when present) */}
        {project.pipelineSteps && project.pipelineSteps.length > 0 && (
          <section className="detail-pipeline-section rounded-2xl bg-stone ink-border ink-shadow p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-forest">
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  {copy.pipelineEyebrow}
                </span>
                <h2 className="font-display text-3xl uppercase tracking-tight text-ink mt-1">
                  {copy.pipelineHeading}
                </h2>
              </div>
              <MarginNote rotate={-1.5} tone="coral" className="text-base">
                {copy.pipelineNote}
              </MarginNote>
            </div>

            <div className="space-y-4">
              {project.pipelineSteps.map((step, idx) => (
                <div key={step.id} className="space-y-3">
                  <div className="rounded-xl bg-paper ink-border p-4 sm:p-5 flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-md font-mono text-xs font-extrabold tabular-nums ${STEP_ACCENT_BADGE[step.accent]}`}
                        >
                          {copy.stepPrefix} {step.stepNumber}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-stone border border-ink/50 text-[11px] font-bold text-ink">
                          {t(step.badge, locale)}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-ink">
                          {t(step.title, locale)}
                        </h3>
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-forest">
                        {t(step.subtitle, locale)}
                      </p>
                      <p className="text-sm text-ink/85 leading-relaxed">
                        {t(step.description, locale)}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 md:max-w-[240px] md:justify-end shrink-0">
                      {step.tech.map((techItem) => (
                        <span
                          key={techItem}
                          className="px-2.5 py-1 rounded-md bg-stone border border-ink/60 text-[11px] font-mono font-semibold text-ink"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>
                  </div>

                  {idx < project.pipelineSteps!.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex justify-center py-0.5 text-ink"
                    >
                      <svg
                        width={24}
                        height={28}
                        viewBox="0 0 24 28"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          className="detail-pipeline-arrow draw-svg"
                          d="M12 2C11 9 13 17 12 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                        />
                        <path
                          className="detail-pipeline-arrow draw-svg"
                          d="M6.5 18.5L12 25L17.5 18.5"
                          stroke="#D95D39"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Engineering Highlights & Tech Stack */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-2xl bg-paper ink-border ink-shadow-sm p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-ink">
                {copy.highlightsHeading}
              </h2>
              <DoodleSparkle size={20} className="text-ochre" variant="filled" />
            </div>

            <ol className="space-y-4">
              {highlights.map((highlight, idx) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3.5 pb-4 border-b border-ink/15 last:border-b-0 last:pb-0"
                >
                  <span className="w-7 h-7 rounded-lg bg-ochre text-ink border-2 border-ink font-mono text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
                    {highlight}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-stone ink-border ink-shadow-sm p-6 space-y-4">
              <h2 className="font-display text-2xl uppercase tracking-tight text-ink">
                {copy.techStackHeading}
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-paper border-2 border-ink text-xs font-bold text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.links.length > 0 && (
              <div className="rounded-2xl bg-obsidian text-paper ink-border ink-shadow-sm p-6 space-y-3">
                <h2 className="font-display text-xl uppercase tracking-tight text-ochre">
                  {copy.sourceLinksHeading}
                </h2>
                <div className="flex flex-col gap-2.5">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-paper text-ink text-xs sm:text-sm font-bold border-2 border-ink hover:bg-ochre transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <RepoIcon type={link.type} />
                        <span>{t(link.label, locale)}</span>
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </section>

        <DoodleDivider className="text-ink/30" strokeWidth={1.5} />

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Adjacent case studies"
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-2"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group rounded-2xl bg-stone ink-border ink-shadow-sm p-5 hover:bg-ochre/25 hover:-translate-y-0.5 transition-all flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-graphite">
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  {copy.previousCaseStudy}
                </span>
                <p className="font-display text-xl sm:text-2xl uppercase tracking-tight text-ink">
                  {t(prevProject.title, locale)}
                </p>
                <p className="text-xs text-graphite">
                  {projectsCopy.categories[prevProject.category]}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group rounded-2xl bg-stone ink-border ink-shadow-sm p-5 hover:bg-ochre/25 hover:-translate-y-0.5 transition-all flex items-center justify-end text-right gap-4"
            >
              <div className="space-y-1">
                <span className="inline-flex items-center justify-end gap-1.5 text-xs font-mono font-bold uppercase text-graphite">
                  {copy.nextCaseStudy}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <p className="font-display text-xl sm:text-2xl uppercase tracking-tight text-ink">
                  {t(nextProject.title, locale)}
                </p>
                <p className="text-xs text-graphite">
                  {projectsCopy.categories[nextProject.category]}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </main>
    </div>
  );
}
