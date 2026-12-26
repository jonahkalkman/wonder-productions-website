import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/FadeIn";
import { RevealHeading } from "@/components/RevealHeading";
import { ProjectTeasers } from "@/components/ProjectTeasers";
import { projects } from "@/content/projects";
import { projectsPage } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: projectsPage.seoTitle,
  description: projectsPage.seoDescription,
  path: "/projecten",
});

export default function ProjectsPage() {
  return (
    <div className="c-page section container">
      <div className="row">
        <div className="col-xs-12">
          <FadeIn immediate>
            <Breadcrumbs crumbs={[{ title: "Projecten", href: "/projecten" }]} />
          </FadeIn>
          <RevealHeading as="h1" className="page__title" delay={90} immediate>
            {projectsPage.title}
          </RevealHeading>
          <FadeIn as="p" className="page__intro" delay={300} immediate>
            {projectsPage.text}
          </FadeIn>
        </div>
      </div>
      <div className="page__section">
        <ProjectTeasers projects={projects} heading="h2" />
      </div>
    </div>
  );
}
