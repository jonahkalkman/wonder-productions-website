import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FadeIn } from "@/components/FadeIn";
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
        <FadeIn className="col-xs-12" immediate>
          <Breadcrumbs crumbs={[{ title: "Projecten", href: "/projecten" }]} />
          <h1 className="page__title">{projectsPage.title}</h1>
          <p className="page__intro">{projectsPage.text}</p>
        </FadeIn>
      </div>
      <div className="page__section">
        <ProjectTeasers projects={projects} heading="h2" />
      </div>
    </div>
  );
}
