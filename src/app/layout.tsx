import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageTransition } from "@/components/PageTransition";
import { site } from "@/content/site";
import { indexable, siteUrl } from "@/lib/seo";
import "@/styles/main.scss";

const croissant = localFont({
  src: "../fonts/CroissantOne-Regular.woff2",
  variable: "--font-croissant",
  weight: "400",
});

const fira = localFont({
  src: "../fonts/FiraSansCondensed-Regular.woff2",
  variable: "--font-fira",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.seoTitle, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  // Phone numbers, dates and addresses should not turn into links by themselves.
  formatDetection: { telephone: false, date: false, address: false },
  robots: indexable
    ? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
    : { index: false, follow: false },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export const viewport: Viewport = { themeColor: "#f0e6dc" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="nl" className={`${croissant.variable} ${fira.variable}`} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{"[data-reveal],[data-reveal] *{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <a className="skip-link" href="#content">
          Naar de inhoud
        </a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <PageTransition />
      </body>
    </html>
  );
}
