"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Project } from "@/content/projects";

type Props = Pick<Project, "slug" | "title" | "displayTitle" | "summary" | "image" | "imageAlt">;

export function ProjectCard({ slug, title, displayTitle, summary, image, imageAlt }: Props) {
  const [open, setOpen] = useState(false);
  const readMore = useRef<HTMLAnchorElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);

  // Render first, so the element that receives focus is no longer inert.
  const toggle = (next: boolean) => {
    flushSync(() => setOpen(next));
    (next ? readMore : openButton).current?.focus({ preventScroll: true });
  };

  return (
    <div className="projects__item">
      <Image
        className="projects__image"
        src={image}
        alt={imageAlt}
        width={1200}
        height={900}
        sizes="(max-width: 600px) 100vw, (max-width: 800px) 50vw, 33vw"
      />
      <button
        ref={openButton}
        type="button"
        className="c-link c-link--secondary projects__open-button"
        inert={open}
        onClick={() => toggle(true)}
      >
        Bekijk project<span className="visually-hidden">: {title}</span>
      </button>
      <div className={`projects__overlay ${open ? "projects__overlay--active" : ""}`} inert={!open}>
        <div>
          <h3>{displayTitle ?? title}</h3>
          <p>{summary}</p>
        </div>
        <div className="projects__actions">
          <Link ref={readMore} className="c-link" href={`/projecten/${slug}`}>
            Lees meer
          </Link>
          <button type="button" className="c-link c-link--secondary" onClick={() => toggle(false)}>
            Sluiten
          </button>
        </div>
      </div>
    </div>
  );
}
