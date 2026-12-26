"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/content/projects";

type Props = Pick<Project, "slug" | "title" | "summary" | "image" | "imageAlt">;

export function ProjectCard({ slug, title, summary, image, imageAlt }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="projects__item">
      <Image
        className="projects__image"
        src={image}
        alt={imageAlt}
        width={1200}
        height={900}
        sizes="(max-width: 800px) 100vw, 33vw"
      />
      {open ? (
        <div className="projects__overlay">
          <div className="overlay__content">
            <h3>{title}</h3>
            <p>{summary}</p>
          </div>
          <div className="projects__actions">
            <Link className="c-link" href={`/projecten/${slug}`} autoFocus>
              Lees meer
            </Link>
            <button type="button" className="c-link c-link--secondary" onClick={() => setOpen(false)}>
              Sluiten
            </button>
          </div>
        </div>
      ) : (
        <button type="button" className="projects__open-button" onClick={() => setOpen(true)}>
          Bekijk project<span className="visually-hidden">: {title}</span>
        </button>
      )}
    </div>
  );
}
