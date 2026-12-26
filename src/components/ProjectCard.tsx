import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { RevealText } from "./RevealText";

type Props = Pick<Project, "slug" | "title" | "displayTitle" | "summary" | "image" | "imageAlt">;

/** Project on the homepage: one link, with the text on top of the image. */
export function ProjectCard({ slug, title, displayTitle, summary, image, imageAlt }: Props) {
  return (
    <Link className="projects__item" href={`/projecten/${slug}`}>
      <Image
        className="projects__image"
        src={image}
        alt={imageAlt}
        width={1200}
        height={900}
        sizes="(max-width: 600px) 100vw, (max-width: 800px) 50vw, 33vw"
      />
      <div className="projects__text">
        <h3>
          <RevealText>{displayTitle ?? title}</RevealText>
        </h3>
        <p>{summary}</p>
      </div>
    </Link>
  );
}
