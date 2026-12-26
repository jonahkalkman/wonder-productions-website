"use client";

import { type ComponentProps, type ElementType, useEffect, useRef, useState } from "react";

type OwnProps<T extends ElementType> = {
  as?: T;
  className?: string;
  /** Milliseconds to wait, for elements that should follow one another. */
  delay?: number;
  /** For content at the top of a page: plays straight away, without waiting for JavaScript. */
  immediate?: boolean;
};
type Props<T extends ElementType> = OwnProps<T> & Omit<ComponentProps<T>, keyof OwnProps<T> | "ref" | "style">;

/** Fades its element in the first time it scrolls into view. */
export function FadeIn<T extends ElementType = "div">({ as, className = "", delay = 0, immediate = false, ...rest }: Props<T>) {
  const Tag: ElementType = as ?? "div";
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || immediate) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setActive(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [immediate]);

  const state = immediate ? "fade-in-now" : active ? "fade-in fade-in--active" : "fade-in";

  return (
    <Tag
      ref={ref}
      className={`${className} ${state}`.trim()}
      style={delay ? { [immediate ? "animationDelay" : "transitionDelay"]: `${delay}ms` } : undefined}
      {...rest}
    />
  );
}
