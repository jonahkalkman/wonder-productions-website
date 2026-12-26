import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { FadeIn } from "./FadeIn";
import { RevealText } from "./RevealText";

/** Projects as plain links with their summary, for the overview and "more projects". */
export function ProjectTeasers({ projects, heading: Heading }: { projects: Project[]; heading: "h2" | "h3" }) {
  return (
    <ul className="projects__grid c-teasers">
      {projects.map(({ slug, title, displayTitle, summary, image, imageAlt, location, year }) => (
        <FadeIn as="li" key={slug}>
          <Link className="teaser" href={`/projecten/${slug}`}>
            <Image
              className="teaser__image"
              src={image}
              alt={imageAlt}
              width={1200}
              height={900}
              sizes="(max-width: 600px) 100vw, (max-width: 800px) 50vw, 33vw"
            />
            <Heading className="teaser__title">
              <RevealText>{displayTitle ?? title}</RevealText>
            </Heading>
            <p>{summary}</p>
            <p className="teaser__meta">
              {location}, {year}
            </p>
          </Link>
        </FadeIn>
      ))}
    </ul>
  );
}
