import type { ReactNode } from "react";
import { RevealHeading } from "./RevealHeading";

export function TextPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="c-page section container">
      <div className="row">
        <div className="col-xs-12">
          <RevealHeading as="h1" className="page__title" immediate>
            {title}
          </RevealHeading>
          <div className="page__body">{children}</div>
        </div>
      </div>
    </div>
  );
}
