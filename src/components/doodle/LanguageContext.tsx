"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { ScrollTrigger } from "@/lib/gsap";

export type Locale = "en" | "id";

const STORAGE_KEY = "msthfaa-locale";
const FADE_OUT_MS = 160;
const SETTLE_MS = 220;

export interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  isSwitching: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  toggleLocale: () => {},
  isSwitching: false,
});

export interface LanguageProviderProps {
  children: ReactNode;
  defaultLocale?: Locale;
}

interface ViewTransitionLike {
  finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
};

function isValidLocale(value: string | null): value is Locale {
  return value === "en" || value === "id";
}

function scheduleScrollTriggerRefresh(): void {
  if (typeof window === "undefined") return;
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  });
}

/**
 * Provides persistent bilingual EN/ID state with smooth View Transition
 * or CSS fade/slide switching and automatic GSAP ScrollTrigger refresh.
 */
export function LanguageProvider({
  children,
  defaultLocale = "en",
}: LanguageProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);
  const [isSwitching, setIsSwitching] = useState<boolean>(false);

  const fadeTimerRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  }, []);

  // Hydrate saved locale after mount to avoid SSR/client hydration mismatches
  useEffect(() => {
    let timerId: number | null = null;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isValidLocale(saved)) {
        document.documentElement.lang = saved;
        if (saved !== defaultLocale) {
          timerId = window.setTimeout(() => {
            setLocaleState(saved);
            scheduleScrollTriggerRefresh();
          }, 0);
        }
      } else {
        document.documentElement.lang = defaultLocale;
      }
    } catch {
      document.documentElement.lang = defaultLocale;
    }

    return () => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
      clearTimers();
    };
  }, [clearTimers, defaultLocale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;

      clearTimers();

      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors in restricted browsing modes
      }

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReducedMotion) {
        setIsSwitching(false);
        setLocaleState(next);
        document.documentElement.lang = next;
        scheduleScrollTriggerRefresh();
        return;
      }

      const doc = document as DocumentWithViewTransition;
      if (typeof doc.startViewTransition === "function") {
        try {
          const transition = doc.startViewTransition(() => {
            flushSync(() => {
              setLocaleState(next);
            });
            document.documentElement.lang = next;
          });
          void transition.finished.finally(() => {
            scheduleScrollTriggerRefresh();
          });
          return;
        } catch {
          // Fall through to timed fade/slide swap if View Transition fails
        }
      }

      setIsSwitching(true);

      fadeTimerRef.current = window.setTimeout(() => {
        setLocaleState(next);
        document.documentElement.lang = next;
        scheduleScrollTriggerRefresh();

        settleTimerRef.current = window.setTimeout(() => {
          setIsSwitching(false);
          settleTimerRef.current = null;
        }, SETTLE_MS);

        fadeTimerRef.current = null;
      }, FADE_OUT_MS);
    },
    [clearTimers, locale]
  );

  const toggleLocale = useCallback(() => {
    setLocale(locale === "en" ? "id" : "en");
  }, [locale, setLocale]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      isSwitching,
    }),
    [locale, setLocale, toggleLocale, isSwitching]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

/**
 * Reads the active EN/ID locale and smooth switching helpers.
 */
export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
