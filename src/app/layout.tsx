import type { Metadata } from "next";
import { JetBrains_Mono, Inter, Cormorant_Garamond } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LangProvider } from "@/i18n/LangProvider";
import { EngineStateProvider } from "@/state/EngineStateProvider";

const display = Inter({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});
const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});
const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ethics-engine.psyverse.fun"),
  title: "Ethics Engine | 伦理引擎",
  description:
    "A system to compute moral decisions. Evaluate trolley problems, AI dilemmas, and policy choices under utilitarianism, deontology, virtue ethics, contractarianism, care ethics, and rule consequentialism — side by side, in English and Chinese. 一个用于计算道德决策的系统：在功利主义、义务论、美德伦理、契约论、关怀伦理与规则功利主义六种框架下并列评估电车问题、AI 困境与公共政策。",
  keywords: [
    "ethics", "moral philosophy", "utilitarianism", "deontology", "virtue ethics",
    "trolley problem", "AI ethics", "moral decision making", "rule consequentialism",
    "contractarianism", "care ethics",
    "伦理学", "道德哲学", "功利主义", "义务论", "美德伦理", "电车问题", "AI 伦理",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Ethics Engine · 伦理引擎" }],
    title: "Ethics Engine — A system to compute moral decisions",
    description:
      "Trolley problems, AI dilemmas, and policy choices evaluated under six moral frameworks side by side.",
    url: "https://ethics-engine.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Ethics Engine — Compute moral decisions",
    description:
      "Six moral frameworks. Eight scenarios. Side-by-side verdicts. Bilingual.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0a0c10" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${mono.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
        <LangProvider>
          <EngineStateProvider>{children}</EngineStateProvider>
        </LangProvider>
      </body>
    </html>
  );
}
