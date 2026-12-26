import type { ReactNode } from "react";
import { type ClientMark, clients } from "@/content/site";
import { FadeIn } from "./FadeIn";

// Stand-in logos for the fictional clients.
const marks: Record<ClientMark, ReactNode> = {
  tower: <path d="M20 62V28h-4V14h8v6h6v-6h12v6h6v-6h8v14h-4v34H42V50a6 6 0 0 0-12 0v12z" />,
  wave: (
    <path
      d="M6 26q10-14 20 0t20 0 20 0M6 42q10-14 20 0t20 0 20 0M6 58q10-14 20 0t20 0 20 0"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
    />
  ),
  linden: <path d="M36 6C52 18 60 28 60 38a20 20 0 0 1-21 18v12h-6V56a20 20 0 0 1-21-18C12 28 20 18 36 6z" />,
  sun: (
    <>
      <path d="M16 46a20 20 0 0 1 40 0z" />
      <path
        d="M6 56h60M36 8v10M12 20l7 7M60 20l-7 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </>
  ),
  kite: (
    <>
      <path d="M36 4 56 26 36 50 16 26z" />
      <path d="M36 50q-12 6 0 11t0 9" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  moon: <path d="M46 8a30 30 0 1 0 18 42A26 26 0 0 1 46 8z" />,
};

export function Clients() {
  if (clients.length === 0) return null;

  return (
    <section id="clients" className="section container" aria-label="Opdrachtgevers">
      <div className="row center-xs">
        {clients.map(({ name, kind, mark, url }, index) => {
          const logo = (
            <>
              <svg viewBox="0 0 72 72" fill="currentColor" aria-hidden="true">
                {marks[mark]}
              </svg>
              <span className="clients__name">{name}</span>
              <span className="clients__kind">{kind}</span>
            </>
          );
          return (
            <FadeIn key={name} className="col-xs-4" delay={(index % 3) * 120}>
              {url ? (
                <a className="clients__logo" href={url} target="_blank" rel="noopener">
                  {logo}
                </a>
              ) : (
                <div className="clients__logo">{logo}</div>
              )}
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
