"use client";

import { type ComponentProps, type CSSProperties, type ElementType, useEffect, useRef, useState } from "react";
import { queueReveal } from "@/lib/revealQueue";

type OwnProps<T extends ElementType> = {
  as?: T;
  className?: string;
  /** For content at the top of a page: plays straight away, without waiting for JavaScript. */
  immediate?: boolean;
  /** Milliseconds to wait. Only for `immediate`; other content is staggered automatically. */
  delay?: number;
  /** Only plays the RevealText inside, without fading. Used by RevealHeading and Title. */
  textOnly?: boolean;
};
type Props<T extends ElementType> = OwnProps<T> & Omit<ComponentProps<T>, keyof OwnProps<T> | "ref" | "style">;

/** Fades its element in and up the first time it scrolls into view, along with any RevealText inside. */
export function FadeIn<T extends ElementType = "div">({
  as,
  className = "",
  delay = 0,
  immediate = false,
  textOnly = false,
  ...rest
}: Props<T>) {
  const Tag: ElementType = as ?? "div";
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!ref.current || immediate) return;
    return queueReveal(ref.current, { show: () => setShown(true), heading: textOnly });
  }, [immediate, textOnly]);

  return (
    <Tag
      ref={ref}
      data-reveal={immediate ? "now" : shown ? "shown" : "hidden"}
      className={`${className} ${textOnly ? "" : "fade-in"}`.trim() || undefined}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}
      {...rest}
    />
  );
}
