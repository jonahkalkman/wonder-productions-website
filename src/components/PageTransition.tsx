"use client";

import { usePathname, useRouter } from "next/navigation";
import { WIPE_WAIT } from "@/lib/revealQueue";
import { type CSSProperties, useEffect, useRef, useState } from "react";

/** Milliseconds for the panel to cover the page, and again to reveal the next one. */
const DURATION = 600;
/** Never leave the panel up if the next page fails to arrive. */
const MAX_WAIT = 5000;

/** The link's address if this click leads to another page of this site. */
function getInternalPage(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (!link?.href || link.hasAttribute("download") || (link.target && link.target !== "_self")) return null;
  const url = new URL(link.href);
  if (url.origin !== location.origin || url.pathname === location.pathname) return null;
  return url.pathname + url.search + url.hash;
}

/** A panel that wipes up over the old page, then on to reveal the new one. */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "cover" | "reveal">("idle");
  const busy = useRef(false);
  const timer = useRef<number>(undefined);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const href = getInternalPage(event);
      if (!href || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      event.preventDefault(); // next/link leaves prevented clicks alone
      if (busy.current) return;
      busy.current = true;
      // The next page waits with its animations until the panel is out of the way
      document.documentElement.dataset.wipe = "";
      document.documentElement.style.setProperty("--enter-delay", `${WIPE_WAIT}ms`);
      setPhase("cover");
      timer.current = window.setTimeout(() => {
        router.push(href);
        timer.current = window.setTimeout(() => setPhase("reveal"), MAX_WAIT);
      }, DURATION);
    };
    // On window and capturing, to run before the link's own handler
    // Back and forward have no panel to wait for
    const onPopState = () => document.documentElement.style.removeProperty("--enter-delay");
    window.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
    };
  }, [router]);

  // The new page is in place
  useEffect(() => {
    if (!busy.current) return;
    window.clearTimeout(timer.current);
    setPhase("reveal");
  }, [pathname]);

  useEffect(() => {
    if (phase !== "reveal") return;
    const done = window.setTimeout(() => {
      busy.current = false;
      delete document.documentElement.dataset.wipe;
      setPhase("idle");
    }, DURATION);
    return () => window.clearTimeout(done);
  }, [phase]);

  return (
    <div
      className={`c-wipe c-wipe--${phase}`}
      style={{ "--wipe-duration": `${DURATION}ms` } as CSSProperties}
      aria-hidden="true"
    />
  );
}
