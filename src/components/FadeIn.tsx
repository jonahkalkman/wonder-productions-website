"use client";

import { type ComponentProps, type ElementType, useEffect, useRef, useState } from "react";

type Props<T extends ElementType> = { as?: T; className?: string } & Omit<ComponentProps<T>, "as" | "className" | "ref">;

/** Fades its element in the first time it scrolls into view. */
export function FadeIn<T extends ElementType = "div">({ as, className = "", ...rest }: Props<T>) {
  const Tag: ElementType = as ?? "div";
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setActive(true);
      observer.disconnect();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <Tag ref={ref} className={`${className} fade-in ${active ? "fade-in--active" : ""}`.trim()} {...rest} />;
}
