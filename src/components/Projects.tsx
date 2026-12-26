import { projects } from "@/content/projects";
import { projectsSection } from "@/content/site";
import { FadeIn } from "./FadeIn";
import { ProjectCard } from "./ProjectCard";
import { Title } from "./Title";

export function Projects() {
  if (projects.length === 0) return null;

  return (
    <section id="projects" className="c-projects container">
      <div className="row center-xs">
        <Title className="col-xs-12 projects__title">{projectsSection.title}</Title>
      </div>
      <FadeIn className="row">
        {projects.map(({ slug, title, summary, image, imageAlt }) => (
          <div key={slug} className="col-xs-12 col-sm-4">
            <ProjectCard slug={slug} title={title} summary={summary} image={image} imageAlt={imageAlt} />
          </div>
        ))}
      </FadeIn>
    </section>
  );
}
