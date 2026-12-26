import type { ReactNode } from "react";

export function TextPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="c-page container">
      <div className="row">
        <div className="col-xs-12">
          <h1 className="page__title">{title}</h1>
          <div className="page__body">{children}</div>
        </div>
      </div>
    </div>
  );
}
