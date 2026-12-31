import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { MotionConfig } from "motion/react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { profile, seo, siteUrl } from "@/data/profile";
import "./globals.css";

const display = localFont({ src: "../fonts/space-grotesk-latin-wght-normal.woff2", variable: "--font-display-face", weight: "300 700" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.title, template: `%s | ${profile.displayName}` },
  description: seo.description,
  authors: [{ name: profile.fullName }],
  openGraph: { type: "website", siteName: profile.displayName, title: seo.title, description: seo.description, url: "/" },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
};
export const viewport: Viewport = { themeColor: "#121513" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${display.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-lime focus:p-3 focus:text-ink">Skip to content</a>
        <MotionConfig reducedMotion="user">
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
