import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/content/site";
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
  title: { default: `${site.name} | Evenementen en belevingen`, template: `%s | ${site.name}` },
  description: site.description,
};

export const viewport: Viewport = { themeColor: "#f0e6dc" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="nl" className={`${croissant.variable} ${fira.variable}`} data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{".fade-in{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <a className="skip-link" href="#content">
          Naar de inhoud
        </a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
