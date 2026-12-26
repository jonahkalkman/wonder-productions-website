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
      <div className="row">
        {projects.map(({ slug, title, summary, image, imageAlt }, index) => (
          <FadeIn key={slug} className="col-xs-12 col-sm-4" delay={(index % 3) * 120}>
            <ProjectCard slug={slug} title={title} summary={summary} image={image} imageAlt={imageAlt} />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
