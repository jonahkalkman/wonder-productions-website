import Link from "next/link";
import { projects } from "@/content/projects";
import { projectsSection } from "@/content/site";
import { FadeIn } from "./FadeIn";
import { ProjectCard } from "./ProjectCard";
import { Title } from "./Title";

export function Projects() {
  if (projects.length === 0) return null;

  return (
    <section id="projects" className="section section--follow container">
      <Title className="section__title">{projectsSection.title}</Title>
      <div className="projects__grid">
        {projects.map(({ slug, title, displayTitle, summary, image, imageAlt }, index) => (
          <FadeIn key={slug} delay={(index % 3) * 120}>
            <ProjectCard slug={slug} title={title} displayTitle={displayTitle} summary={summary} image={image} imageAlt={imageAlt} />
          </FadeIn>
        ))}
      </div>
      <FadeIn className="projects__all">
        <Link className="c-button" href={projectsSection.link.href}>
          {projectsSection.link.title}
        </Link>
      </FadeIn>
    </section>
  );
}
