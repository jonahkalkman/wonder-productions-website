import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Pagina niet gevonden",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="c-page section container">
      <div className="row">
        <FadeIn className="col-xs-12" immediate>
          <h1 className="page__title">Deze pagina is verdwenen</h1>
          <p>Sorry, we konden niet vinden wat je zoekt.</p>
          <p className="page__back">
            <Link className="c-link c-link--secondary" href="/">
              Naar de homepage
            </Link>
          </p>
        </FadeIn>
      </div>
    </div>
  );
}
