import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { RevealHeading } from "@/components/RevealHeading";

export const metadata: Metadata = {
  title: "Pagina niet gevonden",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="c-page section container">
      <div className="row">
        <div className="col-xs-12">
          <RevealHeading as="h1" className="page__title" immediate>
            Deze pagina is verdwenen
          </RevealHeading>
          <FadeIn as="p" delay={250} immediate>Sorry, we konden niet vinden wat je zoekt.</FadeIn>
          <FadeIn as="p" className="page__back" delay={350} immediate>
            <Link className="c-link c-link--secondary" href="/">
              Naar de homepage
            </Link>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
