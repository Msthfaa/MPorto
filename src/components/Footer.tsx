"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  ArrowUp,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { profile, t, uiCopy } from "@/data";
import {
  DoodleSparkle,
  DoodleUnderline,
  MarginNote,
  useLanguage,
} from "@/components/doodle";
import {
  DOODLE_WIGGLE,
  SKETCH_EASE,
  ScrollTrigger,
  SplitText,
  gsap,
  refreshScrollTriggerOnFonts,
  useGSAP,
} from "@/lib/gsap";

interface ContactErrors {
  name?: boolean;
  email?: boolean;
  message?: boolean;
}

function GithubMark() {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5 0-1.4-.5-2.5-1.5-3.5.1-.3.6-1.7-.1-3.5 0 0-1.2-.4-3.9 1.4a12.3 12.3 0 0 0-7 0C3.9 1.1 2.7 1.5 2.7 1.5c-.7 1.8-.2 3.2-.1 3.5-1 1-1.5 2.1-1.5 3.5 0 5 3 6.2 6 6.5-.4.4-.8 1.1-.9 2.2v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinMark() {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const copyBtnRef = useRef<HTMLButtonElement>(null);

  const { locale, isSwitching } = useLanguage();
  const copy = uiCopy[locale].footer;

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [composedMailto, setComposedMailto] = useState<string | null>(null);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const githubLink = profile.socials.find((s) => s.id === "github");
  const linkedinLink = profile.socials.find((s) => s.id === "linkedin");

  useGSAP(
    () => {
      refreshScrollTriggerOnFonts();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let split: SplitText | undefined;

        if (headingRef.current) {
          split = SplitText.create(headingRef.current, {
            type: "words,chars",
            mask: "words",
            onSplit: (self) => {
              gsap.from(self.chars, {
                yPercent: 112,
                duration: 0.65,
                stagger: 0.02,
                ease: SKETCH_EASE,
                scrollTrigger: {
                  trigger: footerRef.current,
                  start: "top 82%",
                  once: true,
                },
              });
            },
          });
        }

        const underlinePaths = gsap.utils.toArray<SVGElement>(
          ".footer-underline .draw-svg"
        );

        if (underlinePaths.length > 0) {
          gsap.fromTo(
            underlinePaths,
            { drawSVG: "0%" },
            {
              drawSVG: "100%",
              duration: 0.85,
              stagger: 0.14,
              delay: 0.15,
              ease: SKETCH_EASE,
              scrollTrigger: {
                trigger: footerRef.current,
                start: "top 80%",
                once: true,
              },
            }
          );
        }

        return () => {
          split?.revert();
          ScrollTrigger.refresh();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".footer-underline .draw-svg", { drawSVG: "100%" });
        if (headingRef.current) {
          gsap.set(headingRef.current, { clearProps: "all" });
        }
      });

      return () => mm.revert();
    },
    { scope: footerRef, dependencies: [locale], revertOnUpdate: true }
  );

  const handleCopyEmail = async () => {
    if (
      copyBtnRef.current &&
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.fromTo(
        copyBtnRef.current,
        { rotation: 0 },
        {
          rotation: 3,
          duration: 0.45,
          ease: DOODLE_WIGGLE,
          overwrite: "auto",
        }
      );
    }

    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const buildMailtoHref = (senderName: string, senderEmail: string, bodyText: string) => {
    const subject =
      locale === "id"
        ? `Pesan Portofolio dari ${senderName.trim()}`
        : `Portfolio Inquiry from ${senderName.trim()}`;
    const greeting =
      locale === "id" ? `Halo ${profile.nickname},` : `Hi ${profile.nickname},`;
    const fromLabel = locale === "id" ? "Dari" : "From";

    const body = [
      greeting,
      "",
      bodyText.trim(),
      "",
      "---",
      `${fromLabel}: ${senderName.trim()} (${senderEmail.trim()})`,
    ].join("\n");

    return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: ContactErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = true;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = true;
    }
    if (message.trim().length < 10) {
      nextErrors.message = true;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const mailtoUrl = buildMailtoHref(name, email, message);
    setComposedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${profile.email}\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2400);
    } catch {
      setCopiedDraft(false);
    }
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-obsidian text-paper py-12 md:py-14 px-5 sm:px-8 border-t-2 border-ink"
    >
      <div
        data-switching={isSwitching ? "true" : "false"}
        className="lang-swap-shell max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cobalt/20 text-paper border border-cobalt/60 text-xs font-bold uppercase tracking-[0.14em]">
              <span className="w-2 h-2 rounded-full bg-amber" aria-hidden="true" />
              <span>{t(profile.availability, locale)}</span>
            </div>

            <div className="space-y-2.5">
              <div className="inline-block max-w-full">
                <h2
                  ref={headingRef}
                  key={locale}
                  id="contact-heading"
                  className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight leading-[0.94]"
                >
                  {copy.headingPrefix}{" "}
                  <span className="text-amber">{copy.headingAccent}</span>
                </h2>
                <span className="footer-underline block mt-1 max-w-[240px] sm:max-w-[290px] text-cobalt">
                  <DoodleUnderline variant="double" strokeWidth={2.5} />
                </span>
              </div>

              <MarginNote rotate={-1.5} tone="paper" className="block text-lg pt-0.5 text-paper/80">
                {t(profile.sketchNotes.contact, locale)}
              </MarginNote>
            </div>

            {/* One-Click Copy Email */}
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-paper/60">
                {copy.directEmailLabel}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  ref={copyBtnRef}
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-paper text-ink font-bold text-sm ink-border shadow-[3px_3px_0_#2563EB] hover:bg-amber transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-cobalt shrink-0" />
                  <span>{profile.email}</span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone text-ink text-xs font-bold border border-ink/20">
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-cobalt" />
                        <span>{copy.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copy.copy}</span>
                      </>
                    )}
                  </span>
                </button>
              </div>
              <p className="sr-only" aria-live="polite">
                {copiedEmail ? `${profile.email} — ${copy.copied}` : ""}
              </p>
            </div>

            {/* Socials, CV & Location */}
            <div className="flex flex-wrap items-center gap-2.5">
              {githubLink && (
                <a
                  href={githubLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-paper/10 hover:bg-cobalt hover:text-white text-paper text-sm font-semibold border border-paper/20 transition-colors"
                >
                  <GithubMark />
                  <span>{t(githubLink.label, locale)}</span>
                </a>
              )}

              {linkedinLink && (
                <a
                  href={linkedinLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-paper/10 hover:bg-cobalt hover:text-white text-paper text-sm font-semibold border border-paper/20 transition-colors"
                >
                  <LinkedinMark />
                  <span>{t(linkedinLink.label, locale)}</span>
                </a>
              )}

              <a
                href={profile.cvUrl}
                download={profile.cvDownloadName}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber hover:bg-cobalt hover:text-white text-ink text-sm font-bold ink-border transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{copy.downloadCv}</span>
              </a>
            </div>

            <div className="inline-flex items-center gap-2 text-sm text-paper/70">
              <MapPin className="w-4 h-4 text-amber shrink-0" />
              <span>{profile.location}</span>
            </div>
          </div>

          {/* Right Smart Mailto Contact Card */}
          <div className="lg:col-span-6">
            <div className="bg-paper text-ink rounded-2xl ink-border shadow-[6px_6px_0_#2563EB] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-ink">
                    {copy.formHeading}
                  </h3>
                  <p className="text-xs sm:text-sm text-graphite">
                    {copy.formSubheading}
                  </p>
                </div>
                <DoodleSparkle size={20} className="text-cobalt shrink-0" />
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-ink mb-1"
                    >
                      {copy.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: false }));
                      }}
                      placeholder={copy.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-3.5 py-2 rounded-xl bg-stone/70 text-ink text-sm font-medium ink-border placeholder:text-graphite/65"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-semibold text-cobalt">
                        {copy.nameError}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold uppercase tracking-wider text-ink mb-1"
                    >
                      {copy.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: false }));
                      }}
                      placeholder={copy.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-3.5 py-2 rounded-xl bg-stone/70 text-ink text-sm font-medium ink-border placeholder:text-graphite/65"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-semibold text-cobalt">
                        {copy.emailError}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-wider text-ink mb-1"
                  >
                    {copy.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: false }));
                    }}
                    placeholder={copy.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-3.5 py-2 rounded-xl bg-stone/70 text-ink text-sm font-medium ink-border resize-none placeholder:text-graphite/65"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-semibold text-cobalt">
                      {copy.messageError}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-cobalt hover:bg-amber hover:text-ink text-white text-sm font-extrabold ink-border ink-shadow-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{copy.submitButton}</span>
                </button>
              </form>

              {composedMailto && (
                <div
                  role="status"
                  className="mt-3.5 p-3 rounded-xl bg-stone ink-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <span className="font-semibold text-ink">
                    {copy.draftReady}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={composedMailto}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber text-ink font-bold ink-border"
                    >
                      <span>{copy.openMail}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-paper text-ink font-bold ink-border cursor-pointer"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="w-3 h-3 text-cobalt" />
                          <span>{copy.copiedShort}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>{copy.copyText}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-10 pt-5 border-t border-paper/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-paper/65">
          <p className="font-medium">{copy.copyright}</p>

          <div className="flex items-center gap-4">
            <span>{copy.studioFooterNote}</span>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-paper/10 hover:bg-amber hover:text-ink text-paper text-xs font-bold border border-paper/20 transition-colors"
            >
              <span>{copy.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
