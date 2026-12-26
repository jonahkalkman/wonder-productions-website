import type { ReactNode } from "react";
import { FadeIn } from "./FadeIn";

export function TextPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="c-page section container">
      <div className="row">
        <FadeIn className="col-xs-12" immediate>
          <h1 className="page__title">{title}</h1>
          <div className="page__body">{children}</div>
        </FadeIn>
      </div>
    </div>
  );
}
