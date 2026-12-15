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
      setScrolled(window.scrollY > 24);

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
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-forest/95 backdrop-blur-md border-b border-paper/15 shadow-[0_4px_20px_rgba(20,23,20,0.18)]"
          : "bg-forest/85 backdrop-blur-sm border-b border-paper/10"
      }`}
    >
      <nav
        aria-label={copy.navbar.ariaLabel}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4"
      >
        {/* Brand Mark — Msthfaa preserving exact casing */}
        <Link
          href="/#top"
          onClick={closeDrawer}
          className="inline-flex items-center gap-2 text-paper hover:text-ochre transition-colors rounded-md px-1 py-0.5 shrink-0"
        >
          <DoodleSparkle
            size={18}
            variant="filled"
            className="text-ochre"
          />
          <span className="font-sans font-extrabold text-lg sm:text-xl tracking-tight leading-none">
            {profile.brandName}
          </span>
        </Link>

        {/* Desktop Links + Controls */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          <ul
            data-switching={isSwitching ? "true" : "false"}
            className="lang-swap-shell flex items-center gap-0.5 lg:gap-1.5"
          >
            {primaryNavLinks.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <li key={item.sectionId}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative px-2.5 lg:px-3 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-ochre"
                        : "text-paper/85 hover:text-paper"
                    }`}
                  >
                    {t(item.label, locale)}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-2.5 right-2.5 -bottom-0.5 h-0.5 rounded-full bg-ochre"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 pl-2 border-l border-paper/15">
            {/* Tactile EN / ID Segmented Language Pill */}
            <div
              role="group"
              aria-label={copy.common.languageToggleAria}
              className="inline-flex items-center rounded-full border border-paper/30 bg-obsidian/45 p-0.5"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                aria-label={copy.common.switchToEn}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide transition-colors cursor-pointer ${
                  locale === "en"
                    ? "bg-ochre text-ink"
                    : "text-paper/75 hover:text-paper"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("id")}
                aria-pressed={locale === "id"}
                aria-label={copy.common.switchToId}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide transition-colors cursor-pointer ${
                  locale === "id"
                    ? "bg-ochre text-ink"
                    : "text-paper/75 hover:text-paper"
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
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                showNotes
                  ? "bg-paper/15 border-ochre/70 text-ochre"
                  : "bg-transparent border-paper/25 text-paper/75 hover:border-paper/50 hover:text-paper"
              }`}
            >
              <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
              <span
                data-switching={isSwitching ? "true" : "false"}
                className="lang-swap-shell"
              >
                {copy.common.notesShort}
              </span>
              <span
                aria-hidden="true"
                className={`w-1.5 h-1.5 rounded-full ${
                  showNotes ? "bg-ochre" : "bg-paper/35"
                }`}
              />
            </button>

            {/* Primary CTA */}
            <Link
              href="/#contact"
              data-switching={isSwitching ? "true" : "false"}
              className="lang-swap-shell inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-ochre text-ink text-sm font-bold ink-border ink-shadow-sm hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#181A17] active:translate-y-0 transition-all whitespace-nowrap"
            >
              {copy.navbar.cta}
            </Link>
          </div>
        </div>

        {/* Mobile Controls (<768px) */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleNotes}
            aria-pressed={showNotes}
            aria-label={copy.common.notesToggleAria}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              showNotes
                ? "bg-paper/15 border-ochre/70 text-ochre"
                : "bg-transparent border-paper/25 text-paper/80"
            }`}
          >
            <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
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
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-paper/25 bg-paper/10 text-paper hover:bg-paper/15 transition-colors cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Studio Forest Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={copy.navbar.mobileAriaLabel}
          className="md:hidden fixed inset-0 top-16 z-40 bg-forest text-paper border-t border-paper/15 flex flex-col justify-between px-6 py-8 overflow-y-auto"
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-paper/15 pb-4">
              <span
                data-switching={isSwitching ? "true" : "false"}
                className="lang-swap-shell font-hand text-xl text-ochre"
              >
                {copy.navbar.studioIndex}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  menuButtonRef.current?.focus();
                }}
                aria-label={copy.navbar.closeMenuAria}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-paper/25 text-xs font-semibold text-paper hover:bg-paper/10 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>{copy.navbar.close}</span>
              </button>
            </div>

            <ul
              data-switching={isSwitching ? "true" : "false"}
              className="lang-swap-shell space-y-2"
            >
              {primaryNavLinks.map((item, idx) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <li key={item.sectionId}>
                    <Link
                      href={item.href}
                      onClick={closeDrawer}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl border transition-colors ${
                        isActive
                          ? "bg-paper/12 border-ochre/60 text-ochre"
                          : "border-paper/10 text-paper hover:bg-paper/10"
                      }`}
                    >
                      <span className="font-display text-2xl tracking-wide uppercase">
                        {t(item.label, locale)}
                      </span>
                      <span className="font-hand text-lg text-paper/65">
                        0{idx + 1}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="pt-6 border-t border-paper/15 space-y-4">
            {/* Mobile EN / ID Segmented Language Toggle */}
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-paper/80">
                {locale === "en" ? "Language" : "Bahasa"}
              </span>
              <div
                role="group"
                aria-label={copy.common.languageToggleAria}
                className="inline-flex items-center rounded-full border border-paper/30 bg-obsidian/50 p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  aria-pressed={locale === "en"}
                  aria-label={copy.common.switchToEn}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    locale === "en"
                      ? "bg-ochre text-ink"
                      : "text-paper/80 hover:text-paper"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("id")}
                  aria-pressed={locale === "id"}
                  aria-label={copy.common.switchToId}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    locale === "id"
                      ? "bg-ochre text-ink"
                      : "text-paper/80 hover:text-paper"
                  }`}
                >
                  ID
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-paper/80">
                {copy.common.notesToggleAria}
              </span>
              <button
                type="button"
                onClick={toggleNotes}
                aria-pressed={showNotes}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer shrink-0 ${
                  showNotes
                    ? "bg-ochre text-ink border-ink"
                    : "bg-paper/10 text-paper border-paper/25"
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
              className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-ochre text-ink font-bold text-base ink-border ink-shadow-sm"
            >
              {copy.navbar.cta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
