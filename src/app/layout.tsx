import type { Metadata, Viewport } from "next";
import { Anton, Caveat, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import {
  DoodlePaperOverlay,
  DoodleScrollSpine,
  LanguageProvider,
  SketchNoteProvider,
} from "@/components/doodle";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const caveat = Caveat({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-hand",
  display: "swap",
});

const SITE_TITLE =
  "Msthfaa — Musthofa Agung Distyawan | Fullstack Developer & UI/UX Designer";
const SITE_DESCRIPTION =
  "Portfolio of Musthofa Agung Distyawan (Msthfaa) — Fullstack Developer & UI/UX Designer crafting production web apps, industrial monitoring systems, and tactile interfaces.";

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
};

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: "%s | Msthfaa",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Msthfaa",
    "Musthofa Agung Distyawan",
    "Tyo",
    "Fullstack Developer",
    "UI/UX Designer",
    "Next.js",
    "Laravel",
    "Portfolio",
  ],
  authors: [{ name: "Musthofa Agung Distyawan" }],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "en_US",
    siteName: "Msthfaa",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${anton.variable} ${plusJakartaSans.variable} ${caveat.variable}`}
    >
      <body className="font-sans antialiased bg-paper text-ink overflow-x-clip selection:bg-cobalt-soft selection:text-ink">
        <LanguageProvider>
          <SketchNoteProvider>
            <DoodlePaperOverlay />
            <DoodleScrollSpine />
            {children}
          </SketchNoteProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
