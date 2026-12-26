import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Pagina niet gevonden" };

export default function NotFound() {
  return (
    <div className="c-page container">
      <div className="row">
        <div className="col-xs-12">
          <h1 className="page__title">Deze pagina is verdwenen</h1>
          <p>Sorry, we konden niet vinden wat je zoekt.</p>
          <p className="page__back">
            <Link className="c-link c-link--secondary" href="/">
              Naar de homepage
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
