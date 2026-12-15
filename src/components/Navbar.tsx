"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, PenLine, X } from "lucide-react";
import { navItems, profile } from "@/data/profile";
import { t, uiCopy } from "@/data/i18n";
import {
  DoodleSparkle,
  useLanguage,
  useSketchNotes,
} from "@/components/doodle";

const primaryNavLinks = navItems.filter((item) => item.sectionId !== "contact");

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { showNotes, toggleNotes } = useSketchNotes();
  const { locale, setLocale, isSwitching } = useLanguage();
  const copy = uiCopy[locale];

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const triggerY = window.innerHeight * 0.35;
      let current = "";

      for (const item of navItems) {
        const el = document.getElementById(item.sectionId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom >= triggerY) {
          current = item.sectionId;
          break;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeDrawer = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 bg-paper/95 backdrop-blur-sm border-b-2 border-ink text-ink transition-shadow duration-200 ${
          scrolled ? "shadow-[0_3px_0_#111315]" : ""
        }`}
      >
        <nav
          aria-label={copy.navbar.ariaLabel}
          className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4"
        >
          {/* Brand Mark — Msthfaa preserving exact casing */}
          <Link
            href="/#top"
            onClick={closeDrawer}
            className="inline-flex items-center gap-1.5 sm:gap-2 text-ink hover:text-cobalt transition-colors rounded-md px-1 py-0.5 shrink-0"
          >
            <DoodleSparkle
              size={18}
              variant="filled"
              className="text-cobalt"
            />
            <span className="font-sans font-extrabold text-lg sm:text-xl tracking-tight leading-none">
              {profile.brandName}
            </span>
          </Link>

          {/* Desktop Links + Controls */}
          <div className="hidden md:flex items-center gap-4 lg:gap-5">
            <ul
              data-switching={isSwitching ? "true" : "false"}
              className="lang-swap-shell flex items-center gap-0.5 lg:gap-1"
            >
              {primaryNavLinks.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <li key={item.sectionId}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      className={`relative px-2.5 lg:px-3 py-1.5 rounded-full text-sm transition-colors whitespace-nowrap ${
                        isActive
                          ? "text-cobalt font-bold"
                          : "text-graphite font-medium hover:text-cobalt"
                      }`}
                    >
                      {t(item.label, locale)}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute left-2.5 right-2.5 -bottom-0.5 h-0.5 rounded-full bg-cobalt"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2 pl-2 border-l-2 border-ink/15">
              {/* Tactile EN / ID Segmented Language Pill */}
              <div
                role="group"
                aria-label={copy.common.languageToggleAria}
                className="inline-flex items-center rounded-full border-2 border-ink bg-white p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  aria-pressed={locale === "en"}
                  aria-label={copy.common.switchToEn}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide transition-colors cursor-pointer ${
                    locale === "en"
                      ? "bg-cobalt text-white"
                      : "text-graphite hover:text-ink"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("id")}
                  aria-pressed={locale === "id"}
                  aria-label={copy.common.switchToId}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide transition-colors cursor-pointer ${
                    locale === "id"
                      ? "bg-cobalt text-white"
                      : "text-graphite hover:text-ink"
                  }`}
                >
                  ID
                </button>
              </div>

              {/* Margin Notes Toggle */}
              <button
                type="button"
                onClick={toggleNotes}
                aria-pressed={showNotes}
                aria-label={copy.common.notesToggleAria}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border-2 transition-colors cursor-pointer whitespace-nowrap ${
                  showNotes
                    ? "bg-cobalt-soft border-cobalt text-cobalt"
                    : "bg-white border-ink/25 text-graphite hover:border-ink hover:text-ink"
                }`}
              >
                <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
                <span
                  data-switching={isSwitching ? "true" : "false"}
                  className="lang-swap-shell"
                >
                  {copy.common.notesShort}
                </span>
              </button>

              {/* Primary CTA */}
              <Link
                href="/#contact"
                data-switching={isSwitching ? "true" : "false"}
                className="lang-swap-shell inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-amber text-ink text-sm font-bold ink-border ink-shadow-sm hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#111315] active:translate-y-0 transition-all whitespace-nowrap"
              >
                {copy.navbar.cta}
              </Link>
            </div>
          </div>

          {/* Mobile Controls (<768px): Instant EN/ID pill + Notes toggle + Menu */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <div
              role="group"
              aria-label={copy.common.languageToggleAria}
              className="inline-flex items-center rounded-full border-2 border-ink bg-white p-0.5"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                aria-label={copy.common.switchToEn}
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide transition-colors cursor-pointer ${
                  locale === "en"
                    ? "bg-cobalt text-white"
                    : "text-graphite hover:text-ink"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("id")}
                aria-pressed={locale === "id"}
                aria-label={copy.common.switchToId}
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide transition-colors cursor-pointer ${
                  locale === "id"
                    ? "bg-cobalt text-white"
                    : "text-graphite hover:text-ink"
                }`}
              >
                ID
              </button>
            </div>

            <button
              type="button"
              onClick={toggleNotes}
              aria-pressed={showNotes}
              aria-label={copy.common.notesToggleAria}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold border-2 transition-colors cursor-pointer whitespace-nowrap ${
                showNotes
                  ? "bg-cobalt-soft border-cobalt text-cobalt"
                  : "bg-white border-ink/25 text-graphite"
              }`}
            >
              <PenLine className="w-3 h-3" aria-hidden="true" />
              <span>{copy.common.notesShort}</span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                menuOpen ? copy.navbar.closeMenuAria : copy.navbar.openMenuAria
              }
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl ink-border bg-white text-ink hover:bg-stone transition-colors cursor-pointer"
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Crisp Sketchbook Drawer rendered outside <header> so backdrop-filter never traps position:fixed */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={copy.navbar.mobileAriaLabel}
          className="md:hidden fixed inset-0 z-[80] h-[100dvh] w-full overflow-y-auto overscroll-contain bg-paper sketch-dot-grid text-ink flex flex-col"
        >
          {/* Sticky Drawer Top Bar */}
          <div className="sticky top-0 z-10 bg-paper/95 border-b-2 border-ink px-4 h-16 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <DoodleSparkle
                size={18}
                variant="filled"
                className="text-cobalt"
              />
              <span className="font-sans font-extrabold text-lg tracking-tight text-ink">
                {profile.brandName}
              </span>
              <span className="text-graphite/45" aria-hidden="true">
                /
              </span>
              <span
                data-switching={isSwitching ? "true" : "false"}
                className="lang-swap-shell font-hand text-xl font-bold text-cobalt leading-none"
              >
                {copy.navbar.studioIndex}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
              }}
              aria-label={copy.navbar.closeMenuAria}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full ink-border bg-white text-xs font-bold text-ink hover:bg-stone cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>{copy.navbar.close}</span>
            </button>
          </div>

          {/* Drawer Links & Controls */}
          <div className="flex-1 flex flex-col justify-between px-5 py-6 gap-6">
            <ul
              data-switching={isSwitching ? "true" : "false"}
              className="lang-swap-shell space-y-2.5"
            >
              {primaryNavLinks.map((item, idx) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <li key={item.sectionId}>
                    <Link
                      href={item.href}
                      onClick={closeDrawer}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl ink-border transition-colors ${
                        isActive
                          ? "bg-cobalt text-white ink-shadow-sm"
                          : "bg-white text-ink hover:bg-stone"
                      }`}
                    >
                      <span className="font-display text-2xl tracking-wide uppercase">
                        {t(item.label, locale)}
                      </span>
                      <span
                        className={`font-hand text-lg font-bold ${
                          isActive ? "text-amber" : "text-graphite"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="pt-5 border-t-2 border-ink/15 space-y-4">
              {/* Mobile Drawer EN / ID Segmented Language Toggle */}
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-semibold text-ink">
                  {locale === "en" ? "Language" : "Bahasa"}
                </span>
                <div
                  role="group"
                  aria-label={copy.common.languageToggleAria}
                  className="inline-flex items-center rounded-full border-2 border-ink bg-white p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setLocale("en")}
                    aria-pressed={locale === "en"}
                    aria-label={copy.common.switchToEn}
                    className={`px-3.5 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      locale === "en"
                        ? "bg-cobalt text-white"
                        : "text-graphite hover:text-ink"
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale("id")}
                    aria-pressed={locale === "id"}
                    aria-label={copy.common.switchToId}
                    className={`px-3.5 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      locale === "id"
                        ? "bg-cobalt text-white"
                        : "text-graphite hover:text-ink"
                    }`}
                  >
                    ID
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-graphite">
                  {copy.common.notesToggleAria}
                </span>
                <button
                  type="button"
                  onClick={toggleNotes}
                  aria-pressed={showNotes}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border-2 transition-colors cursor-pointer shrink-0 ${
                    showNotes
                      ? "bg-cobalt-soft text-cobalt border-cobalt"
                      : "bg-white text-graphite border-ink/25"
                  }`}
                >
                  <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {showNotes ? copy.common.notesOn : copy.common.notesOff}
                  </span>
                </button>
              </div>

              <Link
                href="/#contact"
                onClick={closeDrawer}
                className="w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-amber text-ink font-bold text-base ink-border ink-shadow-sm"
              >
                {copy.navbar.cta}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
